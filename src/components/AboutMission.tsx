'use client';

import {
  ArrowRight,
  Award,
  Building2,
  FileBadge,
  FlaskConical,
  Handshake,
  HeartPulse,
  Leaf,
  Package,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { PROMISE_PILLARS } from '../data/pharmaData';

const KEY_FACTS = [
  { value: '23ACPFA0306A1Z8', label: 'Registered GSTIN', icon: FileBadge },
  { value: '20B & 21B', label: 'Wholesale Drug Licences', icon: Award },
  { value: '2 Partners', label: 'Symbiosis Group & Legency', icon: Building2 },
  { value: '6 Brands', label: 'Commercial Portfolio', icon: Package },
];

const PILLAR_STYLES = [
  {
    icon: ShieldCheck,
    iconBox: 'bg-blue-50 border-blue-100 text-[#0052CC]',
    cornerGlow: 'from-blue-100/70 via-blue-50/30 to-transparent',
  },
  {
    icon: FlaskConical,
    iconBox: 'bg-violet-50 border-violet-100 text-violet-700',
    cornerGlow: 'from-violet-100/70 via-violet-50/30 to-transparent',
  },
  {
    icon: Handshake,
    iconBox: 'bg-emerald-50 border-emerald-100 text-emerald-700',
    cornerGlow: 'from-emerald-100/70 via-emerald-50/30 to-transparent',
  },
  {
    icon: HeartPulse,
    iconBox: 'bg-amber-50 border-amber-100 text-amber-600',
    cornerGlow: 'from-amber-100/70 via-amber-50/30 to-transparent',
  },
];

const MISSION_TILES = [
  { label: 'Quality First', icon: ShieldCheck, color: 'text-[#0052CC]' },
  { label: 'Patient Safety', icon: Users, color: 'text-sky-700' },
  { label: 'Long-term Trust', icon: Handshake, color: 'text-emerald-600' },
  { label: 'Regulatory Compliance', icon: Target, color: 'text-indigo-600' },
  { label: 'Consistent Supply', icon: TrendingUp, color: 'text-blue-700' },
  { label: 'Better Health', icon: Leaf, color: 'text-emerald-700' },
];

export function AboutMission() {
  return (
    <section
      id="about"
      className="scroll-mt-20 bg-gradient-to-b from-[#F4F8FF] via-[#F8FBFF] to-white py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Our Commitment Header */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="text-[11px] font-bold tracking-[0.14em] text-[#0052CC] uppercase">
              Our Commitment
            </span>
            <span className="w-8 h-0.5 bg-[#0052CC] rounded-full" aria-hidden="true" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] mb-2">
            Quality, Safety &amp; Trust at Every Step
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Backed by stringent quality systems, regulatory compliance, and a patient-centric
            approach, we deliver reliable and effective pharmaceutical solutions.
          </p>
        </div>

        {/* 4 Colored-Accent Pillar Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {PROMISE_PILLARS.map((pillar, index) => {
            const style = PILLAR_STYLES[index] ?? PILLAR_STYLES[0];
            const Icon = style.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 1, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3 }}
                className="relative overflow-hidden bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-[0_8px_24px_rgba(15,23,42,0.04)] hover:border-blue-300 hover:shadow-md transition-all duration-200"
              >
                <div
                  className={`pointer-events-none absolute -right-6 -bottom-6 w-28 h-28 rounded-tl-full bg-gradient-to-tl ${style.cornerGlow}`}
                  aria-hidden="true"
                />
                <div className="relative">
                  <div className="flex items-center justify-between gap-3 mb-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${style.iconBox}`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#0F172A] truncate">
                        {pillar.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums shrink-0">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Royal Blue Full-Width Key Facts Bar */}
        <motion.div
          initial={{ opacity: 1, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl bg-gradient-to-r from-[#0047B3] via-[#0052CC] to-[#0277BD] text-white px-5 py-5 sm:px-8 sm:py-6 shadow-[0_14px_34px_rgba(0,82,204,0.2)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-white/15"
        >
          {KEY_FACTS.map((fact, idx) => {
            const Icon = fact.icon;
            return (
              <div
                key={fact.label}
                className={`flex items-center gap-3.5 ${idx > 0 ? 'lg:pl-6' : ''} ${
                  idx < KEY_FACTS.length - 1 ? 'lg:pr-4' : ''
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-base sm:text-lg font-bold text-white tabular-nums truncate">
                    {fact.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-blue-100 mt-0.5 truncate">
                    {fact.label}
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Bottom Split: About AIR Pharmaceuticals + Six Core Commitments Tiles */}
        <div className="pt-2 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="text-[11px] font-bold tracking-[0.14em] text-[#0052CC] uppercase">
                About AIR Pharmaceuticals
              </span>
              <span className="w-8 h-0.5 bg-[#0052CC] rounded-full" aria-hidden="true" />
            </div>

            <h2 className="font-display text-xl sm:text-2xl lg:text-[26px] font-bold tracking-tight text-[#0F172A] leading-snug">
              Pharmaceutical Marketing &amp; B2B Distribution Operations
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              AIR PHARMACEUTICALS is an Indian pharmaceutical marketing and wholesale distribution
              company headquartered at Vaishali, Ghaziabad, operating under registered GSTIN
              (23ACPFA0306A1Z8) and Form 20B &amp; 21B wholesale drug licences. We partner with
              certified manufacturers — Symbiosis Pharmaceuticals Pvt. Ltd. and Legency Remedies
              Pvt. Ltd. — to ensure reliable supply for distributors, stockists, and institutions.
            </p>

            <div className="pt-1">
              <Link
                href="/company-compliance"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-300 bg-white hover:border-[#0052CC] hover:text-[#0052CC] text-xs sm:text-sm font-semibold text-[#0F172A] transition-colors shadow-2xs"
              >
                <span>Verify Credentials &amp; Profile</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-gradient-to-br from-white via-[#F4F8FF] to-[#EAF2FE] border border-slate-200/90 p-5 sm:p-7 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
              <div className="inline-flex items-center gap-3 mb-2">
                <span className="text-[11px] font-bold tracking-[0.14em] text-[#0052CC] uppercase">
                  Our Mission
                </span>
                <span className="w-8 h-0.5 bg-[#0052CC] rounded-full" aria-hidden="true" />
              </div>

              <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] mb-5">
                Six Core Commitments Guiding Every Partnership
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
                {MISSION_TILES.map((tile) => {
                  const Icon = tile.icon;
                  return (
                    <div
                      key={tile.label}
                      className="bg-white border border-slate-200/80 rounded-xl p-3 flex flex-col items-center justify-center text-center gap-2 shadow-2xs hover:border-blue-200 transition-colors"
                    >
                      <div className={`w-9 h-9 rounded-lg bg-slate-50 flex items-center justify-center ${tile.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-semibold text-[#0F172A] leading-tight">
                        {tile.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
