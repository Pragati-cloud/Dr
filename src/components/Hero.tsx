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

const HERO_CATEGORIES = [
  { label: 'Respiratory Care', icon: Wind, color: 'text-sky-600 bg-sky-50' },
  { label: 'Anti-Infective Care', icon: Microscope, color: 'text-indigo-600 bg-indigo-50' },
  { label: 'Allergy & Airway', icon: ShieldCheck, color: 'text-rose-600 bg-rose-50' },
  { label: 'Gastro Care', icon: Pill, color: 'text-amber-600 bg-amber-50' },
  { label: 'Immunity & Nutrition', icon: HeartPulse, color: 'text-emerald-600 bg-emerald-50' },
];

export function Hero({ onSelectProduct, onPartnerInquiry }: HeroProps) {
  const featuredProduct = PRODUCTS[3]; // AIRFORM-B 400 AIRCAPS

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-[#F6F9FF] via-[#ECF3FE] to-[#E3EEFD] pt-8 pb-10 sm:pt-12 sm:pb-12 lg:pt-14 lg:pb-14"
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center pb-8 sm:pb-10">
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

          {/* Right Column: Floating Portfolio Card + Featured Pack */}
          <motion.div
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[540px] min-h-[300px] sm:min-h-[340px] flex items-center justify-center">
              {/* Soft backdrop circle */}
              <div
                className="absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-sky-200/50 to-blue-100/40 -z-0"
                aria-hidden="true"
              />

              {/* Tilted Product Portfolio UI Card */}
              <div className="relative z-20 -mr-6 sm:-mr-10 -rotate-3 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl shadow-[0_18px_40px_rgba(15,23,42,0.12)] p-3.5 sm:p-4 w-[210px] sm:w-[240px]">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="font-display text-sm font-bold text-[#0052CC]">
                    AIR <span className="text-[10px] font-medium text-slate-500">Portfolio</span>
                  </span>
                  <a
                    href="#portfolio"
                    aria-label="Search product portfolio"
                    className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-[#0052CC]"
                  >
                    <Search className="w-3.5 h-3.5" />
                  </a>
                </div>
                <div className="text-[11px] font-semibold text-[#0F172A] mb-2">
                  Product Portfolio
                </div>
                <div className="space-y-1.5">
                  {HERO_CATEGORIES.map((cat) => {
                    const Icon = cat.icon;
                    return (
                      <a
                        key={cat.label}
                        href="#portfolio"
                        className="flex items-center gap-2 px-2 py-1.5 rounded-lg border border-slate-100 bg-slate-50/70 hover:bg-sky-50/70 hover:border-sky-200 transition-colors text-[11px] font-medium text-slate-700"
                      >
                        <span
                          className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${cat.color}`}
                        >
                          <Icon className="w-3 h-3" />
                        </span>
                        <span className="truncate">{cat.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Featured Product Box Card */}
              <button
                type="button"
                onClick={() => onSelectProduct(featuredProduct)}
                className="relative z-10 bg-white border border-slate-200/90 rounded-2xl shadow-[0_18px_40px_rgba(15,23,42,0.1)] p-3 sm:p-4 w-[210px] sm:w-[250px] text-left group cursor-pointer hover:border-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                aria-label={`Inspect ${featuredProduct.name} specifications`}
              >
                <div className="aspect-[4/3] w-full rounded-xl bg-gradient-to-b from-sky-50/70 to-white flex items-center justify-center overflow-hidden mb-2.5 p-2">
                  <img
                    src={featuredProduct.productPhoto}
                    alt={`${featuredProduct.name} packaging`}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[#0052CC]">
                  Featured Formulation
                </div>
                <div className="font-display text-sm font-bold text-[#0F172A] truncate">
                  {featuredProduct.name}
                </div>
                <div className="text-[11px] text-slate-500 truncate mt-0.5">
                  {featuredProduct.packSize} · DPI
                </div>
              </button>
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
