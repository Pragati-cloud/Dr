'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

interface NavbarProps {
  onPartnerInquiry?: () => void;
  activeHref?: string;
  showBrochureButton?: boolean;
}

const NAV_LINKS = [
  { label: 'Home', href: '/#top' },
  { label: 'About Us', href: '/#about' },
  { label: 'Products', href: '/#portfolio' },
  { label: 'Manufacturing', href: '/#partners' },
  { label: 'Distributors', href: '/#distribution' },
  { label: 'Compliance', href: '/company-compliance' },
  { label: 'Contact', href: '/#contact' },
];

export function Navbar({
  onPartnerInquiry,
  activeHref = '/#top',
  showBrochureButton = false,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white md:bg-white/95 md:backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <Link
          href="/#top"
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
          aria-label="AIR PHARMACEUTICALS Home"
        >
          <span className="aspect-[1.95/1] h-9 sm:h-11 overflow-hidden block">
            <img
              src="/assets/aistudio/image_2a97cf98.webp"
              alt="AIR PHARMACEUTICALS"
              className="w-full h-full object-cover object-[50%_51%] mix-blend-multiply"
            />
          </span>
        </Link>

        <nav
          className="hidden lg:flex items-center gap-6 text-[13.5px] font-medium text-slate-700"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = link.href === activeHref;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`py-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 border-b-2 ${
                  isActive
                    ? 'text-[#0052CC] font-semibold border-[#0052CC]'
                    : 'text-slate-700 hover:text-[#0052CC] border-transparent'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          {showBrochureButton && (
            <a
              href="/assets/AIR-Pharmaceuticals-Brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-[13px] font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-full transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              Brochure PDF
            </a>
          )}
          {onPartnerInquiry ? (
            <button
              type="button"
              onClick={onPartnerInquiry}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-[13px] font-semibold text-white bg-[#0052CC] hover:bg-[#0041A3] rounded-full shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <span>Become a Distributor</span>
            </button>
          ) : (
            <Link
              href="/#contact"
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-[13px] font-semibold text-white bg-[#0052CC] hover:bg-[#0041A3] rounded-full shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <span>Become a Distributor</span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-lg">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const isActive = link.href === activeHref;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2.5 text-sm font-medium rounded-lg ${
                    isActive
                      ? 'text-[#0052CC] bg-sky-50 font-semibold'
                      : 'text-slate-700 hover:text-[#064E7B] hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="pt-2 border-t border-slate-100">
            {onPartnerInquiry ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onPartnerInquiry();
                }}
                className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#0052CC] hover:bg-[#0041A3] rounded-full transition-colors min-h-[44px]"
              >
                Become a Distributor
              </button>
            ) : (
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="block text-center w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#0052CC] hover:bg-[#0041A3] rounded-full transition-colors min-h-[44px]"
              >
                Become a Distributor
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
