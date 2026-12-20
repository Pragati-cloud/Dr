'use client';

import {
  ArrowUpRight,
  Award,
  Building2,
  CheckCircle2,
  Factory,
  Handshake,
  Hospital,
  PackageCheck,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { MANUFACTURING_PARTNERS, PARTNERSHIP_CATEGORIES } from '../data/pharmaData';
import { LocationMap } from './LocationMap';

interface PartnersAndManufacturingProps {
  onSelectPartnershipType: (role: string) => void;
}

const PARTNER_ICONS = [PackageCheck, Building2, Hospital, Stethoscope, Handshake];

export function PartnersAndManufacturing({
  onSelectPartnershipType,
}: PartnersAndManufacturingProps) {
  return (
    <section id="partners" className="bg-[#F4F8FC] py-10 sm:py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 1, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between shadow-xs"
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-[#0B2545] to-sky-600" />
            <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-sky-700 mb-2">
                  <div className="w-7 h-7 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold">Our Manufacturing Partners</span>
                </div>

                <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0B2545] mb-2 sm:mb-3">
                  Verified Manufacturing Partnerships
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3 sm:mb-4">
                  AIR Pharmaceuticals collaborates with established, certified pharmaceutical
                  manufacturers with in-house QC laboratories and R&amp;D capabilities:
                </p>

                <div className="space-y-3 mb-3 sm:mb-4">
                  {MANUFACTURING_PARTNERS.map((partner, idx) => (
                    <div
                      key={partner.id}
                      className="relative overflow-hidden bg-gradient-to-br from-slate-50 to-sky-50/60 border border-slate-200 rounded-xl p-3 sm:p-4 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-[11px] sm:text-xs font-semibold text-sky-700">
                          {partner.unitLabel}
                        </div>
                        <Factory className="w-4 h-4 text-sky-700/70 shrink-0" />
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#0B2545] shrink-0 shadow-2xs">
                          <Building2 className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="font-display text-sm sm:text-base font-bold text-[#0B2545]">
                            {partner.name}
                          </h3>
                          {partner.shortName !== partner.name && (
                            <p className="text-[11px] font-medium text-sky-800">
                              {partner.shortName} (7 Group Units · Est. {partner.established})
                            </p>
                          )}
                          <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                            {partner.address}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {partner.certifications.map((cert) => (
                          <span
                            key={cert}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-emerald-200 text-[10.5px] font-semibold text-emerald-800"
                          >
                            <Award className="w-3 h-3" />
                            <span>{cert}</span>
                          </span>
                        ))}
                      </div>

                      {idx === 0 && (
                        <LocationMap
                          title={partner.name}
                          subtitle={partner.address}
                          badgeText="Kala Amb · HP 173030"
                          searchQueries={MANUFACTURING_PARTNERS[0].searchQueries}
                          heightClassName="h-28 sm:h-32"
                          defaultZoom={14}
                        />
                      )}

                      <ul className="space-y-1 pt-1">
                        {partner.highlights.slice(0, 2).map((h) => (
                          <li key={h} className="flex items-start gap-1.5 text-[11px] text-slate-600">
                            <CheckCircle2 className="w-3.5 h-3.5 text-sky-700 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 sm:pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] text-slate-500">
                  Separate licensed manufacturing entities per supplied packaging.
                </span>
                <Link
                  href="/company-compliance"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-[#0B2545] transition-colors"
                >
                  <span>View Manufacturing &amp; Compliance Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>

          <motion.div
            id="distribution"
            initial={{ opacity: 1, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between shadow-xs"
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-sky-600 to-cyan-500" />
            <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-sky-700 mb-1.5 sm:mb-2">
                  Distribution &amp; Business Partnerships
                </p>
                <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0B2545] mb-2 sm:mb-3">
                  Building a Reliable Distribution Network Across India
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3 sm:mb-4">
                  Our objective is to establish dependable access to respiratory and allied
                  formulations nationwide. We welcome formal business associations with:
                </p>

                <div className="space-y-2">
                  {PARTNERSHIP_CATEGORIES.map((category, index) => {
                    const Icon = PARTNER_ICONS[index];
                    return (
                      <motion.button
                        key={category}
                        type="button"
                        whileHover={{ x: 4 }}
                        transition={{ duration: 0.15 }}
                        onClick={() => onSelectPartnershipType(category)}
                        className="w-full p-2 sm:p-2.5 rounded-lg border border-slate-200 bg-slate-50/50 hover:bg-sky-50/60 hover:border-sky-300 flex items-center justify-between gap-3 text-left transition-colors duration-150 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                      >
                        <div className="flex items-center gap-2.5 sm:gap-3">
                          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-sky-700 group-hover:bg-sky-700 group-hover:text-white group-hover:border-sky-700 transition-colors shrink-0">
                            <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </div>
                          <span className="text-xs sm:text-sm font-medium text-[#0B2545] group-hover:text-sky-800 transition-colors">
                            {category}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-sky-700 whitespace-nowrap shrink-0">
                          <span>Enquire</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 mt-4 sm:pt-6 sm:mt-6 border-t border-slate-200 flex items-center justify-between gap-4">
                <span className="text-[11px] sm:text-xs text-slate-500">
                  Select any category above to pre-fill the business enquiry form.
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
