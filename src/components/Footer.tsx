import { ArrowUpRight, ChevronRight, FileBadge, Info, LayoutGrid, MapPin, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { COMPANY_CREDENTIALS } from '../data/pharmaData';

const NAV_LINKS = [
  { href: '/#portfolio', label: 'Product Portfolio' },
  { href: '/#partners', label: 'Manufacturing Partners' },
  { href: '/#distribution', label: 'Distribution Opportunities' },
  { href: '/company-compliance', label: 'Compliance & Credentials' },
  { href: '/#contact', label: 'Become a Distributor' },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#071A33] via-[#061830] to-[#041224] text-slate-300 pt-12 pb-14 sm:pt-16 sm:pb-16">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-6 pb-10">
          {/* Brand Column */}
          <div className="md:col-span-3 space-y-3.5">
            <div className="hidden md:inline-block bg-white rounded-xl px-3.5 py-2 shadow-sm border border-white/15">
              <div className="aspect-[1.95/1] w-36 sm:w-40 overflow-hidden">
                <img
                  src="/assets/aistudio/image_2a97cf98.webp"
                  alt="AIR PHARMACEUTICALS | Breathing Life into Healing"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[50%_51%]"
                />
              </div>
            </div>
            <p className="font-display text-[15px] font-semibold text-white tracking-[0.01em]">
              Breathing <span className="text-sky-400">Life</span>. Building{' '}
              <span className="text-sky-400">Health</span>.
            </p>
            <p className="text-xs text-slate-400 tracking-[0.02em]">
              Quality &nbsp;|&nbsp; Safety &nbsp;|&nbsp; Trust &nbsp;|&nbsp; Better Health
            </p>
          </div>

          {/* Marketing Office Column */}
          <div className="md:col-span-3 md:border-l md:border-white/10 md:pl-7 space-y-3 text-sm">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-400/25 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-sky-400" />
              </span>
              <h3 className="font-display text-sm font-semibold text-white">
                Marketing Office
              </h3>
            </div>
            <p className="text-[13px] text-slate-300 leading-relaxed">
              E-1407, Express Green, Sector-1,
              <br />
              Vaishali, Ghaziabad,
              <br />
              Uttar Pradesh – 201010, India.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 md:border-l md:border-white/10 md:pl-7 space-y-3 text-sm">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-400/25 flex items-center justify-center shrink-0">
                <LayoutGrid className="w-4 h-4 text-sky-400" />
              </span>
              <h3 className="font-display text-sm font-semibold text-white">Navigation</h3>
            </div>
            <ul className="space-y-2">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group flex items-center justify-between text-[13px] text-slate-300 hover:text-sky-300 transition-colors"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-sky-400/70 group-hover:text-sky-300 group-hover:translate-x-0.5 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Regulatory Information Column */}
          <div className="md:col-span-3 md:border-l md:border-white/10 md:pl-7 space-y-3 text-sm">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-400/25 flex items-center justify-center shrink-0">
                <FileBadge className="w-4 h-4 text-sky-400" />
              </span>
              <h3 className="font-display text-sm font-semibold text-white">
                Company &amp; Regulatory Info
              </h3>
            </div>
            <div className="space-y-2 text-[12.5px] text-slate-300">
              <div>
                <span className="text-[11px] text-slate-400 block">GSTIN</span>
                <span className="font-mono font-semibold text-white">
                  {COMPANY_CREDENTIALS.gstin}
                </span>
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block">Wholesale Drug Licences</span>
                <div className="font-mono text-xs text-sky-300">
                  {COMPANY_CREDENTIALS.drugLicences[0].number}
                </div>
                <div className="font-mono text-xs text-sky-300">
                  {COMPANY_CREDENTIALS.drugLicences[1].number}
                </div>
              </div>
              <Link
                href="/company-compliance"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 pt-1"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verify Full Credentials</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Website Disclaimer Box */}
        <div className="space-y-6">
          <div className="flex items-start gap-3.5 bg-white/[0.03] border border-sky-400/20 rounded-xl px-5 py-4 text-xs text-slate-300 leading-relaxed">
            <span className="w-7 h-7 rounded-full border border-sky-400/40 bg-sky-500/10 flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-3.5 h-3.5 text-sky-300" />
            </span>
            <p>
              <span className="font-semibold text-white">Website Disclaimer:</span> All
              pharmaceutical products are subject to applicable regulatory approvals and prescription
              requirements. Product information is intended for healthcare professionals and must be
              read alongside approved prescribing information. Product availability and indications are
              subject to applicable approvals.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-400">
            <p>&copy; {new Date().getFullYear()} AIR PHARMACEUTICALS. All Rights Reserved.</p>
            <p className="text-slate-300">Respiring a Healthier Tomorrow</p>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Wave Accent */}
      <svg
        viewBox="0 0 1440 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-x-0 bottom-0 w-full h-14 sm:h-16 pointer-events-none opacity-45"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 54C240 20 480 82 720 52C960 22 1200 12 1440 44V90H0V54Z"
          fill="#0284C7"
          fillOpacity="0.22"
        />
        <path
          d="M0 68C280 88 560 36 880 56C1120 71 1300 42 1440 28V90H0V68Z"
          fill="#38BDF8"
          fillOpacity="0.18"
        />
      </svg>
    </footer>
  );
}
