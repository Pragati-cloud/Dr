'use client';

import { Award, HeartPulse, Microscope, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { MISSION_POINTS, OUR_COMMITMENT, PROMISE_PILLARS } from '../data/pharmaData';
import { BrandMark } from './BrandMark';

const KEY_FACTS = [
  { value: '23ACPFA0306A1Z8', label: 'Registered GSTIN' },
  { value: '20B & 21B', label: 'Wholesale Drug Licences' },
  { value: '2 Partners', label: 'Symbiosis Group & Legency' },
  { value: '6 Brands', label: 'Commercial Portfolio' },
];

const PROMISE_ICONS = [ShieldCheck, Award, Microscope, HeartPulse];

export function AboutMission() {
  return (
    <section id="about" className="scroll-mt-20 bg-[#F4F8FC] py-10 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Our Promise Cards + Key Facts Strip with balanced uniform spacing */}
        <div>
          <div className="mb-4 flex items-center justify-between gap-4">
            <p className="text-xs font-semibold text-sky-700 tracking-[0.12em] uppercase">
              Our Commitment
            </p>
            <p className="font-mono text-xs text-slate-500 hidden sm:block">
              Quality · Safety · Trust · Better Health
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {PROMISE_PILLARS.map((pillar, index) => {
              const Icon = PROMISE_ICONS[index];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 1, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -2 }}
                  className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-6 shadow-2xs hover:border-sky-300 hover:shadow-md transition-all duration-200"
                >
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-700">
                      <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                    </div>
                    <span className="font-mono text-[11px] sm:text-xs text-slate-400 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-sm sm:text-lg font-semibold text-[#0B2545] mb-1.5">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {pillar.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 1, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 sm:mt-5 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 bg-white border border-slate-200/90 rounded-2xl px-5 py-5 sm:px-8 sm:py-7 shadow-2xs"
          >
            {KEY_FACTS.map((fact, idx) => (
              <div
                key={fact.label}
                className={`${idx > 0 ? 'lg:border-l lg:border-slate-200 lg:pl-6' : ''}`}
              >
                <div className="font-display text-lg sm:text-2xl font-bold text-[#0B2545] tabular-nums">
                  {fact.value}
                </div>
                <div className="text-[11px] sm:text-sm text-slate-500 mt-0.5 sm:mt-1">
                  {fact.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="mt-10 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 1, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between gap-5 sm:gap-8"
          >
            <div>
              <p className="text-xs font-semibold text-sky-700 mb-1.5 sm:mb-2">
                About AIR Pharmaceuticals
              </p>
              <h2 className="font-display text-xl sm:text-3xl font-bold tracking-tight text-[#0B2545] mb-3.5 sm:mb-5">
                Pharmaceutical Marketing &amp; B2B Distribution Operations
              </h2>
              <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                <p>
                  AIR PHARMACEUTICALS is an Indian pharmaceutical marketing and wholesale
                  distribution organisation headquartered at Vaishali, Ghaziabad, Uttar Pradesh,
                  operating under registered GSTIN (23ACPFA0306A1Z8) and valid Form 20B &amp; 21B
                  wholesale drug licences.
                </p>
                <p>
                  We partner with certified manufacturing facilities — including Symbiosis
                  Pharmaceuticals Pvt. Ltd. and Legency Remedies Pvt. Ltd. — to ensure consistent
                  product quality, batch traceability, and reliable commercial availability.
                </p>
                <p>
                  Our focus is on building long-term, transparent business relationships with
                  authorized distributors, stockists, wholesalers, and institutional buyers across
                  India.
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden bg-gradient-to-br from-[#0B2545] to-[#0E3663] text-white rounded-xl p-4 sm:p-8 shadow-md">
              <motion.svg
                animate={{ x: [0, 8, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -right-10 -bottom-10 w-56 h-40 text-sky-300/15"
                viewBox="0 0 220 140"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M10 90C60 20 130 35 210 10"
                  stroke="currentColor"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path
                  d="M30 120C85 55 150 68 215 45"
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              </motion.svg>
              <div className="relative">
                <div className="flex items-center gap-2.5 sm:gap-3 mb-2.5 sm:mb-4">
                  <BrandMark className="w-8 h-4 sm:w-9 sm:h-5" inverted />
                  <span className="text-xs font-medium text-sky-300 tracking-wide">
                    Our Commitment · {OUR_COMMITMENT.tagline}
                  </span>
                </div>
                <p className="font-display text-sm sm:text-base font-medium text-white leading-relaxed tracking-[0.01em]">
                  {OUR_COMMITMENT.statement}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 1, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.38, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-8 h-full flex flex-col justify-between shadow-xs">
              <div>
                <p className="text-xs font-semibold text-sky-700 mb-1.5 sm:mb-2">Our Mission</p>
                <h3 className="font-display text-lg sm:text-2xl font-bold text-[#0B2545] mb-4 sm:mb-6">
                  Six Core Commitments Guiding Every Formulation
                </h3>

                <ol className="divide-y divide-slate-100">
                  {MISSION_POINTS.map((point, idx) => (
                    <li
                      key={point}
                      className="py-2.5 sm:py-4 first:pt-0 last:pb-0 flex items-center gap-3 sm:gap-4 group"
                    >
                      <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-sky-50 border border-sky-100 font-mono text-[11px] sm:text-xs font-semibold text-sky-700 flex items-center justify-center tabular-nums shrink-0 group-hover:bg-sky-700 group-hover:text-white transition-colors duration-150">
                        0{idx + 1}
                      </span>
                      <span className="text-xs sm:text-base text-slate-700 leading-snug sm:leading-relaxed">
                        {point}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-5 pt-4 sm:mt-8 sm:pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 sm:gap-4 text-[11px] sm:text-xs text-slate-500">
                <span className="font-medium text-slate-700">
                  Headquarters · Vaishali, Ghaziabad (UP)
                </span>
                <span>Quality · Safety · Trust · Better Health</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
