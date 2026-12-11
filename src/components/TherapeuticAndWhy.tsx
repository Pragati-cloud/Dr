'use client';

import {
  Activity,
  Droplets,
  HeartPulse,
  Microscope,
  Pill,
  ShieldCheck,
  Stethoscope,
  Wind,
} from 'lucide-react';
import { motion } from 'motion/react';
import { THERAPEUTIC_SEGMENTS, WHY_AIR_PILLARS } from '../data/pharmaData';

const SEGMENT_ICONS = [
  Wind,
  Activity,
  ShieldCheck,
  Droplets,
  Microscope,
  HeartPulse,
  Stethoscope,
];

export function TherapeuticAndWhy() {
  return (
    <section
      id="segments"
      className="relative overflow-hidden bg-[#0B2545] text-slate-100 border-b border-slate-800 py-12 sm:py-16 lg:py-20"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 15% 20%, rgba(14, 165, 233, 0.16), transparent 42%), radial-gradient(circle at 85% 80%, rgba(2, 132, 199, 0.14), transparent 45%)',
        }}
        aria-hidden="true"
      />
      <motion.svg
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-24 top-1/3 w-[520px] h-64 text-sky-400/[0.06]"
        viewBox="0 0 520 240"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M10 180C120 40 240 60 360 150C430 202 480 185 515 135"
          stroke="currentColor"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M35 215C145 85 265 105 385 188C445 228 490 215 518 175"
          stroke="currentColor"
          strokeWidth="9"
          strokeLinecap="round"
        />
      </motion.svg>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14 lg:space-y-16">
        <div>
          <div className="max-w-2xl mb-6 sm:mb-8">
            <p className="text-xs font-medium text-sky-300 tracking-wide mb-1.5">
              Our Therapeutic Segments
            </p>
            <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-white mb-2">
              Comprehensive Clinical Coverage Across Respiratory &amp; Allied Care
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed tracking-[0.01em]">
              Designed to support pulmonologists, general physicians, and hospital formularies with
              focused therapies across core and allied segments.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {THERAPEUTIC_SEGMENTS.map((segment, index) => {
              const Icon = SEGMENT_ICONS[index];
              return (
                <motion.div
                  key={segment.name}
                  initial={{ opacity: 1, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.26, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -3 }}
                  className="p-4 sm:p-5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] hover:border-sky-400/40 transition-colors duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2.5 sm:mb-3.5">
                      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-sky-500/15 border border-sky-400/25 flex items-center justify-center text-sky-300">
                        <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                      </div>
                      <span className="font-mono text-[10px] sm:text-xs text-sky-300/80 tabular-nums">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-sm sm:text-base font-semibold text-white mb-1.5">
                      {segment.name}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed tracking-[0.01em]">
                      {segment.scope}
                    </p>
                  </div>
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 1, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.26, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="p-4 sm:p-5 rounded-xl border border-sky-400/30 bg-gradient-to-br from-sky-500/15 to-[#091E3A] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2.5 sm:mb-3.5">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-300">
                    <Pill className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                  </div>
                  <span className="font-mono text-[10px] sm:text-xs text-sky-300/80 tabular-nums">08</span>
                </div>
                <h3 className="font-display text-sm sm:text-base font-semibold text-white mb-1.5">
                  Allied Gastrointestinal Care
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed tracking-[0.01em]">
                  Supporting upper GI management with acid-suppression and prokinetic formulations.
                </p>
              </div>
              <a
                href="#portfolio"
                className="mt-3 sm:mt-4 text-xs font-semibold text-sky-300 hover:text-white underline underline-offset-4 self-start transition-colors"
              >
                View Portfolio Range
              </a>
            </motion.div>
          </div>
        </div>

        <div className="pt-8 sm:pt-12 border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-sky-300 tracking-wide mb-1.5">
                Why AIR Pharmaceuticals?
              </p>
              <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-white mb-2.5 sm:mb-3">
                Built on Scientific Integrity &amp; Clinical Trust
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed tracking-[0.01em]">
                Every partnership and formulation decision reflects our commitment to patient
                outcomes, ethical medical detailing, and dependable pharmaceutical quality.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5">
              {WHY_AIR_PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.index}
                  initial={{ opacity: 1, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.26, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className={`p-4 sm:p-5 rounded-xl border border-white/10 bg-white/[0.04] hover:border-sky-400/35 transition-colors duration-200 ${
                    idx === WHY_AIR_PILLARS.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="px-2 py-0.5 rounded bg-sky-500/15 border border-sky-400/25 font-mono text-[11px] text-sky-300 tabular-nums">
                      {pillar.index}
                    </span>
                    <h3 className="font-display text-sm sm:text-base font-semibold text-white">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed tracking-[0.01em]">
                    {pillar.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
