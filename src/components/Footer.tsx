export function Footer() {
  return (
    <footer className="bg-[#071A33] text-slate-300 pt-10 pb-8 sm:pt-14 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 pb-7 sm:pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-3">
            <div className="inline-block bg-white rounded-xl px-3.5 py-2 shadow-sm border border-white/15">
              <div className="aspect-[1.95/1] w-36 sm:w-40 overflow-hidden">
                <img
                  src="/assets/aistudio/image_2a97cf98.webp"
                  alt="AIR PHARMACEUTICALS | Breathing Life into Healing"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[50%_51%]"
                />
              </div>
            </div>
            <p className="text-sm font-medium text-sky-200 tracking-[0.01em]">
              Breathing Life. Building Health.
            </p>
            <p className="text-xs text-slate-400 tracking-[0.01em]">
              Quality &nbsp;|&nbsp; Integrity &nbsp;|&nbsp; Innovation &nbsp;|&nbsp; Trust
            </p>
          </div>

          <div className="md:col-span-4 space-y-2 text-sm">
            <h3 className="font-display text-xs font-semibold text-white mb-2">
              Marketing Office
            </h3>
            <p className="text-slate-300 leading-relaxed tracking-[0.01em]">
              E-1407, Express Green, Sector-1, Vaishali,
              <br />
              Ghaziabad, Uttar Pradesh – 201010, India.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <h3 className="font-display text-xs font-semibold text-white mb-2">Navigation</h3>
            <ul className="space-y-1.5">
              <li>
                <a href="#about" className="hover:text-sky-300 transition-colors">
                  About Us &amp; Mission
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-sky-300 transition-colors">
                  Product Portfolio
                </a>
              </li>
              <li>
                <a href="#segments" className="hover:text-sky-300 transition-colors">
                  Therapeutic Segments
                </a>
              </li>
              <li>
                <a href="#partners" className="hover:text-sky-300 transition-colors">
                  Manufacturing &amp; Distribution
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-sky-300 transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 space-y-4">
          <div className="bg-white/[0.04] border border-white/10 rounded-lg p-4 text-xs text-slate-300 leading-relaxed tracking-[0.01em]">
            <span className="font-semibold text-white">Website Disclaimer:</span> All
            pharmaceutical products are subject to applicable regulatory approvals and prescription
            requirements. Product information is intended for healthcare professionals and must be
            read alongside approved prescribing information. Product availability and indications are
            subject to applicable approvals.
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-400">
            <p>&copy; {new Date().getFullYear()} AIR PHARMACEUTICALS. All Rights Reserved.</p>
            <p>Respiring a Healthier Tomorrow</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
