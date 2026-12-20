'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

interface NavbarProps {
  onPartnerInquiry: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '/#top', active: true },
  { label: 'Products', href: '/#portfolio', active: false },
  { label: 'Manufacturing', href: '/#partners', active: false },
  { label: 'Distribution', href: '/#distribution', active: false },
  { label: 'Compliance', href: '/company-compliance', active: false },
  { label: 'About Us', href: '/#about', active: false },
  { label: 'Contact', href: '/#contact', active: false },
];

export function Navbar({ onPartnerInquiry }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 pointer-events-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#top"
          className="pointer-events-auto inline-flex items-center justify-center rounded-full bg-white/95 backdrop-blur-md border border-white/90 shadow-[0_4px_20px_rgba(11,37,69,0.06)] px-3.5 py-1.5 sm:px-4 sm:py-1.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          aria-label="AIR PHARMACEUTICALS Home"
        >
          <span className="aspect-[1.95/1] h-8 sm:h-10 overflow-hidden block">
            <img
              src="/assets/aistudio/image_2a97cf98.webp"
              alt="AIR PHARMACEUTICALS | Breathing Life into Healing"
              className="w-full h-full object-cover object-[50%_51%] mix-blend-multiply"
            />
          </span>
        </a>

        <nav
          className="pointer-events-auto hidden md:flex items-center gap-6 lg:gap-8 rounded-full bg-white/92 backdrop-blur-md border border-white/90 shadow-[0_4px_20px_rgba(11,37,69,0.06)] px-7 py-2.5 text-sm font-medium text-slate-700"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`py-0.5 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded ${
                link.active
                  ? 'text-[#0277BD] font-semibold'
                  : 'text-slate-700 hover:text-[#0277BD]'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="pointer-events-auto flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onPartnerInquiry}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#064E7B] hover:bg-[#053E63] rounded-full shadow-[0_4px_16px_rgba(6,78,123,0.22)] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
          >
            Become a Distributor
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/95 backdrop-blur-md border border-white/90 shadow-sm text-slate-700 hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="pointer-events-auto md:hidden mx-4 rounded-2xl border border-slate-200/80 bg-white/95 backdrop-blur-md shadow-xl px-4 py-4 space-y-2">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-2.5 text-sm font-medium rounded-lg ${
                  link.active
                    ? 'text-[#0277BD] bg-sky-50 font-semibold'
                    : 'text-slate-700 hover:text-[#064E7B] hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onPartnerInquiry();
              }}
              className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#064E7B] hover:bg-[#053E63] rounded-full transition-colors min-h-[44px]"
            >
              Become a Distributor
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
