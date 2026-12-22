'use client';

import { FileCheck2, Maximize2, X } from 'lucide-react';
import { useState } from 'react';
import { MANUFACTURING_PARTNERS, type ManufacturerAuthSheet } from '../data/pharmaData';

export function ManufacturerAuthGallery() {
  const allSheets: ManufacturerAuthSheet[] = MANUFACTURING_PARTNERS.flatMap(
    (p) => p.authSheets ?? []
  );
  const [selectedPartner, setSelectedPartner] = useState<string>('all');
  const [zoomedSheet, setZoomedSheet] = useState<ManufacturerAuthSheet | null>(null);

  const visibleSheets =
    selectedPartner === 'all'
      ? allSheets
      : allSheets.filter((s) =>
          selectedPartner === 'symbiosis'
            ? s.partner === 'Symbiosis Group'
            : s.partner === 'Legency Remedies Pvt. Ltd.'
        );

  return (
    <section aria-labelledby="manufacturer-auth-heading" className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0052CC] mb-1">
            Official Manufacturer Documentation
          </p>
          <h2
            id="manufacturer-auth-heading"
            className="font-display text-xl sm:text-2xl font-bold text-[#0F172A]"
          >
            Manufacturer Authentication &amp; Credential Sheets
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Official brochure sheets, plant contact details, certifications, and unit profiles
            provided by our manufacturing partners for distributor verification.
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl self-start"
          role="group"
          aria-label="Filter manufacturer documents"
        >
          {[
            { id: 'all', label: `All Sheets (${allSheets.length})` },
            { id: 'symbiosis', label: 'Symbiosis Group' },
            { id: 'legency', label: 'Legency Remedies' },
          ].map((tab) => {
            const active = selectedPartner === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedPartner(tab.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#0052CC] text-white shadow-2xs'
                    : 'text-slate-600 hover:text-[#0F172A] hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleSheets.map((sheet) => (
          <div
            key={sheet.id}
            className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col"
          >
            <button
              type="button"
              onClick={() => setZoomedSheet(sheet)}
              className="relative aspect-[16/11] w-full bg-slate-50 border-b border-slate-200/80 p-2.5 overflow-hidden group cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600"
              aria-label={`Zoom ${sheet.title}`}
            >
              <img
                src={sheet.image}
                alt={sheet.title}
                loading="lazy"
                className="w-full h-full object-contain rounded-lg group-hover:scale-[1.02] transition-transform duration-300"
              />
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 border border-slate-200 shadow-xs text-[11px] font-semibold text-[#0F172A]">
                <Maximize2 className="w-3 h-3 text-[#0052CC]" />
                <span>Zoom</span>
              </span>
            </button>

            <div className="p-4 flex-1 flex flex-col justify-between gap-2">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0052CC] mb-1">
                  <FileCheck2 className="w-3.5 h-3.5" />
                  <span>{sheet.partner}</span>
                </div>
                <h3 className="font-display text-sm font-bold text-[#0F172A] leading-snug">
                  {sheet.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1 leading-snug">{sheet.subtitle}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {zoomedSheet && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={zoomedSheet.title}
          onClick={() => setZoomedSheet(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-white rounded-2xl p-4 sm:p-6 shadow-2xl max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-slate-200">
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[#0052CC]">{zoomedSheet.partner}</div>
                <h3 className="font-display text-base font-bold text-[#0F172A] truncate">
                  {zoomedSheet.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setZoomedSheet(null)}
                className="w-10 h-10 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 shrink-0"
                aria-label="Close zoomed document"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto flex items-center justify-center bg-slate-50 rounded-xl p-3">
              <img
                src={zoomedSheet.image}
                alt={zoomedSheet.title}
                className="max-h-[76vh] w-auto object-contain rounded"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
