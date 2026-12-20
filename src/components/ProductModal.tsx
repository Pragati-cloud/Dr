'use client';

import { Check, FileText, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import type { PharmaProduct } from '../data/pharmaData';

interface ProductModalProps {
  product: PharmaProduct | null;
  onClose: () => void;
  onEnquireProduct: (productName: string) => void;
}

export function ProductModal({ product, onClose, onEnquireProduct }: ProductModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-slate-950/60 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white border border-slate-200 rounded-xl max-w-5xl w-full max-h-[94dvh] overflow-y-auto md:overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white border-b border-slate-200 px-4 py-2.5 sm:px-6 sm:py-3 flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-slate-500">
                  <span className="font-mono text-sky-700 tabular-nums">{product.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.dosageForm}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {product.rxRequired ? 'Prescription Formulation (Rx)' : 'Nutritional Supplement'}
                  </span>
                </div>
                <h2
                  id="product-modal-title"
                  className="font-display text-base sm:text-lg font-bold text-[#0B2545] mt-0.5 truncate"
                >
                  {product.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                aria-label="Close product specification dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3.5 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-stretch">
              <div className="md:col-span-5 bg-slate-50 border border-slate-200 rounded-lg p-2.5 sm:p-3 flex flex-col items-center justify-between">
                {!imgFailed ? (
                  <div className="w-full flex-1 flex items-center justify-center">
                    <img
                      src={product.brochureImage}
                      alt={`${product.name} brochure visual aid`}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="w-full h-auto max-h-[190px] sm:max-h-[260px] md:max-h-[390px] object-contain rounded"
                    />
                  </div>
                ) : (
                  <div className="py-8 px-4 text-center space-y-2">
                    <div className="aspect-[1.95/1] w-28 mx-auto overflow-hidden">
                      <img
                        src="/assets/aistudio/image_2a97cf98.webp"
                        alt="AIR PHARMACEUTICALS"
                        decoding="async"
                        className="w-full h-full object-cover object-[50%_51%] mix-blend-multiply"
                      />
                    </div>
                    <p className="font-display font-semibold text-[#0B2545]">{product.name}</p>
                    <p className="text-xs text-slate-600">{product.composition}</p>
                  </div>
                )}
                <p className="text-[11px] text-slate-500 mt-2 text-center shrink-0">
                  Official Product Visual Aid · Brochure Page {product.brochurePage}
                </p>
              </div>

              <div className="md:col-span-7 flex flex-col justify-between gap-3">
                <div className="space-y-3">
                  <div>
                    <h3 className="text-[11px] sm:text-xs font-medium text-sky-700 mb-0.5">
                      Active Composition
                    </h3>
                    <p className="text-sm sm:text-[15px] font-semibold text-[#0B2545] leading-snug">
                      {product.composition}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 py-2.5 border-y border-slate-200 text-xs sm:text-sm">
                    <div>
                      <div className="text-[11px] text-slate-500 mb-0.5">Therapeutic Category</div>
                      <div className="font-medium text-slate-800 leading-snug">
                        {product.therapeuticCategory}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-500 mb-0.5">Standard Presentation</div>
                      <div className="font-mono text-xs sm:text-sm font-medium text-slate-800 tabular-nums">
                        {product.packSize}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[11px] sm:text-xs font-medium text-sky-700 mb-1">
                      Therapeutic Profile
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-600 leading-snug">
                      {product.indicationSummary}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[11px] sm:text-xs font-medium text-sky-700 mb-1.5">
                      Key Clinical Highlights
                    </h3>
                    <ul className="space-y-1 sm:space-y-1.5">
                      {product.clinicalHighlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700 leading-snug"
                        >
                          <Check className="w-3.5 h-3.5 text-sky-700 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-sky-50/60 border border-sky-200/80 rounded-lg p-3 space-y-2">
                    <h3 className="text-[11px] font-semibold uppercase tracking-wider text-sky-800">
                      Marketing &amp; Manufacturing Traceability
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-slate-500 block text-[11px]">Marketing Company</span>
                        <span className="font-semibold text-[#0B2545]">{product.marketingCompany}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[11px]">Packaging</span>
                        <span className="font-medium text-slate-800">{product.packagingType}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[11px]">Manufacturing Partner</span>
                        <span className="font-semibold text-[#0B2545]">{product.manufacturerName}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[11px]">Quality Standard</span>
                        <span className="font-medium text-emerald-800">{product.qualityStandard}</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-500 pt-1 border-t border-sky-200/60">
                      Mfg. Address: {product.manufacturerAddress}
                    </p>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-[11px] text-slate-600 leading-snug">
                    Distributor &amp; Regulatory Notice: Batch manufacturing licences and approved
                    prescribing details should be verified against the supplied carton packaging.
                  </div>
                </div>

                <div className="pt-2.5 border-t border-slate-200 flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onEnquireProduct(product.name)}
                    className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#0B2545] hover:bg-sky-700 rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                  >
                    Request Distributor Quote
                  </button>

                  <a
                    href="/assets/AIR-Pharmaceuticals-Brochure.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                  >
                    <FileText className="w-4 h-4 text-sky-700" />
                    <span>Full Brochure PDF</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
