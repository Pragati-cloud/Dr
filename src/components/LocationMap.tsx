/// <reference types="google.maps" />
'use client';
import {
  APILoadingStatus,
  AdvancedMarker,
  Map as GoogleMap,
  InfoWindow,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, Layers, Loader2, Navigation } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useHasMapsApiKey } from './MapsKeyContext';

interface ResolvedPlace {
  location: google.maps.LatLngLiteral;
  displayName: string;
  formattedAddress: string;
  googleMapsURI?: string;
}

export interface LocationMapProps {
  title: string;
  subtitle: string;
  badgeText?: string;
  searchQueries: string[];
  heightClassName?: string;
  defaultZoom?: number;
}

const SESSION_PLACE_CACHE: Record<string, ResolvedPlace> = {};
const SESSION_INFLIGHT: Record<string, Promise<ResolvedPlace | null> | undefined> = {};

function isQuotaError(err: unknown): boolean {
  const message =
    err instanceof Error
      ? err.message
      : typeof err === 'string'
        ? err
        : JSON.stringify(err ?? '');
  return (
    message.includes('RESOURCE_EXHAUSTED') ||
    message.includes('OVER_QUERY_LIMIT') ||
    message.includes('QuotaExceeded') ||
    message.includes('429')
  );
}

function normalizeLatLng(
  loc: google.maps.LatLng | google.maps.LatLngLiteral | null | undefined,
): google.maps.LatLngLiteral | null {
  if (!loc) return null;
  if (typeof (loc as google.maps.LatLng).lat === 'function') {
    const fnLoc = loc as google.maps.LatLng;
    return { lat: fnLoc.lat(), lng: fnLoc.lng() };
  }
  const literal = loc as google.maps.LatLngLiteral;
  if (typeof literal.lat === 'number' && typeof literal.lng === 'number') {
    return { lat: literal.lat, lng: literal.lng };
  }
  return null;
}

