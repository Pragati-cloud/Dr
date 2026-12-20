'use client';

import {
  ArrowRight,
  Award,
  BarChart3,
  Box,
  Building2,
  FlaskConical,
  Handshake,
  Microscope,
} from 'lucide-react';
import Link from 'next/link';

const ADVANTAGE_CARDS = [
  {
    title: 'Wide Product Range',
    description: 'Diverse respiratory & allied formulations across key therapeutic areas.',
    icon: Box,
    bgClass: 'bg-[#EFF6FF] border-blue-100',
    iconClass: 'text-[#0052CC]',
  },
  {
    title: 'Reliable Supply Chain',
    description: 'Consistent availability & timely deliveries for stockists and institutions.',
    icon: Handshake,
    bgClass: 'bg-[#F5F3FF] border-violet-100',
    iconClass: 'text-violet-700',
  },
  {
    title: 'Business Growth Support',
    description: 'Visual aids, product detailing collateral & dedicated partner assistance.',
    icon: BarChart3,
    bgClass: 'bg-[#ECFDF5] border-emerald-100',
    iconClass: 'text-emerald-700',
  },
];

const MANUFACTURING_CAPABILITIES = [
  { icon: Building2, label: '7 Manufacturing Units (Symbiosis Group) + Legency Remedies' },
  { icon: FlaskConical, label: 'In-house QC Laboratories' },
  { icon: Microscope, label: 'R&D Facilities' },
  { icon: Award, label: 'GMP, WHO-GMP & PIC/S Recognized' },
];

export function DistributorHighlights() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Tailored Advantages for Distributors */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-4 space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0052CC]">
              Why Partner With Us
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] leading-tight">
              Tailored Advantages for Distributors
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              A business partnership designed for growth, reliability and long-term success.
            </p>
            <div className="w-10 h-1 bg-[#0052CC] rounded-full pt-0.5" />
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {ADVANTAGE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className={`rounded-2xl border p-4 sm:p-5 transition-shadow hover:shadow-md ${card.bgClass}`}
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className={`shrink-0 ${card.iconClass}`}>
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.75]" />
                    </div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-[#0F172A]">
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Our Manufacturing Partner Horizontal Banner Card */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-[0_12px_36px_rgba(15,23,42,0.06)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Photo */}
          <div className="lg:col-span-4 relative min-h-[200px] sm:min-h-[220px] bg-slate-100">
            <img
              src="/assets/manufacturing-lab.webp"
              alt="Pharmaceutical manufacturing and quality control laboratory"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Middle Summary */}
          <div className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-slate-100">
            <span className="inline-flex self-start px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[11px] font-semibold text-[#0052CC] mb-3">
              Our Manufacturing Partners
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] leading-snug mb-2">
              Symbiosis Group &amp; Legency Remedies
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              State-of-the-art manufacturing facilities in Kala Amb &amp; Baddi (HP) with robust
              quality systems, QC labs and R&amp;D support.
            </p>
            <Link
              href="/company-compliance"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052CC] hover:text-[#0041A3] transition-colors self-start group"
            >
              <span>Know More</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Right Capabilities */}
          <div className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-center space-y-3.5 bg-slate-50/40">
            {MANUFACTURING_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div key={cap.label} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#0052CC] shrink-0 shadow-2xs">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs sm:text-[13px] font-medium text-slate-700">
                    {cap.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
