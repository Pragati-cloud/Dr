'use client';

import { ArrowRight, ArrowUpRight, Building2, CheckCircle2, FileBadge, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { COMPANY_CREDENTIALS, PRODUCTS, type PharmaProduct } from '../data/pharmaData';
import { PackIllustration } from './PackIllustration';

interface HeroProps {
  onSelectProduct: (product: PharmaProduct) => void;
  onPartnerInquiry: () => void;
}

const FEATURED_PRODUCTS: { product: PharmaProduct; shortLabel: string }[] = [
  { product: PRODUCTS[2], shortLabel: '200' },    // AIRFORM-B 200
  { product: PRODUCTS[3], shortLabel: '400' },    // AIRFORM-B 400
  { product: PRODUCTS[0], shortLabel: 'CET-M' },  // AIR CET-M
  { product: PRODUCTS[1], shortLabel: 'POD' },    // AIRPOD 200
  { product: PRODUCTS[4], shortLabel: 'MV' },     // AIRMV
  { product: PRODUCTS[5], shortLabel: 'RAIR' },   // RAIR-D
];

export function Hero({ onSelectProduct, onPartnerInquiry }: HeroProps) {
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
              <Building2 className="w-3.5 h-3.5 text-[#0277BD]" />
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] text-[#084C7A] uppercase whitespace-nowrap">
                B2B PHARMACEUTICAL DISTRIBUTION PORTAL
              </span>
            </div>

            <h1
              className="font-display font-bold tracking-tight text-[#151D28] leading-[1.06] mb-4 sm:mb-5"
              style={{ fontSize: 'clamp(2.15rem, 3.9vw, 3.4rem)', textWrap: 'balance' }}
            >
              Your Trusted Partner in{' '}
              <span className="text-[#0277BD]">Pharmaceutical Distribution.</span>
            </h1>

            <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed mb-5 sm:mb-6 max-w-lg">
              Partner with AIR Pharmaceuticals for respiratory &amp; allied formulations backed by
              verified manufacturing partners, wholesale drug licences, and dedicated territory
              support.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={onPartnerInquiry}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 text-xs sm:text-sm font-semibold text-white bg-[#064E7B] hover:bg-[#053E63] rounded-full shadow-[0_6px_20px_rgba(6,78,123,0.22)] transition-all duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
              >
                <span>Become a Distributor</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#portfolio"
                className="inline-flex items-center justify-center px-5 py-3 text-xs sm:text-sm font-semibold text-slate-800 bg-white/92 hover:bg-white border border-white rounded-full shadow-[0_4px_14px_rgba(11,37,69,0.06)] transition-all duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                Explore Products
              </a>

              <Link
                href="/company-compliance"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-xs sm:text-sm font-semibold text-[#064E7B] bg-sky-50/95 hover:bg-white border border-sky-200/80 rounded-full transition-all duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verify Credentials</span>
              </Link>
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
            {/* Top B2B Partner Summary Card */}
            <div className="rounded-2xl bg-white/88 backdrop-blur-md border border-white/95 shadow-[0_12px_36px_rgba(11,37,69,0.07)] p-5 sm:p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0277BD]">
                  Commercial &amp; Partner Readiness
                </span>
                <span className="font-mono text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                  GST &amp; Licensed
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs text-slate-700 pt-1">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0277BD] shrink-0" />
                  <span>Reliable Supply</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0277BD] shrink-0" />
                  <span>Quality Assured</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0277BD] shrink-0" />
                  <span>B2B Support</span>
                </div>
              </div>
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

        {/* Bottom Company Credibility Strip */}
        <div className="mt-4 pt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
          <div className="rounded-xl bg-white/92 backdrop-blur-md border border-white/95 shadow-[0_4px_18px_rgba(11,37,69,0.06)] px-4 py-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center text-[#0277BD] shrink-0">
              <FileBadge className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                GSTIN Registered
              </div>
              <div className="font-mono text-xs font-bold text-[#0B2545] truncate">
                {COMPANY_CREDENTIALS.gstin}
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white/92 backdrop-blur-md border border-white/95 shadow-[0_4px_18px_rgba(11,37,69,0.06)] px-4 py-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center text-[#0277BD] shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Wholesale Drug Licences
              </div>
              <div className="font-mono text-[11px] font-bold text-[#0B2545] truncate">
                20B/7533/47/2026 · 21B/7534/47/2026
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white/92 backdrop-blur-md border border-white/95 shadow-[0_4px_18px_rgba(11,37,69,0.06)] px-4 py-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center text-[#0277BD] shrink-0">
              <Building2 className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Manufacturing Partners
              </div>
              <div className="text-xs font-bold text-[#0B2545] truncate">
                Symbiosis Group &amp; Legency Remedies
              </div>
            </div>
          </div>

          <Link
            href="/company-compliance"
            className="rounded-xl bg-white/92 hover:bg-white backdrop-blur-md border border-white/95 hover:border-sky-300 shadow-[0_4px_18px_rgba(11,37,69,0.06)] px-4 py-3 flex items-center justify-between gap-2 transition-colors group"
          >
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Partner Standards
              </div>
              <div className="text-xs font-bold text-[#0B2545] truncate">
                ISO 9001:2015 · GMP · WHO-GMP · PIC/S
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#0277BD] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
