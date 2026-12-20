'use client';

import { ArrowRight, ArrowUpRight, Check, FileText, HeartPulse, LayoutGrid, Microscope, Pill, Search, ShieldCheck, Table, Wind } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useRef, useState } from 'react';
import { PRODUCTS, type PharmaProduct, type TherapeuticFilter } from '../data/pharmaData';
import { PackIllustration } from './PackIllustration';

interface ProductPortfolioProps {
  onSelectProduct: (product: PharmaProduct) => void;
}

const FILTER_OPTIONS: { id: TherapeuticFilter; label: string }[] = [
  { id: 'all', label: 'All Formulations' },
  { id: 'respiratory', label: 'Respiratory & Inhalation' },
  { id: 'allergy-anti-infective', label: 'Allergy & Anti-Infective' },
  { id: 'nutritional-allied', label: 'Nutritional & Allied Care' },
];

const CATEGORY_CARDS: {
  label: string;
  filter: TherapeuticFilter;
  query?: string;
  icon: typeof Wind;
  bgClass: string;
  iconClass: string;
}[] = [
  {
    label: 'Respiratory Care',
    filter: 'respiratory',
    icon: Wind,
    bgClass: 'bg-[#EFF6FF] border-blue-100 hover:border-blue-300',
    iconClass: 'text-[#0052CC]',
  },
  {
    label: 'Anti-Infective Care',
    filter: 'allergy-anti-infective',
    query: 'Cefpodoxime',
    icon: Microscope,
    bgClass: 'bg-[#F5F3FF] border-violet-100 hover:border-violet-300',
    iconClass: 'text-violet-700',
  },
  {
    label: 'Allergy & Airway',
    filter: 'allergy-anti-infective',
    query: 'Montelukast',
    icon: ShieldCheck,
    bgClass: 'bg-[#FFF1F2] border-rose-100 hover:border-rose-300',
    iconClass: 'text-rose-600',
  },
  {
    label: 'Gastro Care',
    filter: 'nutritional-allied',
    query: 'Rabeprazole',
    icon: Pill,
    bgClass: 'bg-[#ECFDF5] border-emerald-100 hover:border-emerald-300',
    iconClass: 'text-emerald-700',
  },
  {
    label: 'Immunity & Nutrition',
    filter: 'nutritional-allied',
    query: 'Lycopene',
    icon: HeartPulse,
    bgClass: 'bg-[#FFFBEB] border-amber-100 hover:border-amber-300',
    iconClass: 'text-amber-600',
  },
];

const IMAGE_STAGE_BG: Record<string, string> = {
  'air-cet-m': 'bg-gradient-to-b from-emerald-50/80 via-teal-50/40 to-white',
  'airpod-200': 'bg-gradient-to-b from-indigo-50/80 via-slate-50/40 to-white',
  'airform-b-200': 'bg-gradient-to-b from-sky-50/85 via-cyan-50/40 to-white',
  'airform-b-400': 'bg-gradient-to-b from-rose-50/80 via-pink-50/40 to-white',
  'airmv-capsules': 'bg-gradient-to-b from-emerald-50/80 via-lime-50/40 to-white',
  'rair-d': 'bg-gradient-to-b from-amber-50/80 via-orange-50/40 to-white',
};

