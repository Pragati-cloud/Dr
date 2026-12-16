'use client';

import { ChevronLeft, ChevronRight, ExternalLink, FileText, Maximize2, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { BROCHURE_SHEETS } from '../data/pharmaData';

export function BrochureGallery() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [failedPages, setFailedPages] = useState<Record<number, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const selectedSheet = BROCHURE_SHEETS[selectedIndex];

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev === 0 ? BROCHURE_SHEETS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === BROCHURE_SHEETS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="bg-white py-10 sm:py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5 sm:mb-7">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-sky-700 mb-1">Official Product Literature</p>
            <h2 className="font-display text-lg sm:text-2xl font-bold tracking-tight text-[#0B2545] mb-1">
              AIR Pharmaceuticals Visual Catalogue
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Browse all 9 pages of our official product brochure or open the PDF for clinical
              detailing and distribution discussions.
            </p>
          </div>

          <a
            href="/assets/AIR-Pharmaceuticals-Brochure.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-medium text-white bg-gradient-to-r from-[#0B2545] to-sky-700 hover:from-sky-700 hover:to-sky-600 rounded-lg shadow-xs transition-all whitespace-nowrap shrink-0 self-start md:self-auto min-h-[38px] sm:min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            <FileText className="w-4 h-4" />
            <span>Download Official Brochure (PDF)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
          {/* Compact mobile horizontal page selector */}
          <div
            className="lg:hidden flex overflow-x-auto gap-2 pb-1"
            role="tablist"
            aria-label="Brochure pages"
          >
            {BROCHURE_SHEETS.map((sheet, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={sheet.page}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedIndex(idx)}
                  className={`px-3 py-2 rounded-lg border text-left whitespace-nowrap shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-[#0B2545] border-[#0B2545] text-white shadow-2xs'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-sky-300'
                  }`}
                >
                  <div className={`font-mono text-[10px] tabular-nums ${isSelected ? 'text-sky-300' : 'text-sky-700'}`}>
                    Page 0{sheet.page}
                  </div>
                  <div className="text-xs font-medium">{sheet.title}</div>
                </button>
              );
            })}
          </div>

          {/* Desktop vertical brochure index */}
          <div className="hidden lg:flex lg:flex-col lg:col-span-5 divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
            {BROCHURE_SHEETS.map((sheet, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={sheet.page}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`flex-1 w-full text-left px-4 py-3 flex items-center justify-between gap-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-600 ${
                    isSelected
                      ? 'bg-sky-50 text-[#0B2545]'
                      : 'bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="font-mono text-xs text-sky-700 font-medium tabular-nums">
                      Page 0{sheet.page}
                    </div>
                    <div className={`text-sm sm:text-[15px] leading-snug truncate ${isSelected ? 'font-semibold' : 'font-medium'}`}>
                      {sheet.title}
                    </div>
                  </div>
                  <span
                    className={`text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 ${
                      isSelected ? 'text-sky-700' : 'text-slate-400'
                    }`}
                  >
                    {isSelected ? 'Viewing' : 'Open'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 flex flex-col bg-[#F4F8FC] border border-slate-200 rounded-xl p-3 sm:p-4 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-2.5 mb-3 border-b border-slate-200">
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-bold text-[#0B2545] truncate">
                  {selectedSheet.title}
                </div>
                <div className="font-mono text-[11px] sm:text-xs text-slate-500 tabular-nums">
                  Brochure Page {selectedSheet.page} of {BROCHURE_SHEETS.length}
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="w-8 h-8 sm:w-9 sm:h-9 inline-flex items-center justify-center rounded-md bg-white border border-slate-200 text-slate-700 hover:border-sky-300 hover:text-[#0B2545] transition-colors"
                  aria-label="Previous brochure page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="w-8 h-8 sm:w-9 sm:h-9 inline-flex items-center justify-center rounded-md bg-white border border-slate-200 text-slate-700 hover:border-sky-300 hover:text-[#0B2545] transition-colors"
                  aria-label="Next brochure page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 h-8 sm:h-9 rounded-md bg-white border border-slate-200 text-xs font-medium text-[#0B2545] hover:border-sky-300 transition-colors"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-sky-700" />
                  <span>Zoom</span>
                </button>
              </div>
            </div>

            <div className="flex-1 flex items-center justify-center">
              <div className="w-full max-w-[320px] mx-auto bg-white border border-slate-200 rounded-lg p-2 shadow-sm overflow-hidden">
              <motion.div
                key={selectedSheet.page}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center justify-center w-full"
              >
                {!failedPages[selectedSheet.page] ? (
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="cursor-zoom-in w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded"
                  >
                    <img
                      src={selectedSheet.image}
                      alt={selectedSheet.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedPages((prev) => ({ ...prev, [selectedSheet.page]: true }))
                      }
                      className="w-full h-auto object-contain rounded"
                    />
                  </button>
                ) : (
                  <div className="py-12 text-center space-y-2">
                    <div className="aspect-[1.95/1] w-32 mx-auto overflow-hidden">
                      <img
                        src="/assets/aistudio/image_2a97cf98.webp"
                        alt="AIR PHARMACEUTICALS"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-[50%_51%] mix-blend-multiply"
                      />
                    </div>
                    <p className="font-display font-semibold text-[#0B2545]">
                      {selectedSheet.title}
                    </p>
                    <a
                      href="/assets/AIR-Pharmaceuticals-Brochure.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-xs font-medium text-sky-700 underline"
                    >
                      Open PDF Directly
                    </a>
                  </div>
                )}
              </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={selectedSheet.title}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-xl p-4 sm:p-6 shadow-2xl max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-slate-200">
              <div>
                <h3 className="font-display text-base font-bold text-[#0B2545]">
                  {selectedSheet.title}
                </h3>
                <p className="font-mono text-xs text-slate-500 tabular-nums">
                  Official Brochure Page {selectedSheet.page}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="w-10 h-10 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100"
                aria-label="Close zoomed brochure preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto flex items-center justify-center bg-slate-50 rounded-lg p-3">
              <img
                src={selectedSheet.image}
                alt={selectedSheet.title}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain rounded"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
