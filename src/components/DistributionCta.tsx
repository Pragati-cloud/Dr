'use client';

import { ArrowRight, CheckCircle2, Layers, Search } from 'lucide-react';
import { PRODUCTS, type PharmaProduct } from '../data/pharmaData';

interface DistributionCtaProps {
  onPartnerInquiry: () => void;
  onSelectProduct: (product: PharmaProduct) => void;
}

const BENEFITS = [
  'Attractive product portfolio',
  'Competitive commercial terms',
  'Territory-wise distribution support',
  'Dedicated partner assistance',
];

export function DistributionCta({ onPartnerInquiry, onSelectProduct }: DistributionCtaProps) {
  const previewProducts = [PRODUCTS[3], PRODUCTS[0], PRODUCTS[1], PRODUCTS[5]];

  return (
    <section
      id="distribution"
      className="bg-gradient-to-b from-[#F4F8FF] to-white py-12 sm:py-16 border-t border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Distribution Opportunities Split Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Tablet Portal Mockup (desktop only) */}
          <div className="hidden lg:block lg:col-span-6">
            <div className="relative bg-white rounded-2xl border border-slate-200/90 shadow-[0_18px_45px_rgba(15,23,42,0.08)] p-4 sm:p-6">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="font-display text-sm font-bold text-[#0052CC]">
                  AIR <span className="text-slate-600 font-medium text-xs">Pharmaceuticals</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-50 border border-blue-100 text-xs font-bold text-[#0F172A]">
                  <Layers className="w-4 h-4 text-[#0052CC]" />
                  <span>6 Core Brands</span>
                </div>
              </div>

              <div className="text-xs font-semibold text-slate-800 mb-2">Product Portfolio</div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50/70 text-xs text-slate-400 mb-3">
                <Search className="w-3.5 h-3.5" />
                <span>Search product by brand or composition...</span>
              </div>

              <div className="divide-y divide-slate-100">
                {previewProducts.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="w-full py-2.5 flex items-center justify-between gap-3 text-left hover:bg-sky-50/50 rounded-lg px-2 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={product.productPhoto}
                        alt={product.name}
                        className="w-11 h-9 object-contain rounded border border-slate-100 bg-white shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="font-display text-xs sm:text-sm font-bold text-[#0F172A] truncate">
                          {product.name}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {product.composition}
                        </div>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-blue-50 text-[#0052CC] text-[10.5px] font-semibold whitespace-nowrap shrink-0">
                      {product.packSize}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Distribution Opportunities */}
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              Distribution Opportunities
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg">
              Partner with AIR Pharmaceuticals to expand your pharmaceutical business in your
              region.
            </p>

            <ul className="space-y-3">
              {BENEFITS.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-[#0052CC] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-1">
              <button
                type="button"
                onClick={onPartnerInquiry}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0052CC] hover:bg-[#0041A3] rounded-full shadow-[0_8px_20px_rgba(0,82,204,0.22)] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width Royal Blue CTA Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-[#0047B3] via-[#0052CC] to-[#0277BD] text-white px-6 py-7 sm:px-10 sm:py-8 shadow-[0_14px_36px_rgba(0,82,204,0.24)] flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight mb-1">
              Let&apos;s Grow Together
            </h3>
            <p className="text-xs sm:text-sm text-blue-100">
              Become an authorized distributor and be a part of our growing pharmaceutical network.
            </p>
          </div>
          <button
            type="button"
            onClick={onPartnerInquiry}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0F172A] bg-white hover:bg-blue-50 rounded-full shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Apply for Distribution</span>
            <ArrowRight className="w-4 h-4 text-[#0052CC]" />
          </button>
        </div>
      </div>
    </section>
  );
}