export function ProductPortfolio({ onSelectProduct }: ProductPortfolioProps) {
  const [filter, setFilter] = useState<TherapeuticFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const resultsRef = useRef<HTMLDivElement>(null);

  const scrollToResults = () => {
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesFilter = filter === 'all' || product.filterGroup === filter;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.composition.toLowerCase().includes(query) ||
        product.therapeuticCategory.toLowerCase().includes(query);
      return matchesFilter && matchesQuery;
    });
  }, [filter, searchQuery]);

  return (
    <section id="portfolio" className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0052CC] mb-1.5">
              Our Product Range
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] mb-2">
              Explore Our Product Portfolio
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              A focused range of respiratory and allied formulations across key therapeutic areas,
              with pack sizes, dosage forms, and verified manufacturer details.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setSearchQuery('');
                scrollToResults();
              }}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0052CC] hover:text-[#0041A3] transition-colors cursor-pointer"
            >
              <span>View All Products</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="/assets/AIR-Pharmaceuticals-Brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#0B2545] bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              <FileText className="w-4 h-4 text-sky-700" />
              <span>Catalogue PDF</span>
            </a>
          </div>
        </div>

        {/* 5 Pastel Therapeutic Category Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-4 mb-6 sm:mb-9">
          {CATEGORY_CARDS.map((card) => {
            const Icon = card.icon;
            const isSelected =
              filter === card.filter &&
              (card.query ? searchQuery.toLowerCase() === card.query.toLowerCase() : !searchQuery);
            return (
              <button
                key={card.label}
                type="button"
                onClick={() => {
                  setFilter(card.filter);
                  setSearchQuery(card.query ?? '');
                  scrollToResults();
                }}
                className={`rounded-xl sm:rounded-2xl border px-3 py-2.5 sm:p-5 flex flex-row sm:flex-col items-center justify-start sm:justify-center text-left sm:text-center gap-2 sm:gap-2.5 transition-all cursor-pointer ${card.bgClass} ${
                  isSelected ? 'ring-2 ring-[#0052CC] shadow-sm' : 'shadow-2xs'
                }`}
              >
                <Icon className={`w-4 h-4 sm:w-7 sm:h-7 stroke-[1.75] shrink-0 ${card.iconClass}`} />
                <span className="font-display text-xs sm:text-sm font-bold text-[#0F172A] leading-tight">
                  {card.label}
                </span>
              </button>
            );
          })}
        </div>

        <div
          ref={resultsRef}
          className="scroll-mt-20 flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 pb-4 mb-5 sm:pb-6 sm:mb-8 border-b border-slate-200"
        >
          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start max-w-full"
            role="group"
            aria-label="Filter formulations by therapeutic category"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setFilter(option.id)}
                  className={`relative px-2.5 py-1.5 sm:px-3 sm:py-2 text-[11px] sm:text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[32px] sm:min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    active ? 'text-[#0B2545] font-semibold' : 'text-slate-600 hover:text-[#0B2545]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="portfolioFilterPill"
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 bg-white rounded-md shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search brand or molecule..."
                aria-label="Search products by brand or composition"
                className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 min-h-[38px] sm:min-h-[40px]"
              />
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start" role="group" aria-label="View mode">
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[32px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                  viewMode === 'cards'
                    ? 'bg-white text-[#0B2545] shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-[#0B2545]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[32px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                  viewMode === 'table'
                    ? 'bg-white text-[#0B2545] shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-[#0B2545]'
                }`}
              >
                <Table className="w-3.5 h-3.5" />
                <span>At a Glance</span>
              </button>
            </div>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center bg-slate-50 border border-slate-200 rounded-xl">
            <p className="font-display text-base font-semibold text-[#0B2545] mb-1">
              No matching formulations found
            </p>
            <p className="text-sm text-slate-600 mb-4">
              Try clearing your search query or switching back to all therapeutic categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-xs font-medium text-white bg-[#0B2545] hover:bg-sky-700 rounded-md transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : viewMode === 'cards' ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4 lg:gap-6">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group bg-white border border-slate-200 hover:border-slate-300 hover:shadow-lg hover:-translate-y-0.5 rounded-xl flex flex-col justify-between transition-all duration-200 overflow-hidden"
              >
                <div className="flex flex-col">
                  {/* 1. Product image (fixed-height container) */}
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className={`w-full h-24 md:h-[156px] ${
                      IMAGE_STAGE_BG[product.id] ?? 'bg-slate-50/70'
                    } border-b border-slate-100 p-2 md:p-3 overflow-hidden flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-600`}
                    aria-label={`View ${product.name} product specifications and brochure sheet`}
                  >
                    {!failedImages[product.id] ? (
                      <img
                        src={product.productPhoto}
                        alt={`${product.name} product packaging`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                        }
                        className="w-full h-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <PackIllustration productId={product.id} className="w-full h-full" />
                    )}
                  </button>

                  {/* Card Body */}
                  <div className="p-2.5 md:p-4 flex flex-col">
                    {/* 2. Formulation and pack size in one compact row */}
                    <div className="flex items-center gap-1 md:gap-1.5 text-[10px] md:text-[11px] text-slate-500 mb-1 md:mb-1.5 min-w-0">
                      <span className="font-mono font-semibold tabular-nums text-slate-700 shrink-0">
                        {product.index}
                      </span>
                      <span aria-hidden="true" className="text-slate-300 shrink-0">·</span>
                      <span className="truncate">{product.dosageForm}</span>
                      <span aria-hidden="true" className="hidden md:inline text-slate-300 shrink-0">·</span>
                      <span className="hidden md:inline tabular-nums shrink-0">{product.packSize}</span>
                    </div>

                    {/* 3. Product name & 4. Composition */}
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left w-full block cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                    >
                      <h3 className="font-display text-[13px] md:text-base font-bold tracking-tight text-[#0B2545] group-hover:text-sky-700 transition-colors leading-snug mb-0.5 md:mb-1 truncate md:whitespace-normal">
                        {product.name}
                      </h3>

                      <p className="text-[11px] md:text-xs font-medium text-slate-800 leading-snug line-clamp-2 min-h-[1.85rem] md:min-h-[2rem] mb-0 md:mb-1.5">
                        {product.composition}
                      </p>
                    </button>

                    {/* 5. Therapeutic category & Manufacturer (desktop/tablet) */}
                    <p className="hidden md:block text-[11.5px] text-slate-600 leading-snug line-clamp-1 mb-1">
                      <span className="font-semibold text-slate-700">Category:</span>{' '}
                      {product.therapeuticCategory}
                    </p>
                    <p className="hidden md:block text-[11px] text-slate-500 leading-snug line-clamp-1 mb-2.5">
                      <span className="font-semibold text-slate-700">Mfg Partner:</span>{' '}
                      {product.manufacturerName}
                    </p>

                    {/* 6. Maximum two short benefits (desktop/tablet) */}
                    <ul className="hidden md:block space-y-1 pt-2.5 border-t border-slate-100">
                      {product.clinicalHighlights.slice(0, 2).map((point) => (
                        <li key={point} className="flex items-start gap-1.5 text-[11.5px] text-slate-600 leading-snug">
                          <Check className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                          <span className="line-clamp-2">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* 7. Footer with Rx label and View Visual Aid */}
                <div className="px-2.5 py-2 md:px-4 md:py-2.5 bg-slate-50/60 border-t border-slate-100 flex items-center justify-between gap-2 md:gap-3">
                  <span className="text-[10.5px] md:text-[11.5px] font-medium text-slate-500 truncate">
                    <span className="md:hidden">{product.rxRequired ? 'Rx' : 'Allied'}</span>
                    <span className="hidden md:inline">
                      {product.rxRequired ? 'Rx Formulation' : 'Nutritional Support'}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="inline-flex items-center gap-0.5 md:gap-1 text-[11px] md:text-xs font-semibold text-[#0B2545] hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded"
                  >
                    <span className="md:hidden">Specs</span>
                    <span className="hidden md:inline">Specs &amp; Quote</span>
                    <ArrowUpRight className="w-3 h-3 md:w-3.5 md:h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <>
            <div className="md:hidden divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden bg-white shadow-xs">
              {filteredProducts.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="w-full text-left px-3.5 py-3 flex items-center justify-between gap-3 hover:bg-sky-50/50 active:bg-sky-50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-600"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className={`font-mono text-[11px] font-semibold tabular-nums ${product.accentTextClass}`}>
                        {product.index}
                      </span>
                      <span className="font-display text-sm font-bold text-[#0B2545] truncate">
                        {product.name}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 line-clamp-1">
                      {product.composition}
                    </p>
                    <p className="font-mono text-[10px] text-slate-500 mt-0.5 tabular-nums">
                      {product.strengthSummary} · {product.packSize}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-sky-700 whitespace-nowrap shrink-0">
                    <span>Open</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              ))}
            </div>

            <div className="hidden md:block border border-slate-200 rounded-xl overflow-hidden bg-white shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                      <th className="py-3.5 px-4 w-14">No.</th>
                      <th className="py-3.5 px-4">Brand Name</th>
                      <th className="py-3.5 px-4">Composition</th>
                      <th className="py-3.5 px-4">Strength / Pack</th>
                      <th className="py-3.5 px-4">Manufacturer</th>
                      <th className="py-3.5 px-4 text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {filteredProducts.map((product) => (
                      <tr
                        key={product.id}
                        className="hover:bg-sky-50/40 transition-colors"
                      >
                        <td className={`py-4 px-4 font-mono text-xs font-semibold tabular-nums align-top ${product.accentTextClass}`}>
                          {product.index}
                        </td>
                        <td className="py-4 px-4 font-display font-bold text-[#0B2545] whitespace-nowrap align-top">
                          {product.name}
                        </td>
                        <td className="py-4 px-4 text-slate-700 max-w-md align-top">
                          {product.composition}
                        </td>
                        <td className="py-4 px-4 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap align-top">
                          <div className="font-medium text-slate-800">{product.strengthSummary}</div>
                          <div className="text-slate-500 mt-0.5">{product.packagingType}</div>
                        </td>
                        <td className="py-4 px-4 text-slate-600 align-top">
                          <div className="font-medium text-[#0B2545]">{product.manufacturerName}</div>
                          <div className="text-xs text-slate-500 mt-0.5">{product.therapeuticCategory}</div>
                        </td>
                        <td className="py-4 px-4 text-right align-top whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="text-xs font-semibold text-sky-700 hover:text-[#0B2545] underline underline-offset-4 py-1 px-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                          >
                            Specs &amp; Quote
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
