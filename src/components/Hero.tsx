'use client';

import {
  ArrowRight,
  Box,
  CheckCircle2,
  Factory,
  FileBadge,
  FileText,
  HeartPulse,
  Link2,
  Microscope,
  Pill,
  Search,
  ShieldCheck,
  Wind,
} from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { COMPANY_CREDENTIALS, PRODUCTS, type PharmaProduct } from '../data/pharmaData';

interface HeroProps {
  onSelectProduct: (product: PharmaProduct) => void;
  onPartnerInquiry: () => void;
}

const PORTFOLIO_PILLS = [
  { label: 'Respiratory Care', icon: Wind, color: 'text-[#0052CC] bg-blue-50' },
  { label: 'Anti-Infective Care', icon: Microscope, color: 'text-violet-600 bg-violet-50' },
  { label: 'Allergy & Airway', icon: ShieldCheck, color: 'text-rose-600 bg-rose-50' },
  { label: 'Gastro Care', icon: Pill, color: 'text-teal-600 bg-teal-50' },
  { label: 'Immunity & Nutrition', icon: HeartPulse, color: 'text-amber-600 bg-amber-50' },
];

export function Hero({ onSelectProduct, onPartnerInquiry }: HeroProps) {
  const featuredProduct = PRODUCTS[3]; // AIRFORM-B 400 AIRCAPS

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-4 pb-6 sm:pt-6 sm:pb-7 lg:pt-7 lg:pb-8"
      style={{
        background: 'linear-gradient(135deg, #f8fbff 0%, #eaf2fb 50%, #f4f8fd 100%)',
      }}
    >
      {/* Subtle decorative radial glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full opacity-50"
        style={{
          background: 'radial-gradient(circle, rgba(14,165,233,0.14) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center pb-5 sm:pb-6">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/80 shadow-2xs mb-5">
              <Link2 className="w-3.5 h-3.5 text-[#0052CC]" />
              <span className="text-xs font-semibold text-slate-700">
                B2B Pharmaceutical Partner
              </span>
            </div>

            <h1
              className="font-display font-bold tracking-tight text-[#0F172A] leading-[1.08] mb-4"
              style={{ fontSize: 'clamp(2.15rem, 4.1vw, 3.35rem)', textWrap: 'balance' }}
            >
              Your Trusted Partner in{' '}
              <span className="text-[#0052CC]">Pharmaceutical Distribution</span>
            </h1>

            <p className="text-sm sm:text-[15.5px] text-slate-600 leading-relaxed mb-6 max-w-xl">
              A growing pharmaceutical company offering a wide range of quality formulations,
              backed by reliable manufacturing partners, regulatory compliance and strong business
              support.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <button
                type="button"
                onClick={onPartnerInquiry}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0052CC] hover:bg-[#0041A3] rounded-xl shadow-[0_8px_20px_rgba(0,82,204,0.22)] transition-all duration-150 whitespace-nowrap shrink-0 min-h-[46px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <span>Become a Distributor</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl shadow-2xs transition-all duration-150 whitespace-nowrap shrink-0 min-h-[46px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <Box className="w-4 h-4 text-[#0052CC]" />
                <span>Explore Products</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] font-medium text-slate-700">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-slate-500" />
                <span>Reliable Supply</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-slate-500" />
                <span>Quality Assured</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-slate-500" />
                <span>Business Support</span>
              </span>
            </div>
          </motion.div>

          {/* Right Column: Animated Product Portfolio Card + Uploaded AIRFORM-B 400 Box */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center lg:justify-end mt-2 mb-3 sm:my-0"
          >
            <div className="relative w-full max-w-[560px] flex items-center justify-end py-2 sm:py-4 min-h-[230px] sm:min-h-0">
              {/* Soft circular atmospheric backdrop like mockup */}
              <div
                className="pointer-events-none absolute right-4 sm:right-10 top-1/2 -translate-y-1/2 w-48 h-48 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-sky-200/55 via-blue-100/40 to-white/40 border border-white/60"
                aria-hidden="true"
              />

              {/* Soft studio ground shadow under box */}
              <div
                className="pointer-events-none absolute right-4 sm:right-6 bottom-2 sm:bottom-3 w-[64%] sm:w-[68%] h-5 sm:h-7 rounded-full bg-slate-900/15 blur-xl"
                aria-hidden="true"
              />

              {/* Animated AIRFORM-B 400 AIRCAPS Transparent Cutout Box */}
              <motion.button
                type="button"
                onClick={() => onSelectProduct(featuredProduct)}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 w-[64%] sm:w-[72%] cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-2xl"
                aria-label={`Inspect ${featuredProduct.name} specifications`}
              >
                <img
                  src="/assets/airform-b-400-cutout.png"
                  alt="AIRFORM-B 400 AIRCAPS Packaging"
                  className="w-full h-auto object-contain drop-shadow-[0_22px_30px_rgba(15,23,42,0.18)] transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </motion.button>

              {/* Floating Tilted Animated Product Portfolio Card */}
              <motion.div
                initial={{ opacity: 0, x: -16, rotate: -4 }}
                animate={{ opacity: 1, x: 0, y: [0, 4, 0], rotate: -3 }}
                transition={{
                  opacity: { duration: 0.45, delay: 0.16 },
                  x: { duration: 0.45, delay: 0.16 },
                  y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 },
                }}
                className="absolute left-0 sm:left-2 z-20 w-[158px] sm:w-[235px] bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-xl sm:rounded-2xl shadow-[0_16px_36px_rgba(15,23,42,0.12)] p-2.5 sm:p-4"
              >
                <div className="flex items-center justify-between mb-1.5 sm:mb-2.5">
                  <div className="flex items-center gap-1.5">
                    <img
                      src="/assets/aistudio/image_2a97cf98.webp"
                      alt="AIR"
                      className="h-3.5 sm:h-5 w-auto object-contain mix-blend-multiply"
                    />
                  </div>
                  <a
                    href="#portfolio"
                    aria-label="Search product portfolio"
                    className="w-5 h-5 sm:w-7 sm:h-7 rounded-md sm:rounded-lg bg-slate-100 hover:bg-blue-50 flex items-center justify-center text-slate-600 hover:text-[#0052CC] transition-colors"
                  >
                    <Search className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </a>
                </div>

                <div className="text-[10px] sm:text-xs font-bold text-[#0F172A] mb-1.5 sm:mb-2.5">
                  Product Portfolio
                </div>

                <div className="space-y-1 sm:space-y-1.5">
                  {PORTFOLIO_PILLS.map((pill, idx) => {
                    const Icon = pill.icon;
                    return (
                      <motion.a
                        key={pill.label}
                        href="#portfolio"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.22 + idx * 0.06 }}
                        whileHover={{ x: 3 }}
                        className="flex items-center gap-1.5 sm:gap-2.5 px-1.5 py-1 sm:px-2.5 sm:py-2 rounded-lg sm:rounded-xl border border-slate-100 bg-slate-50/75 hover:bg-blue-50/70 hover:border-blue-200 transition-colors text-[9.5px] sm:text-xs font-semibold text-slate-700"
                      >
                        <span
                          className={`w-4 h-4 sm:w-6 sm:h-6 rounded-md sm:rounded-lg flex items-center justify-center shrink-0 ${pill.color}`}
                        >
                          <Icon className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                        </span>
                        <span className="truncate">{pill.label}</span>
                      </motion.a>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width White Company Credibility Strip */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.06)] px-4 py-4 sm:px-6 sm:py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-slate-200">
          <div className="flex items-center gap-3.5 lg:pr-5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0052CC] shrink-0">
              <FileBadge className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-slate-500">GSTIN</div>
              <div className="font-mono text-sm font-bold text-[#0F172A] truncate">
                {COMPANY_CREDENTIALS.gstin}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 lg:px-5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0052CC] shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-slate-500">Drug Licences</div>
              <div className="font-mono text-xs font-bold text-[#0F172A] leading-snug">
                <div>{COMPANY_CREDENTIALS.drugLicences[0].number}</div>
                <div>{COMPANY_CREDENTIALS.drugLicences[1].number}</div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 lg:px-5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0052CC] shrink-0">
              <Factory className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-slate-500">Manufacturing Partners</div>
              <div className="text-xs font-bold text-[#0F172A] leading-snug">
                Symbiosis Group &amp; Legency Remedies
              </div>
            </div>
          </div>

          <Link
            href="/company-compliance"
            className="flex items-center gap-3.5 lg:pl-5 group"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0052CC] shrink-0 group-hover:bg-[#0052CC] group-hover:text-white transition-colors">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-slate-500 group-hover:text-[#0052CC] transition-colors">
                Certified Standards
              </div>
              <div className="text-xs font-bold text-[#0F172A] leading-snug">
                ISO 9001:2015 | GMP | WHO-GMP | PIC/S
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
