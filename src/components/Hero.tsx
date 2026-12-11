'use client';

import { ArrowRight, ArrowUpRight, Wind } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { PRODUCTS, type PharmaProduct } from '../data/pharmaData';
import { PackIllustration } from './PackIllustration';

interface HeroProps {
  onSelectProduct: (product: PharmaProduct) => void;
}

const FEATURED_PRODUCTS: { product: PharmaProduct; shortLabel: string }[] = [
  { product: PRODUCTS[2], shortLabel: '200' },    // AIRFORM-B 200
  { product: PRODUCTS[3], shortLabel: '400' },    // AIRFORM-B 400
  { product: PRODUCTS[0], shortLabel: 'CET-M' },  // AIR CET-M
  { product: PRODUCTS[1], shortLabel: 'POD' },    // AIRPOD 200
  { product: PRODUCTS[4], shortLabel: 'MV' },     // AIRMV
  { product: PRODUCTS[5], shortLabel: 'RAIR' },   // RAIR-D
];

export function Hero({ onSelectProduct }: HeroProps) {
  const [activeId, setActiveId] = useState<string>(FEATURED_PRODUCTS[1].product.id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {});
    }
  }, []);

  const activeEntry =
    FEATURED_PRODUCTS.find((entry) => entry.product.id === activeId) ?? FEATURED_PRODUCTS[1];
  const activeProduct = activeEntry.product;

  return (
    <section
      id="top"
      className="relative -mt-[70px] sm:-mt-[82px] overflow-hidden bg-[#DCE8F1] pt-24 pb-8 sm:pt-32 sm:pb-10 lg:pt-36 lg:pb-12 min-h-[600px] lg:min-h-[680px] flex flex-col justify-between"
    >
      {/* Looping 3D Crystalline Glass Lungs Video Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          disablePictureInPicture
          preload="metadata"
          className="w-full h-full object-cover object-[50%_45%] scale-[1.14] opacity-95 will-change-transform"
        >
          <source
            src="/assets/aistudio/gemini_generated_video_0e2ebf04_e32b5717.mp4"
            type="video/mp4"
          />
        </video>

        {/* Subtle directional mist scrims for crisp text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(235,243,249,0.72) 0%, rgba(235,243,249,0.22) 38%, rgba(235,243,249,0.08) 62%, rgba(235,243,249,0.45) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-28"
          style={{
            background:
              'linear-gradient(180deg, rgba(224,236,245,0.55) 0%, rgba(224,236,245,0) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-between">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-6 items-center my-auto py-4 sm:py-6">
          {/* Left Column: Brand Eyebrow + Display Headline + Primary CTAs */}
          <motion.div
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-start"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-white shadow-[0_2px_10px_rgba(11,37,69,0.05)] mb-5">
              <Wind className="w-3.5 h-3.5 text-[#0277BD]" />
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] text-[#084C7A] uppercase whitespace-nowrap">
                RESPIRING A HEALTHIER TOMORROW
              </span>
            </div>

            <h1
              className="font-display font-bold tracking-tight text-[#151D28] leading-[1.06] mb-6 sm:mb-7"
              style={{ fontSize: 'clamp(2.25rem, 4.1vw, 3.7rem)', textWrap: 'balance' }}
            >
              Breathing Life.
              <br />
              <span className="text-[#0277BD]">Building Health.</span>
            </h1>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs sm:text-sm font-semibold text-white bg-[#064E7B] hover:bg-[#053E63] rounded-full shadow-[0_6px_20px_rgba(6,78,123,0.22)] transition-all duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
              >
                <span>Explore Product Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="/assets/aistudio/Brocuhre_353b3f9d.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-3 text-xs sm:text-sm font-semibold text-slate-800 bg-white/92 hover:bg-white border border-white rounded-full shadow-[0_4px_14px_rgba(11,37,69,0.06)] transition-all duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                Brochure PDF
              </a>
            </div>
          </motion.div>

          {/* Center Spacer: Keeps the animated glass lungs video focal point clear */}
          <div className="hidden lg:block lg:col-span-3" aria-hidden="true" />

          {/* Right Column: Two Stacked Frosted Cards */}
          <motion.div
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex flex-col gap-4"
          >
            {/* Top Mission Statement Card */}
            <div className="rounded-2xl bg-white/88 backdrop-blur-md border border-white/95 shadow-[0_12px_36px_rgba(11,37,69,0.07)] p-5 sm:p-6">
              <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                Specialised respiratory medicine, allergy management, inhalation therapy,
                anti-infective treatments, and nutritional healthcare, combining scientific
                integrity with strong clinician partnerships.
              </p>
            </div>

            {/* Bottom Featured Product Card */}
            <div className="rounded-2xl bg-white/92 backdrop-blur-md border border-white/95 shadow-[0_14px_38px_rgba(11,37,69,0.09)] p-4 sm:p-5">
              <div className="flex items-center gap-3.5 pb-3.5">
                <button
                  type="button"
                  onClick={() => onSelectProduct(activeProduct)}
                  className="w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-xl border border-slate-200/90 bg-slate-50 overflow-hidden shrink-0 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                  aria-label={`Inspect ${activeProduct.name} formulation specifications`}
                >
                  {!failedImages[activeProduct.id] ? (
                    <img
                      src={activeProduct.productPhoto}
                      alt={`${activeProduct.name} product packaging`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [activeProduct.id]: true }))
                      }
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-1.5 bg-sky-50/70">
                      <PackIllustration productId={activeProduct.id} className="w-full h-full" />
                    </div>
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-[#0277BD] truncate tabular-nums">
                    {activeProduct.packSize}
                  </p>
                  <h2 className="font-display text-[15px] sm:text-base font-bold text-[#151D28] truncate mt-0.5">
                    {activeProduct.name}
                  </h2>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-snug mt-0.5">
                    {activeProduct.composition}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200/75 flex items-end justify-between gap-2">
                <div
                  className="flex flex-wrap gap-1.5"
                  role="tablist"
                  aria-label="Featured formulations"
                >
                  {FEATURED_PRODUCTS.map(({ product, shortLabel }) => {
                    const isActive = product.id === activeProduct.id;
                    return (
                      <button
                        key={product.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveId(product.id)}
                        className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                          isActive
                            ? 'bg-[#064E7B] text-white shadow-2xs'
                            : 'bg-slate-100/90 text-slate-600 hover:bg-slate-200/80 hover:text-[#151D28]'
                        }`}
                      >
                        {shortLabel}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProduct(activeProduct)}
                  className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#0277BD] hover:text-[#064E7B] whitespace-nowrap shrink-0 py-1 px-1 rounded hover:bg-sky-50/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                >
                  <span>Specs</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Floating Metadata Pill Strip */}
        <div className="mt-4 pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="rounded-2xl sm:rounded-full bg-white/90 backdrop-blur-md border border-white/95 shadow-[0_4px_18px_rgba(11,37,69,0.06)] px-4 sm:px-5 py-2.5 sm:py-2 text-[11px] sm:text-xs text-slate-700 flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-medium text-slate-900">
              Vaishali, Ghaziabad · UP, India
            </span>
            <span className="text-slate-300" aria-hidden="true">/</span>
            <span>Respiratory &amp; Allied Healthcare</span>
            <span className="text-slate-300" aria-hidden="true">/</span>
            <span>GMP-Aligned Manufacturing</span>
          </div>

          <div className="rounded-full bg-white/90 backdrop-blur-md border border-white/95 shadow-[0_4px_18px_rgba(11,37,69,0.06)] px-4 sm:px-5 py-2 text-[11px] font-semibold tracking-wider text-[#084C7A] uppercase whitespace-nowrap tabular-nums">
            6 CORE FORMULATIONS · 7+ SEGMENTS
          </div>
        </div>
      </div>
    </section>
  );
}
