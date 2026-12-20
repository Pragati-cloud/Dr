'use client';

import { CheckCircle2, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PRODUCTS } from '../data/pharmaData';

export function ComplianceMatrix() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.composition.toLowerCase().includes(q) ||
        p.manufacturerName.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section aria-labelledby="product-traceability-heading" className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0052CC] mb-1">
            Product Traceability
          </p>
          <h2
            id="product-traceability-heading"
            className="font-display text-xl sm:text-2xl font-bold text-[#0F172A]"
          >
            Portfolio Marketing &amp; Manufacturing Matrix
          </h2>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by brand or composition..."
            aria-label="Search traceability matrix by brand or composition"
            className="w-full pl-9 pr-3.5 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0052CC] focus:ring-2 focus:ring-blue-600/15"
          />
        </div>
      </div>

      <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/90 border-b border-slate-200 text-xs font-semibold text-slate-700">
                <th className="py-3.5 px-4">Brand</th>
                <th className="py-3.5 px-4">Composition</th>
                <th className="py-3.5 px-4">Dosage Form &amp; Pack</th>
                <th className="py-3.5 px-4">Marketing Company</th>
                <th className="py-3.5 px-4">Manufacturing Partner</th>
                <th className="py-3.5 px-4">Quality Standard</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs sm:text-[13px]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 px-4 text-center text-slate-500">
                    No matching products found for &ldquo;{query}&rdquo;.
                  </td>
                </tr>
              ) : (
                filtered.map((product) => (
                  <tr key={product.id} className="hover:bg-blue-50/35 transition-colors">
                    <td className="py-3.5 px-4 font-display font-bold text-[#0F172A] whitespace-nowrap">
                      {product.name}
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 max-w-xs leading-snug">
                      {product.composition}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                      <div className="font-medium text-slate-800">{product.dosageForm}</div>
                      <div className="font-mono text-[11px] text-slate-500 mt-0.5">
                        {product.packSize}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#0F172A] whitespace-nowrap">
                      {product.marketingCompany}
                    </td>
                    <td className="py-3.5 px-4 text-slate-700">
                      <div className="font-semibold text-[#0F172A]">
                        {product.manufacturerName}
                      </div>
                      <div className="text-[11px] text-slate-500">{product.manufacturerAddress}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-800 whitespace-nowrap">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>GMP / WHO-GMP / ISO 9001:2015</span>
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
