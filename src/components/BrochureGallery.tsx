'use client';

import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Layers,
  Maximize2,
  X,
} from 'lucide-react';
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
    <section
      id="catalogue"
      className="relative overflow-hidden py-12 sm:py-16 lg:py-20 border-t border-slate-200/70"
      style={{
        background: 'linear-gradient(180deg, #F3F8FF 0%, #EDF4FE 35%, #F8FAFC 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Top Banner: Header + Fanned Catalogue Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/80 shadow-2xs">
              <FileText className="w-3.5 h-3.5 text-[#0052CC]" />
              <span className="text-xs font-semibold text-slate-700">
                Official Product Literature
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] leading-tight">
              AIR Pharmaceuticals{' '}
              <span className="text-[#0052CC]">Visual Catalogue</span>
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl">
              Browse all {BROCHURE_SHEETS.length} pages of our official product brochure or
              download the PDF for clinical detailing and distribution discussions.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="/assets/AIR-Pharmaceuticals-Brochure.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0052CC] hover:bg-[#0041A3] rounded-full shadow-[0_8px_20px_rgba(0,82,204,0.22)] transition-all whitespace-nowrap shrink-0 min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <Download className="w-4 h-4" />
                <span>Download Official Brochure (PDF)</span>
              </a>

              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-slate-200 rounded-full shadow-2xs transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
              >
                <BookOpen className="w-4 h-4 text-[#0052CC]" />
                <span>View All Products</span>
              </a>
            </div>
          </div>

          {/* Right Fanned Brochure Spread Preview */}
          <div className="lg:col-span-6 hidden sm:flex items-center justify-center lg:justify-end">
            <div className="relative flex items-center justify-center py-2">
              <div className="w-40 sm:w-44 -rotate-6 -mr-6 z-10 rounded-xl bg-white p-1.5 border border-slate-200 shadow-[0_18px_38px_rgba(15,23,42,0.12)]">
                <img
                  src={BROCHURE_SHEETS[0].image}
                  alt="Complete Product Range Overview"
                  className="w-full h-auto rounded-lg object-contain"
                />
              </div>
              <div className="w-40 sm:w-44 rotate-3 z-20 rounded-xl bg-white p-1.5 border border-slate-200 shadow-[0_22px_45px_rgba(15,23,42,0.14)]">
                <img
                  src={BROCHURE_SHEETS[1].image}
                  alt="Portfolio at a Glance"
                  className="w-full h-auto rounded-lg object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 2-Column Catalogue Browser */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* Mobile Horizontal Tab Selector */}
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
                  className={`px-3 py-2 rounded-xl border text-left whitespace-nowrap shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-[#0052CC] border-[#0052CC] text-white shadow-xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300'
                  }`}
                >
                  <div
                    className={`font-mono text-[10px] tabular-nums ${
                      isSelected ? 'text-blue-100' : 'text-[#0052CC]'
                    }`}
                  >
                    Page 0{sheet.page}
                  </div>
                  <div className="text-xs font-semibold">{sheet.title}</div>
                </button>
              );
            })}
          </div>

          {/* Desktop Sidebar with Mini Thumbnails */}
          <div className="hidden lg:flex lg:flex-col lg:col-span-4 bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
            <div className="px-4 py-3.5 border-b border-slate-200 flex items-center gap-2.5 bg-slate-50/70">
              <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0052CC]">
                <Layers className="w-4 h-4" />
              </div>
              <span className="font-display text-sm font-bold text-[#0F172A]">
                Brochure Pages ({BROCHURE_SHEETS.length})
              </span>
            </div>

            <div className="divide-y divide-slate-100 flex-1 flex flex-col">
              {BROCHURE_SHEETS.map((sheet, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={sheet.page}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className={`flex-1 w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-3 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 ${
                      isSelected
                        ? 'bg-[#EFF6FF] text-[#0F172A]'
                        : 'bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={sheet.image}
                        alt=""
                        loading="lazy"
                        className="w-10 h-12 object-cover rounded border border-slate-200 bg-white shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="font-mono text-[10.5px] font-semibold text-[#0052CC] tabular-nums">
                          Page 0{sheet.page}
                        </div>
                        <div
                          className={`text-xs sm:text-[13px] leading-snug truncate ${
                            isSelected ? 'font-bold text-[#0F172A]' : 'font-medium'
                          }`}
                        >
                          {sheet.title}
                        </div>
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? 'text-[#0052CC]' : 'text-slate-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Main Viewer + Bottom Thumbnail Strip */}
          <div className="lg:col-span-8 flex flex-col bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-slate-200">
              <div className="min-w-0">
                <h3 className="font-display text-sm sm:text-base font-bold text-[#0F172A] truncate">
                  {selectedSheet.title}
                </h3>
                <div className="font-mono text-[11px] text-slate-500 tabular-nums">
                  Brochure Page {selectedSheet.page} of {BROCHURE_SHEETS.length}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50/70 p-0.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="w-7 h-7 inline-flex items-center justify-center rounded-md text-slate-600 hover:bg-white hover:text-[#0052CC] transition-colors cursor-pointer"
                    aria-label="Previous brochure page"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="px-2 font-mono text-xs font-semibold text-slate-700 tabular-nums">
                    {selectedIndex + 1} / {BROCHURE_SHEETS.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-7 h-7 inline-flex items-center justify-center rounded-md text-slate-600 hover:bg-white hover:text-[#0052CC] transition-colors cursor-pointer"
                    aria-label="Next brochure page"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 h-8 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#0F172A] hover:border-blue-300 hover:text-[#0052CC] transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#0052CC]" />
                  <span>Zoom</span>
                </button>
              </div>
            </div>

            {/* Stage with Prev/Next Floating Arrows */}
            <div className="relative flex-1 flex items-center justify-center bg-[#F4F8FF] border border-slate-200/80 rounded-xl p-3 sm:p-5 min-h-[340px] sm:min-h-[430px]">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous sheet"
                className="hidden sm:inline-flex absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/95 border border-slate-200 shadow-sm items-center justify-center text-slate-700 hover:text-[#0052CC] hover:border-blue-300 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <motion.div
                key={selectedSheet.page}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-[360px] mx-auto bg-white border border-slate-200 rounded-xl p-2 shadow-sm"
              >
                {!failedPages[selectedSheet.page] ? (
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="cursor-zoom-in w-full block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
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
                      className="w-full h-auto max-h-[420px] object-contain rounded-lg"
                    />
                  </button>
                ) : (
                  <div className="py-12 text-center space-y-2">
                    <p className="font-display font-semibold text-[#0F172A]">
                      {selectedSheet.title}
                    </p>
                    <a
                      href="/assets/AIR-Pharmaceuticals-Brochure.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-xs font-medium text-[#0052CC] underline"
                    >
                      Open PDF Directly
                    </a>
                  </div>
                )}
              </motion.div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next sheet"
                className="hidden sm:inline-flex absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/95 border border-slate-200 shadow-sm items-center justify-center text-slate-700 hover:text-[#0052CC] hover:border-blue-300 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Bottom 9-Thumbnail Strip */}
            <div className="mt-4 pt-3 border-t border-slate-200 grid grid-cols-5 sm:grid-cols-9 gap-2">
              {BROCHURE_SHEETS.map((sheet, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={sheet.page}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className="flex flex-col items-center gap-1 group cursor-pointer focus-visible:outline-none"
                  >
                    <div
                      className={`w-full aspect-[3/4] rounded-lg overflow-hidden border bg-white p-0.5 transition-all ${
                        isSelected
                          ? 'border-[#0052CC] ring-2 ring-[#0052CC]/25 shadow-xs'
                          : 'border-slate-200 group-hover:border-blue-300 opacity-80 group-hover:opacity-100'
                      }`}
                    >
                      <img
                        src={sheet.image}
                        alt={`Page ${sheet.page}`}
                        loading="lazy"
                        className="w-full h-full object-cover rounded"
                      />
                    </div>
                    <span
                      className={`font-mono text-[10px] tabular-nums ${
                        isSelected ? 'font-bold text-[#0052CC]' : 'text-slate-500'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Zoom Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={selectedSheet.title}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl p-4 sm:p-6 shadow-2xl max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-slate-200">
              <div>
                <h3 className="font-display text-base font-bold text-[#0F172A]">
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

            <div className="flex-1 overflow-auto flex items-center justify-center bg-slate-50 rounded-xl p-3">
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
