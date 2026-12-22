import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Factory,
  FileBadge,
  FileText,
  Handshake,
  Headphones,
  Home,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  User,
  Users,
} from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ComplianceMatrix } from '@/components/ComplianceMatrix';
import { Footer } from '@/components/Footer';
import { ManufacturerAuthGallery } from '@/components/ManufacturerAuthGallery';
import { Navbar } from '@/components/Navbar';
import {
  COMPANY_CREDENTIALS,
  MANUFACTURING_PARTNERS,
} from '@/data/pharmaData';

export const metadata: Metadata = {
  title: 'Company Profile & Regulatory Compliance | AIR PHARMACEUTICALS',
  description:
    'Verify AIR Pharmaceuticals GSTIN (23ACPFA0306A1Z8), wholesale drug licences (20B/7533/47/2026 & 21B/7534/47/2026), and verified manufacturing partners Symbiosis Pharmaceuticals Pvt. Ltd. and Legency Remedies Pvt. Ltd.',
};

export default function CompanyCompliancePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAFF] text-slate-900">
      <Navbar activeHref="/company-compliance" showBrochureButton />

      <main className="flex-1">
        {/* Light Icy-Blue Compliance Hero */}
        <section
          className="relative overflow-hidden border-b border-slate-200/70"
          style={{
            background: 'linear-gradient(135deg, #f8fbff 0%, #eaf2fb 50%, #f4f8fd 100%)',
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-8 sm:pt-6 sm:pb-10">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs text-slate-500 mb-5"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-1 hover:text-[#0052CC] transition-colors"
              >
                <Home className="w-3.5 h-3.5" />
                <span className="sr-only">Home</span>
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-slate-600">Compliance</span>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[#0F172A] truncate">
                Company Profile &amp; Regulatory Credentials
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div className="lg:col-span-6 space-y-3.5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/80 shadow-2xs">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0052CC]" />
                  <span className="text-xs font-semibold text-slate-700">
                    B2B Verification &amp; Traceability
                  </span>
                </div>

                <h1
                  className="font-display font-bold tracking-tight text-[#0F172A] leading-[1.08]"
                  style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)' }}
                >
                  Company Profile &amp;{' '}
                  <span className="text-[#0052CC]">Regulatory Credentials</span>
                </h1>

                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-xl">
                  Transparent business registration, wholesale drug licensing, and manufacturing
                  partner traceability for our authorized distributors, stockists, wholesalers,
                  and hospital procurement teams.
                </p>
              </div>

              <div className="lg:col-span-6 relative">
                <div className="relative rounded-2xl overflow-hidden shadow-[0_14px_36px_rgba(15,23,42,0.08)]">
                  <img
                    src="/assets/compliance-facility.webp"
                    alt="Modern Pharmaceutical Corporate and Manufacturing Facility"
                    style={{
                      maskImage:
                        'radial-gradient(ellipse 92% 90% at 55% 50%, black 65%, transparent 100%)',
                      WebkitMaskImage:
                        'radial-gradient(ellipse 92% 90% at 55% 50%, black 65%, transparent 100%)',
                    }}
                    className="w-full h-52 sm:h-64 object-cover"
                  />
                </div>
              </div>
            </div>

            {/* 4 Pastel Credential Cards */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
              <div className="rounded-2xl bg-[#EFF6FF] border border-blue-100 p-4 sm:p-5 flex items-start gap-3.5 shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-white border border-blue-100 flex items-center justify-center text-[#0052CC] shrink-0">
                  <FileBadge className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#0F172A]">GST Registration</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    GST Identification Number (GSTIN)
                  </div>
                  <div className="font-mono text-sm sm:text-[15px] font-bold text-[#0F172A] mt-1 tracking-wide">
                    {COMPANY_CREDENTIALS.gstin}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#F5F3FF] border border-violet-100 p-4 sm:p-5 flex items-start gap-3.5 shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-white border border-violet-100 flex items-center justify-center text-violet-700 shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#0F172A]">Wholesale Drug Licence</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">(Form 20B)</div>
                  <div className="font-mono text-sm sm:text-[15px] font-bold text-[#0F172A] mt-1 tracking-wide">
                    {COMPANY_CREDENTIALS.drugLicences[0].number}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#FFF1F2] border border-rose-100 p-4 sm:p-5 flex items-start gap-3.5 shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-white border border-rose-100 flex items-center justify-center text-rose-600 shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#0F172A]">Wholesale Drug Licence</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">(Form 21B)</div>
                  <div className="font-mono text-sm sm:text-[15px] font-bold text-[#0F172A] mt-1 tracking-wide">
                    {COMPANY_CREDENTIALS.drugLicences[1].number}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#ECFDF5] border border-emerald-100 p-4 sm:p-5 flex items-start gap-3.5 shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-white border border-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#0F172A]">Marketing Office</div>
                  <div className="text-[11.5px] text-slate-600 mt-1 leading-snug">
                    {COMPANY_CREDENTIALS.marketingOffice}
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-3.5 text-[11.5px] text-slate-500">
              <span className="font-semibold text-slate-700">Regulatory Distinction:</span>{' '}
              {COMPANY_CREDENTIALS.regulatoryNote}
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-10 sm:space-y-12">
          {/* Verified Manufacturing Partnerships */}
          <section aria-labelledby="manufacturing-partners-heading" className="space-y-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0052CC] mb-1">
                Licensed Manufacturing Entities
              </p>
              <h2
                id="manufacturing-partners-heading"
                className="font-display text-xl sm:text-2xl font-bold text-[#0F172A]"
              >
                Verified Manufacturing Partnerships
              </h2>
            </div>

            <div className="space-y-6">
              {MANUFACTURING_PARTNERS.map((partner) => (
                <div
                  key={partner.id}
                  className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-[0_12px_36px_rgba(15,23,42,0.06)] grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  {/* Left Column: Icy-Blue Identity, Certs, About the Facility & Dark-Navy Contact Box */}
                  <div className="lg:col-span-5 bg-gradient-to-br from-[#F2F7FF] via-[#F9FBFF] to-[#EBF3FE] p-5 sm:p-6 flex flex-col justify-between gap-4">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="inline-flex px-3 py-1 rounded-full bg-[#DCEBFF] border border-blue-200/70 text-[11px] font-semibold text-[#0052CC] mb-2.5">
                            {partner.unitLabel}
                          </span>
                          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] leading-tight">
                            {partner.name}
                          </h3>
                          {partner.shortName !== partner.name && (
                            <p className="text-xs font-medium text-slate-600 mt-1">
                              {partner.shortName}
                              {partner.established ? ` · Est. ${partner.established}` : ''}
                            </p>
                          )}
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-white border border-blue-100 shadow-2xs flex items-center justify-center text-[#0052CC] shrink-0">
                          <Factory className="w-5 h-5" />
                        </div>
                      </div>

                      <div className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700 leading-snug">
                        <MapPin className="w-4 h-4 text-[#0052CC] shrink-0 mt-0.5" />
                        <span>{partner.address}</span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {partner.certifications.map((cert) => (
                          <span
                            key={cert}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#ECFDF5] border border-emerald-200/90 text-[11.5px] font-semibold text-emerald-900 shadow-2xs"
                          >
                            <Award className="w-3.5 h-3.5 text-emerald-600" />
                            <span>{cert}</span>
                          </span>
                        ))}
                      </div>

                      {/* About the Facility Box */}
                      <div className="bg-gradient-to-br from-white via-[#F7FAFF] to-[#EAF3FF] border border-blue-100/90 rounded-2xl p-4 shadow-2xs space-y-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0052CC] shrink-0">
                            <Building2 className="w-4 h-4" />
                          </div>
                          <h4 className="font-display text-sm sm:text-[15px] font-bold text-[#0F172A]">
                            About the Facility
                          </h4>
                        </div>
                        <ul className="space-y-2">
                          {partner.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs sm:text-[12.5px] text-slate-700 leading-snug"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#0052CC] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Branch Offices (fills empty space above Partner Contact Details) */}
                      {partner.branchOffices && (
                        <div className="bg-white/90 border border-blue-100/90 rounded-2xl p-4 shadow-2xs space-y-2.5">
                          <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0052CC] shrink-0">
                              <MapPin className="w-4 h-4" />
                            </div>
                            <h4 className="font-display text-sm font-bold text-[#0F172A]">
                              Branch Offices
                            </h4>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {partner.branchOffices.map((branch) => (
                              <div
                                key={branch}
                                className="flex items-start gap-2 bg-slate-50/80 border border-slate-200/80 rounded-xl px-3 py-2 text-[11px] text-slate-700 leading-snug"
                              >
                                <MapPin className="w-3 h-3 text-[#0052CC] shrink-0 mt-0.5" />
                                <span>{branch}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Dark Navy Partner Contact Details Box */}
                    {(partner.contactPhones || partner.contactEmails) && (
                      <div className="rounded-2xl bg-gradient-to-br from-[#0B2E59] via-[#0E3A6E] to-[#0A2547] text-white p-4 sm:p-5 shadow-md space-y-3.5">
                        <div className="flex items-center gap-2.5">
                          <Headphones className="w-4 h-4 text-sky-300 shrink-0" />
                          <h4 className="font-display text-sm font-bold text-white">
                            Partner Contact Details
                          </h4>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-0 sm:divide-x sm:divide-white/15 text-[11px]">
                          {partner.contactPersons && (
                            <div className="sm:pr-3 space-y-1">
                              <div className="flex items-center gap-1.5 text-sky-200 font-semibold">
                                <User className="w-3.5 h-3.5 shrink-0" />
                                <span>Contact Persons</span>
                              </div>
                              <div className="text-white/95 leading-snug">
                                {partner.contactPersons}
                              </div>
                            </div>
                          )}
                          {partner.contactPhones && (
                            <div className="sm:px-3 space-y-1">
                              <div className="flex items-center gap-1.5 text-sky-200 font-semibold">
                                <Phone className="w-3.5 h-3.5 shrink-0" />
                                <span>Phone</span>
                              </div>
                              <div className="font-mono text-white/95 leading-snug">
                                {partner.contactPhones}
                              </div>
                            </div>
                          )}
                          {partner.contactEmails && (
                            <div className="sm:pl-3 space-y-1 min-w-0">
                              <div className="flex items-center gap-1.5 text-sky-200 font-semibold">
                                <Mail className="w-3.5 h-3.5 shrink-0" />
                                <span>Email</span>
                              </div>
                              <div className="text-white/95 leading-snug break-all">
                                {partner.contactEmails}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Group Units & Satisfied Patrons / Esteemed Clients */}
                  <div className="lg:col-span-7 bg-white p-5 sm:p-7 lg:border-l lg:border-slate-200/90 space-y-6">
                    {partner.groupUnits && (
                      <div>
                        <div className="flex items-center gap-2.5 mb-3">
                          <div className="w-7 h-7 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0052CC] shrink-0">
                            <Factory className="w-4 h-4" />
                          </div>
                          <h4 className="font-display text-sm sm:text-base font-bold text-[#0F172A]">
                            Symbiosis Group Manufacturing Units{' '}
                            <span className="font-normal text-slate-500 text-xs">(Group Overview)</span>
                          </h4>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {partner.groupUnits.map((unit, uIdx) => (
                            <div
                              key={unit.name}
                              className={`flex items-start gap-2.5 rounded-xl px-3.5 py-2.5 border text-xs ${
                                uIdx === 0
                                  ? 'bg-[#EAF3FF] border-blue-200 shadow-2xs'
                                  : 'bg-slate-50/70 border-slate-200/90'
                              }`}
                            >
                              <div className="w-7 h-7 rounded-lg bg-white border border-blue-100 flex items-center justify-center text-[#0052CC] shrink-0 mt-0.5">
                                <Factory className="w-3.5 h-3.5" />
                              </div>
                              <div className="min-w-0">
                                <div className="font-bold text-[#0F172A] leading-snug">
                                  {unit.name}
                                </div>
                                <div className="text-[11px] text-slate-500 mt-0.5">
                                  {unit.location}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {(partner.patronsImage || (partner.patronsList && partner.patronsList.length > 0)) && (
                      <div className={partner.groupUnits ? 'pt-5 border-t border-slate-200/80' : ''}>
                        <div className="flex items-center gap-2.5 mb-3">
                          <div className="w-7 h-7 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0052CC] shrink-0">
                            <Users className="w-4 h-4" />
                          </div>
                          <h4 className="font-display text-sm sm:text-base font-bold text-[#0F172A]">
                            {partner.patronsTitle ?? 'Satisfied Patrons & Clients'}
                          </h4>
                        </div>
                        {partner.patronsImage ? (
                          <div className="rounded-xl border border-slate-200/90 bg-white p-2 sm:p-3 shadow-2xs overflow-hidden">
                            <img
                              src={partner.patronsImage}
                              alt={partner.patronsTitle ?? `${partner.name} patrons and clients`}
                              loading="lazy"
                              className="w-full h-auto object-contain rounded-lg"
                            />
                          </div>
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            {partner.patronsList?.map((company) => (
                              <span
                                key={company}
                                className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#F4F8FF] border border-blue-100/90 text-[11.5px] font-semibold text-[#0F172A]"
                              >
                                {company}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Official Manufacturer Authentication & Credential Sheets */}
          <ManufacturerAuthGallery />

          {/* Searchable Portfolio Matrix */}
          <ComplianceMatrix />

          {/* Royal Blue Gradient Bottom CTA Banner */}
          <div className="rounded-2xl bg-gradient-to-r from-[#0047B3] via-[#0052CC] to-[#0277BD] text-white px-6 py-7 sm:px-10 sm:py-8 shadow-[0_14px_36px_rgba(0,82,204,0.22)] flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-start sm:items-center gap-4">
              <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-white/15 border border-white/20 items-center justify-center shrink-0">
                <Handshake className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-display text-lg sm:text-2xl font-bold tracking-tight">
                  Ready to Onboard as an Authorized Distributor or Stockist?
                </h3>
                <p className="text-xs sm:text-sm text-blue-100 mt-1">
                  Submit your firm&apos;s GSTIN, drug licence details, and territory enquiry to
                  receive commercial terms and product quotations.
                </p>
              </div>
            </div>

            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0F172A] bg-white hover:bg-blue-50 rounded-full shadow-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>Apply for Distribution</span>
              <ArrowRight className="w-4 h-4 text-[#0052CC]" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
