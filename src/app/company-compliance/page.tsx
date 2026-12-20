import {
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Factory,
  FileBadge,
  FileText,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/Footer';
import {
  COMPANY_CREDENTIALS,
  MANUFACTURING_PARTNERS,
  PRODUCTS,
} from '@/data/pharmaData';

export const metadata: Metadata = {
  title: 'Company Profile & Regulatory Compliance | AIR PHARMACEUTICALS',
  description:
    'Verify AIR Pharmaceuticals GSTIN (23ACPFA0306A1Z8), wholesale drug licences (20B/7533/47/2026 & 21B/7534/47/2026), and verified manufacturing partners Symbiosis Pharmaceuticals Pvt. Ltd. and Legency Remedies Pvt. Ltd.',
};

export default function CompanyCompliancePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FC] text-slate-900">
      {/* Compact Compliance Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0B2545] hover:text-sky-700 transition-colors shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portal</span>
            </Link>
            <span className="hidden sm:inline text-slate-300" aria-hidden="true">|</span>
            <span className="hidden sm:inline text-xs font-semibold text-sky-700 truncate">
              Company Profile &amp; Regulatory Credentials
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="/assets/AIR-Pharmaceuticals-Brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0B2545] bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-full transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-sky-700" />
              <span>Brochure PDF</span>
            </a>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#064E7B] hover:bg-[#053E63] rounded-full shadow-xs transition-colors"
            >
              <span>Become a Distributor</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          {/* Page Header */}
          <div className="bg-gradient-to-br from-[#0B2545] via-[#0E325C] to-[#064E7B] text-white rounded-2xl p-6 sm:p-10 shadow-md">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-sky-200 mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>B2B Verification &amp; Traceability</span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight mb-3">
              Company Profile &amp; Regulatory Credentials
            </h1>
            <p className="text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
              Transparent business registration, wholesale drug licensing, and manufacturing
              partner traceability for authorized distributors, stockists, wholesalers, and
              hospital procurement teams.
            </p>
          </div>

          {/* AIR Pharmaceuticals Registration & Wholesale Drug Licences */}
          <section aria-labelledby="air-credentials-heading" className="space-y-4">
            <div>
              <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider mb-1">
                Marketing &amp; Distribution Entity
              </p>
              <h2
                id="air-credentials-heading"
                className="font-display text-xl sm:text-2xl font-bold text-[#0B2545]"
              >
                {COMPANY_CREDENTIALS.legalName} — Business &amp; Wholesale Credentials
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs">
                <div className="flex items-center gap-2.5 text-sky-700 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center">
                    <FileBadge className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wide">
                    GST Registration
                  </span>
                </div>
                <div className="text-xs text-slate-500 mb-1">GST Identification Number (GSTIN)</div>
                <div className="font-mono text-lg font-bold text-[#0B2545] tracking-wide">
                  {COMPANY_CREDENTIALS.gstin}
                </div>
              </div>

              {COMPANY_CREDENTIALS.drugLicences.map((lic) => (
                <div
                  key={lic.number}
                  className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs"
                >
                  <div className="flex items-center gap-2.5 text-sky-700 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wide">
                      Wholesale Drug Licence
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mb-1">{lic.label}</div>
                  <div className="font-mono text-lg font-bold text-[#0B2545] tracking-wide">
                    {lic.number}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    Marketing Office
                  </div>
                  <div className="text-sm font-medium text-[#0B2545] mt-0.5">
                    {COMPANY_CREDENTIALS.marketingOffice}
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-600 sm:max-w-md bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
                <span className="font-semibold text-[#0B2545]">Regulatory Distinction:</span>{' '}
                {COMPANY_CREDENTIALS.regulatoryNote}
              </p>
            </div>
          </section>

          {/* Manufacturing Partners (Separate Legal Entities) */}
          <section aria-labelledby="manufacturing-partners-heading" className="space-y-5">
            <div>
              <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider mb-1">
                Separate Licensed Manufacturing Entities
              </p>
              <h2
                id="manufacturing-partners-heading"
                className="font-display text-xl sm:text-2xl font-bold text-[#0B2545]"
              >
                Verified Manufacturing Partnerships
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {MANUFACTURING_PARTNERS.map((partner) => (
                <div
                  key={partner.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs flex flex-col"
                >
                  <div className="h-1.5 w-full bg-gradient-to-r from-[#0B2545] to-sky-600" />
                  <div className="p-5 sm:p-6 space-y-4 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-block text-[11px] font-semibold text-sky-700 uppercase tracking-wider mb-1">
                          {partner.unitLabel}
                        </span>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B2545]">
                          {partner.name}
                        </h3>
                        {partner.shortName !== partner.name && (
                          <p className="text-xs font-medium text-slate-500 mt-0.5">
                            {partner.shortName}
                            {partner.established ? ` · Est. ${partner.established}` : ''}
                          </p>
                        )}
                      </div>
                      <div className="w-10 h-10 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-700 shrink-0">
                        <Factory className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3">
                      <Building2 className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
                      <span>{partner.address}</span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {partner.certifications.map((cert) => (
                        <span
                          key={cert}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-800"
                        >
                          <Award className="w-3 h-3" />
                          <span>{cert}</span>
                        </span>
                      ))}
                    </div>

                    <ul className="space-y-2 pt-1">
                      {partner.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {partner.groupUnits && (
                      <div className="pt-3 border-t border-slate-200">
                        <h4 className="text-xs font-semibold text-[#0B2545] uppercase tracking-wide mb-2.5">
                          Symbiosis Group Manufacturing Units (Group Overview)
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {partner.groupUnits.map((unit) => (
                            <div
                              key={unit.name}
                              className="bg-slate-50 border border-slate-200/80 rounded-lg px-3 py-2 text-xs"
                            >
                              <div className="font-semibold text-[#0B2545]">{unit.name}</div>
                              <div className="text-slate-500 mt-0.5">{unit.location}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Product-Wise Traceability Table */}
          <section aria-labelledby="product-traceability-heading" className="space-y-4">
            <div>
              <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider mb-1">
                Product Traceability
              </p>
              <h2
                id="product-traceability-heading"
                className="font-display text-xl sm:text-2xl font-bold text-[#0B2545]"
              >
                Portfolio Marketing &amp; Manufacturing Matrix
              </h2>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                      <th className="py-3.5 px-4">Brand</th>
                      <th className="py-3.5 px-4">Composition</th>
                      <th className="py-3.5 px-4">Dosage Form &amp; Pack</th>
                      <th className="py-3.5 px-4">Marketing Company</th>
                      <th className="py-3.5 px-4">Manufacturing Partner</th>
                      <th className="py-3.5 px-4">Quality Standard</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                    {PRODUCTS.map((product) => (
                      <tr key={product.id} className="hover:bg-sky-50/40 transition-colors">
                        <td className="py-3.5 px-4 font-display font-bold text-[#0B2545] whitespace-nowrap">
                          {product.name}
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 max-w-xs">
                          {product.composition}
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                          <div>{product.dosageForm}</div>
                          <div className="font-mono text-xs text-slate-500 mt-0.5">
                            {product.packSize}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 font-medium text-[#0B2545] whitespace-nowrap">
                          {product.marketingCompany}
                        </td>
                        <td className="py-3.5 px-4 text-slate-700">
                          <div className="font-medium text-[#0B2545]">
                            {product.manufacturerName}
                          </div>
                          <div className="text-xs text-slate-500">{product.manufacturerAddress}</div>
                        </td>
                        <td className="py-3.5 px-4 text-emerald-800 font-medium">
                          {product.qualityStandard}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Bottom Distributor CTA */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B2545]">
                Ready to Onboard as an Authorized Distributor or Stockist?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Submit your firm&apos;s GSTIN, drug licence details, and territory enquiry to
                receive commercial terms and product quotations.
              </p>
            </div>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#064E7B] hover:bg-[#053E63] rounded-full shadow-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>Apply for Distribution</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
