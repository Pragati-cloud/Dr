'use client';

import { ArrowUpRight, Check, Eye, FileText, LayoutGrid, Search, Table } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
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

export function ProductPortfolio({ onSelectProduct }: ProductPortfolioProps) {
  const [filter, setFilter] = useState<TherapeuticFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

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
    <section id="portfolio" className="bg-white py-12 sm:py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-sky-700 mb-1.5 sm:mb-2">Our Product Portfolio</p>
            <h2 className="font-display text-xl sm:text-3xl font-bold tracking-tight text-[#0B2545] mb-2 sm:mb-3">
              Specialised Respiratory &amp; Allied Pharmaceutical Formulations
            </h2>
            <p className="text-xs sm:text-base text-slate-600 leading-relaxed">
              Detailed compositions, approved indications, dosage information, and product
              specifications are provided in the official product catalogue. Click any formulation
              to inspect its official brochure sheet and clinical profile.
            </p>
          </div>

          <a
            href="/assets/aistudio/Brocuhre_353b3f9d.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-medium text-[#0B2545] bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto min-h-[38px] sm:min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            <FileText className="w-4 h-4 text-sky-700" />
            <span>Open Complete Catalogue PDF</span>
          </a>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 pb-4 mb-5 sm:pb-6 sm:mb-8 border-b border-slate-200">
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
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
            {filteredProducts.map((product, idx) => (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 1, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.28, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                className="group bg-white border border-slate-200 hover:border-sky-300 hover:shadow-xl hover:shadow-sky-950/[0.07] rounded-xl sm:rounded-2xl flex flex-col justify-between transition-shadow duration-200 overflow-hidden"
              >
                <div>
                  <div className={`h-1 sm:h-1.5 w-full ${product.accentBarClass}`} />

                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="border-b border-slate-200/70 aspect-[3/2] w-full overflow-hidden relative bg-slate-100 block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-600"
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
                        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full p-3 sm:p-4 flex items-center justify-center bg-sky-50/40">
                        <PackIllustration productId={product.id} className="w-full h-full" />
                      </div>
                    )}

                    <span className="hidden sm:inline-flex absolute bottom-2 right-2 items-center gap-1 px-2 py-0.5 rounded-md bg-white/95 group-hover:bg-white border border-slate-200 text-[10px] font-medium text-[#0B2545] shadow-xs transition-colors">
                      <Eye className="w-3 h-3 text-sky-700" />
                      <span>Brochure Sheet</span>
                    </span>
                  </button>

                  <div className="p-2.5 sm:p-4">
                    <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-slate-500 mb-1 sm:mb-1.5 min-w-0">
                      <span className={`font-mono font-semibold tabular-nums shrink-0 ${product.accentTextClass}`}>
                        {product.index}
                      </span>
                      <span aria-hidden="true" className="shrink-0">·</span>
                      <span className="truncate">{product.dosageForm}</span>
                      <span aria-hidden="true" className="hidden sm:inline">·</span>
                      <span className="hidden sm:inline tabular-nums shrink-0">{product.packSize}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left w-full block cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                    >
                      <h3 className="font-display text-[13px] sm:text-base font-bold text-[#0B2545] group-hover:text-sky-700 transition-colors leading-snug mb-1">
                        {product.name}
                      </h3>

                      <p className="sm:hidden text-[11px] text-slate-600 leading-snug line-clamp-2">
                        {product.composition}
                      </p>

                      <p className="hidden sm:block text-xs font-medium text-slate-800 leading-snug mb-2">
                        {product.composition}
                      </p>
                    </button>

                    <p className="hidden sm:block text-[11px] text-slate-600 leading-snug mb-2.5">
                      <span className="font-semibold text-slate-700">Therapeutic Category:</span>{' '}
                      {product.therapeuticCategory}
                    </p>

                    <ul className="hidden sm:block space-y-1 pt-2 border-t border-slate-100">
                      {product.clinicalHighlights.slice(0, 2).map((point) => (
                        <li key={point} className="flex items-start gap-1.5 text-[11px] text-slate-600 leading-snug">
                          <Check className={`w-3 h-3 shrink-0 mt-0.5 ${product.accentTextClass}`} />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {product.sourceNote && (
                      <p className="hidden sm:block text-[10px] text-slate-500 leading-snug mt-2 pt-1.5 border-t border-slate-100">
                        {product.sourceNote}
                      </p>
                    )}
                  </div>
                </div>

                <div className="px-2.5 py-2 sm:px-4 sm:py-2.5 bg-slate-50/90 border-t border-slate-200/80 flex items-center justify-between gap-2 sm:gap-3">
                  <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 truncate">
                    <span className="sm:hidden">{product.rxRequired ? 'Rx' : 'Allied'}</span>
                    <span className="hidden sm:inline">
                      {product.rxRequired ? 'Rx Formulation' : 'Nutritional Support'}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="inline-flex items-center gap-0.5 sm:gap-1 text-[11px] font-semibold text-sky-700 hover:text-[#0B2545] transition-colors whitespace-nowrap shrink-0 py-0.5 sm:py-1 px-1 sm:px-1.5 rounded cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                  >
                    <span className="sm:hidden">Details</span>
                    <span className="hidden sm:inline">View Visual Aid</span>
                    <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.article>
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
                      <th className="py-3.5 px-4">Therapeutic Category</th>
                      <th className="py-3.5 px-4 text-right">Visual Aid</th>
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
                          <div className="text-slate-500 mt-0.5">{product.packSize}</div>
                        </td>
                        <td className="py-4 px-4 text-slate-600 align-top">
                          {product.therapeuticCategory}
                        </td>
                        <td className="py-4 px-4 text-right align-top whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="text-xs font-semibold text-sky-700 hover:text-[#0B2545] underline underline-offset-4 py-1 px-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                          >
                            Inspect Sheet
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