export function LocationMap({
  title,
  subtitle,
  badgeText,
  searchQueries,
  heightClassName = 'h-60',
  defaultZoom = 15,
}: LocationMapProps) {
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();

  const cacheKey = useMemo(() => searchQueries.join('|'), [searchQueries]);
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(
    () => SESSION_PLACE_CACHE[cacheKey] ?? null,
  );
  const [isResolving, setIsResolving] = useState<boolean>(!SESSION_PLACE_CACHE[cacheKey]);
  const [resolveFailed, setResolveFailed] = useState<boolean>(false);
  const [infoWindowOpen, setInfoWindowOpen] = useState<boolean>(false);
  const [mapTypeId, setMapTypeId] = useState<'roadmap' | 'hybrid'>('roadmap');

  const hasApiKey = useHasMapsApiKey();
  const externalSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    searchQueries[0] ?? `${title}, ${subtitle}`,
  )}`;

  useEffect(() => {
    if (!hasApiKey) {
      setIsResolving(false);
      setResolveFailed(true);
      return;
    }

    if (SESSION_PLACE_CACHE[cacheKey]) {
      setResolvedPlace(SESSION_PLACE_CACHE[cacheKey]);
      setIsResolving(false);
      setResolveFailed(false);
      return;
    }

    if (!placesLib) return;

    let cancelled = false;
    setIsResolving(true);
    setResolveFailed(false);

    const resolveFromPlaces = async (): Promise<ResolvedPlace | null> => {
      for (const query of searchQueries) {
        const { places } = await placesLib.Place.searchByText({
          textQuery: query,
          fields: ['displayName', 'location', 'formattedAddress', 'googleMapsURI'],
          language: 'en',
          region: 'in',
          maxResultCount: 1,
          internalUsageAttributionIds: ['gmp_mcp_codeassist_v1_aistudio'],
        });

        const topPlace = places?.[0];
        const coords = normalizeLatLng(topPlace?.location);
        if (topPlace && coords) {
          return {
            location: coords,
            displayName: topPlace.displayName || title,
            formattedAddress: topPlace.formattedAddress || subtitle,
            googleMapsURI: topPlace.googleMapsURI ?? undefined,
          };
        }
      }
      return null;
    };

    const existingPromise = SESSION_INFLIGHT[cacheKey];
    const requestPromise = existingPromise ?? resolveFromPlaces();
    if (!existingPromise) {
      SESSION_INFLIGHT[cacheKey] = requestPromise;
    }

    requestPromise
      .then((found) => {
        if (found) {
          SESSION_PLACE_CACHE[cacheKey] = found;
        }
        if (!cancelled) {
          setResolvedPlace(found);
          setResolveFailed(!found);
          setIsResolving(false);
        }
      })
      .catch((err) => {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        if (!cancelled) {
          setResolveFailed(true);
          setIsResolving(false);
        }
      })
      .finally(() => {
        if (SESSION_INFLIGHT[cacheKey] === requestPromise) {
          delete SESSION_INFLIGHT[cacheKey];
        }
      });

    return () => {
      cancelled = true;
    };
  }, [cacheKey, hasApiKey, placesLib, searchQueries, subtitle, title]);

  const isAuthOrLoadError =
    apiStatus === APILoadingStatus.FAILED || apiStatus === APILoadingStatus.AUTH_FAILURE;

  const destinationUrl = resolvedPlace?.googleMapsURI || externalSearchUrl;

  return (
    <div className="relative w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
      <div className={`relative w-full ${heightClassName}`}>
        {resolvedPlace && !isAuthOrLoadError ? (
          <GoogleMap
            mapId="DEMO_MAP_ID"
            defaultCenter={resolvedPlace.location}
            defaultZoom={defaultZoom}
            mapTypeId={mapTypeId}
            gestureHandling="cooperative"
            streetViewControl={false}
            mapTypeControl={false}
            fullscreenControl={false}
            zoomControl={true}
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            style={{ width: '100%', height: '100%' }}
          >
            <AdvancedMarker
              ref={markerRef}
              position={resolvedPlace.location}
              title={title}
              onClick={() => setInfoWindowOpen((prev) => !prev)}
            >
              <Pin
                background="#0B2545"
                borderColor="#0369A1"
                glyphColor="#FFFFFF"
                scale={1.05}
              />
            </AdvancedMarker>

            {infoWindowOpen && marker && (
              <InfoWindow
                anchor={marker}
                maxWidth={240}
                onCloseClick={() => setInfoWindowOpen(false)}
              >
                <div className="p-1 text-left">
                  <div className="font-display text-xs font-bold text-[#0B2545]">
                    {title}
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-slate-600">
                    {resolvedPlace.formattedAddress}
                  </p>
                  <a
                    href={destinationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700 hover:text-sky-800"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        ) : isResolving && !isAuthOrLoadError && hasApiKey ? (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-sky-50/40 to-slate-100 p-5 text-center">
            <div className="flex flex-col items-center gap-2 text-slate-600">
              <Loader2 className="h-5 w-5 animate-spin text-sky-700" />
              <span className="text-xs font-medium text-[#0B2545]">
                Loading Google Map for {title}
              </span>
            </div>
          </div>
        ) : (
          <iframe
            title={`Google Map for ${title}`}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(
              searchQueries[0] ?? `${title}, ${subtitle}`,
            )}&z=${defaultZoom}&ie=UTF8&iwloc=&output=embed`}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        )}

        {resolvedPlace && !isAuthOrLoadError && (
          <div className="pointer-events-none absolute inset-x-2.5 top-2.5 flex items-start justify-between gap-2">
            {badgeText ? (
              <span className="pointer-events-auto rounded-md border border-slate-200/90 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#0B2545] shadow-xs backdrop-blur-xs">
                {badgeText}
              </span>
            ) : (
              <span />
            )}

            <div className="pointer-events-auto flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setMapTypeId((prev) => (prev === 'roadmap' ? 'hybrid' : 'roadmap'))
                }
                aria-label={
                  mapTypeId === 'roadmap'
                    ? 'Switch to satellite view'
                    : 'Switch to street map view'
                }
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white/95 px-2 py-1 text-[11px] font-medium text-[#0B2545] shadow-xs backdrop-blur-xs transition-colors hover:border-sky-300 hover:text-sky-700"
              >
                <Layers className="h-3 w-3 text-sky-700" />
                <span>{mapTypeId === 'roadmap' ? 'Satellite' : 'Map'}</span>
              </button>

              <a
                href={destinationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white/95 px-2 py-1 text-[11px] font-medium text-[#0B2545] shadow-xs backdrop-blur-xs transition-colors hover:border-sky-300 hover:text-sky-700"
              >
                <Navigation className="h-3 w-3 text-sky-700" />
                <span>Directions</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
