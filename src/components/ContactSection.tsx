'use client';

import {
  AlertCircle,
  Building2,
  CheckCircle2,
  FileText,
  Globe,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { PARTNERSHIP_CATEGORIES, PRODUCTS } from '../data/pharmaData';
import { LocationMap } from './LocationMap';

const ENQUIRY_EMAIL = 'airpharmaceuticals26@gmail.com';
const SPLITFORMS_ACCESS_KEY = '59faed1e95924000acb2a8829a553b2e';

const MARKETING_OFFICE_QUERIES = [
  'Express Green, Sector 1, Vaishali, Ghaziabad, Uttar Pradesh 201010, India',
  'Sector 1, Vaishali, Ghaziabad, Uttar Pradesh 201010, India',
  'Vaishali, Ghaziabad, Uttar Pradesh 201010, India',
];

interface ContactSectionProps {
  preselectedRole: string;
  preselectedProduct: string;
}

interface FormState {
  fullName: string;
  organization: string;
  role: string;
  gstin: string;
  drugLicence: string;
  email: string;
  phone: string;
  cityState: string;
  productInterest: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  organization?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function ContactSection({ preselectedRole, preselectedProduct }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    organization: '',
    role: PARTNERSHIP_CATEGORIES[0],
    gstin: '',
    drugLicence: '',
    email: '',
    phone: '',
    cityState: '',
    productInterest: 'General Portfolio Enquiry',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (submitted) {
      confirmationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [submitted]);

  useEffect(() => {
    if (preselectedRole) {
      setForm((prev) => ({ ...prev, role: preselectedRole }));
      setSubmitted(false);
    }
  }, [preselectedRole]);

  useEffect(() => {
    if (preselectedProduct) {
      setForm((prev) => ({ ...prev, productInterest: preselectedProduct }));
      setSubmitted(false);
    }
  }, [preselectedProduct]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.organization.trim() || form.organization.trim().length < 2) {
      nextErrors.organization = 'Please enter your firm or business name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid business or clinical email address.';
    }
    const digitsOnly = form.phone.replace(/[\s\-+()]/g, '');
    if (!/^\d{10,14}$/.test(digitsOnly)) {
      nextErrors.phone = 'Please enter a valid 10-to-14 digit contact number.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please provide brief details regarding your enquiry or territory.';
    }
    return nextErrors;
  };

  const getIstTimestamp = () => {
    return (
      new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }).format(new Date()) + ' IST'
    );
  };

  const buildMailtoHref = () => {
    const timestampIst = getIstTimestamp();
    const subject = `AIR Pharmaceuticals Enquiry - ${form.organization || form.fullName}`;
    const body = [
      `Submitted At: ${timestampIst}`,
      `Full Name: ${form.fullName}`,
      `Firm / Business Name: ${form.organization}`,
      `Association Category: ${form.role}`,
      `Firm GSTIN: ${form.gstin || 'Not provided'}`,
      `Drug Licence No. (20B/21B): ${form.drugLicence || 'Not provided'}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `City & State: ${form.cityState || 'Not provided'}`,
      `Product Interest: ${form.productInterest}`,
      '',
      'Enquiry Details:',
      form.message,
    ].join('\n');
    return `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const validationErrors = validate();
    setErrors(validationErrors);
    setSubmitError(null);
    if (Object.keys(validationErrors).length !== 0) return;

    setSubmitting(true);

    try {
      const timestampIst = getIstTimestamp();
      const formData = new FormData();
      formData.append('access_key', SPLITFORMS_ACCESS_KEY);
      formData.append(
        'subject',
        `AIR Pharmaceuticals Enquiry: ${form.role} (${form.organization}) [${timestampIst}]`
      );
      formData.append('submitted_at_ist', timestampIst);
      formData.append('name', form.fullName);
      formData.append('firm', form.organization);
      formData.append('category', form.role);
      formData.append('gstin', form.gstin || 'Not provided');
      formData.append('drug_licence', form.drugLicence || 'Not provided');
      formData.append('email', form.email);
      formData.append('phone', form.phone);
      formData.append('city_state', form.cityState || 'Not provided');
      formData.append('product', form.productInterest);
      formData.append('message', form.message);

      const response = await fetch('https://splitforms.com/api/submit', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        error?: string;
        message?: string;
      } | null;

      if (!response.ok || data?.success === false) {
        throw new Error(data?.message || data?.error || 'Submission failed');
      }
      setSubmitted(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Something went wrong.';
      setSubmitError(
        `${msg} You can also email us directly at ${ENQUIRY_EMAIL} using the link below.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmitError(null);
    setErrors({});
    setForm({
      fullName: '',
      organization: '',
      role: PARTNERSHIP_CATEGORIES[0],
      gstin: '',
      drugLicence: '',
      email: '',
      phone: '',
      cityState: '',
      productInterest: 'General Portfolio Enquiry',
      message: '',
    });
  };

  return (
    <section id="contact" className="bg-[#F4F8FC] py-10 sm:py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div>
              <p className="text-xs font-semibold text-sky-700 mb-1">Contact Us</p>
              <h2 className="font-display text-lg sm:text-2xl font-bold tracking-tight text-[#0B2545] mb-1">
                AIR PHARMACEUTICALS
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-sky-700 mb-2">
                Respiring a Healthier Tomorrow
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                For product enquiries, distribution opportunities, hospital institutional supplies,
                and business collaborations across India, please connect with our marketing office.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
              {/* Interactive Corporate Headquarters Map Visual */}
              <div className="bg-gradient-to-r from-[#0B2545] via-[#10325E] to-sky-800 px-4 py-3 sm:px-5 sm:py-3.5 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-medium text-sky-300">Corporate Headquarters</div>
                  <div className="font-display text-xs sm:text-sm font-bold text-white">
                    Vaishali · Ghaziabad (NCR), India
                  </div>
                </div>
                <div className="font-mono text-[11px] text-sky-200/90 tabular-nums shrink-0">
                  PIN 201010
                </div>
              </div>

              <div className="p-2.5 sm:p-3 bg-slate-50 border-b border-slate-200">
                <LocationMap
                  title="AIR PHARMACEUTICALS | Marketing Office"
                  subtitle="E-1407, Express Green, Sector-1, Vaishali, Ghaziabad, Uttar Pradesh – 201010, India"
                  badgeText="Vaishali · Sector 1"
                  searchQueries={MARKETING_OFFICE_QUERIES}
                  heightClassName="h-32 sm:h-36"
                  defaultZoom={15}
                />
              </div>

              <div className="divide-y divide-slate-200">
                <div className="p-3 sm:p-3.5 flex items-start gap-3">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-700 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-[11px] sm:text-xs font-semibold text-slate-500 mb-0.5 sm:mb-1">Marketing Office</h3>
                    <address className="not-italic text-xs sm:text-sm text-[#0B2545] leading-relaxed font-medium">
                      E-1407, Express Green,
                      <br />
                      Sector-1, Vaishali,
                      <br />
                      Ghaziabad, Uttar Pradesh – 201010, India.
                    </address>
                  </div>
                </div>

                <div className="p-3 sm:p-3.5 flex items-start gap-3">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-700 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-[11px] sm:text-xs font-semibold text-slate-500 mb-0.5 sm:mb-1">
                      Official Company Email
                    </h3>
                    <a
                      href={`mailto:${ENQUIRY_EMAIL}`}
                      className="text-xs sm:text-sm font-semibold text-[#0052CC] hover:underline break-all"
                    >
                      {ENQUIRY_EMAIL}
                    </a>
                    <p className="text-xs text-slate-600 mt-0.5">
                      For distributor enquiries, bulk quotations, and catalogue requests.
                    </p>
                  </div>
                </div>

                <div className="p-3 sm:p-3.5 flex items-start gap-3">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-700 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-[11px] sm:text-xs font-semibold text-slate-500 mb-0.5 sm:mb-1">
                      Business Contact Line
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700">
                      Direct telephone coordination provided upon submission of distribution or
                      clinical enquiry details.
                    </p>
                  </div>
                </div>

                <div className="p-3 sm:p-3.5 flex items-start gap-3">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-700 shrink-0">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-[11px] sm:text-xs font-semibold text-slate-500 mb-0.5 sm:mb-1">Corporate Portal</h3>
                    <p className="text-xs sm:text-sm text-slate-700">
                      AIR PHARMACEUTICALS · Vaishali, Ghaziabad, India
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs h-full flex flex-col">
              <div className="h-1.5 w-full bg-gradient-to-r from-[#0B2545] via-sky-600 to-cyan-500" />
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                {submitted ? (
                  <div
                    ref={confirmationRef}
                    className="py-12 text-center max-w-md mx-auto space-y-4 scroll-mt-24"
                  >
                    <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto text-emerald-700">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0B2545]">
                      Enquiry Sent Successfully
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Thank you,{' '}
                      <span className="font-semibold text-[#0B2545]">{form.fullName}</span>. Your{' '}
                      <span className="font-medium text-slate-800">{form.role.toLowerCase()}</span>{' '}
                      enquiry regarding{' '}
                      <span className="font-medium text-slate-800">{form.productInterest}</span> has
                      been submitted to our Vaishali marketing office.
                    </p>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-left text-xs text-slate-600 space-y-1.5">
                      <div>
                        <span className="font-semibold text-slate-800">Contact Email:</span>{' '}
                        {form.email}
                      </div>
                      <div>
                        <span className="font-semibold text-slate-800">Contact Number:</span>{' '}
                        {form.phone}
                      </div>
                      {form.cityState && (
                        <div>
                          <span className="font-semibold text-slate-800">Region:</span>{' '}
                          {form.cityState}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 text-sm font-medium text-white bg-[#0B2545] hover:bg-sky-700 rounded-md transition-colors min-h-[40px]"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form
                    action="https://splitforms.com/api/submit"
                    method="POST"
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-3.5"
                  >
                    <input type="hidden" name="access_key" value={SPLITFORMS_ACCESS_KEY} />
                    <input
                      type="checkbox"
                      name="botcheck"
                      style={{ display: 'none' }}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                    <div className="pb-3 border-b border-slate-200">
                      <h3 className="font-display text-lg font-bold text-[#0B2545]">
                        Distributor Onboarding &amp; Bulk Quotation Enquiry
                      </h3>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Submit your firm details, GSTIN, drug licence number, and target territory
                        for distributor onboarding or bulk pricing quotations.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          placeholder="Dr. / Mr. / Ms. Name"
                          className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600/20 ${
                            errors.fullName
                              ? 'border-rose-600 focus:border-rose-600'
                              : 'border-slate-200 focus:border-sky-600'
                          }`}
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="organization"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Firm / Business Name *
                        </label>
                        <input
                          id="organization"
                          type="text"
                          value={form.organization}
                          onChange={(e) => setForm({ ...form, organization: e.target.value })}
                          placeholder="Distributor / Stockist / Hospital name"
                          className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600/20 ${
                            errors.organization
                              ? 'border-rose-600 focus:border-rose-600'
                              : 'border-slate-200 focus:border-sky-600'
                          }`}
                        />
                        {errors.organization && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.organization}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="gstin"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Firm GSTIN
                        </label>
                        <input
                          id="gstin"
                          type="text"
                          value={form.gstin}
                          onChange={(e) => setForm({ ...form, gstin: e.target.value.toUpperCase() })}
                          placeholder="e.g. 23XXXXX0000X1Z5"
                          className="w-full px-3.5 py-2.5 text-sm font-mono rounded-md border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="drugLicence"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Drug Licence No. (20B / 21B)
                        </label>
                        <input
                          id="drugLicence"
                          type="text"
                          value={form.drugLicence}
                          onChange={(e) => setForm({ ...form, drugLicence: e.target.value })}
                          placeholder="Wholesale / Retail DL Number"
                          className="w-full px-3.5 py-2.5 text-sm font-mono rounded-md border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="role"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Association Category
                        </label>
                        <select
                          id="role"
                          value={form.role}
                          onChange={(e) => setForm({ ...form, role: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
                        >
                          {PARTNERSHIP_CATEGORIES.map((category) => (
                            <option key={category} value={category}>
                              {category}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="productInterest"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Formulation / Portfolio Interest
                        </label>
                        <select
                          id="productInterest"
                          value={form.productInterest}
                          onChange={(e) => setForm({ ...form, productInterest: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
                        >
                          <option value="General Portfolio Enquiry">
                            General Portfolio Enquiry
                          </option>
                          {PRODUCTS.map((p) => (
                            <option key={p.id} value={p.name}>
                              {p.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="name@company.com"
                          className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600/20 ${
                            errors.email
                              ? 'border-rose-600 focus:border-rose-600'
                              : 'border-slate-200 focus:border-sky-600'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Contact Number *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 98XXXXXXXX"
                          className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600/20 ${
                            errors.phone
                              ? 'border-rose-600 focus:border-rose-600'
                              : 'border-slate-200 focus:border-sky-600'
                          }`}
                        />
                        {errors.phone && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="cityState"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          City &amp; State
                        </label>
                        <input
                          id="cityState"
                          type="text"
                          value={form.cityState}
                          onChange={(e) => setForm({ ...form, cityState: e.target.value })}
                          placeholder="e.g. Ghaziabad, UP"
                          className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Enquiry Details *
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Specify distribution territory, institutional requirement, or product specification request..."
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600/20 ${
                          errors.message
                            ? 'border-rose-600 focus:border-rose-600'
                            : 'border-slate-200 focus:border-sky-600'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    {submitError && (
                      <div className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800 flex flex-wrap items-center justify-between gap-2">
                        <span>{submitError}</span>
                        <a
                          href={`mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(
                            `AIR Pharmaceuticals Enquiry - ${form.organization || form.fullName}`
                          )}&body=${encodeURIComponent(
                            `Name: ${form.fullName}\nFirm: ${form.organization}\nCategory: ${form.role}\nGSTIN: ${form.gstin}\nDrug Licence: ${form.drugLicence}\nPhone: ${form.phone}\nCity/State: ${form.cityState}\nProduct: ${form.productInterest}\n\n${form.message}`
                          )}`}
                          className="font-semibold underline text-rose-900"
                        >
                          Open Email App
                        </a>
                      </div>
                    )}

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <p className="text-xs text-slate-500">
                        Enquiries are sent to{' '}
                        <span className="font-medium text-slate-700">{ENQUIRY_EMAIL}</span>.
                      </p>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="px-6 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-[#0B2545] to-sky-700 hover:from-sky-700 hover:to-sky-600 disabled:opacity-60 rounded-md shadow-xs transition-all whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                      >
                        {submitting ? 'Sending...' : 'Submit Business Enquiry'}
                      </button>
                    </div>
                  </form>
                )}
              </div>

              <div className="bg-gradient-to-br from-[#F4F8FC] to-sky-50/50 border-t border-slate-200 p-4 sm:px-6 sm:py-5 space-y-3 sm:space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm sm:text-[15px] font-semibold text-[#0B2545]">
                    Business Desk &amp; Documentation Support
                  </h4>
                  <span className="text-xs sm:text-sm font-medium text-sky-700">
                    Quality · Trust · Innovation · Better Healthcare
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  <div className="bg-white border border-slate-200 rounded-lg p-3.5 sm:p-4 space-y-1.5">
                    <div className="flex items-center gap-2 text-sky-700">
                      <FileText className="w-4 h-4 shrink-0" />
                      <span className="text-sm font-semibold text-[#0B2545]">
                        Product Literature
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Official product catalogue, compositions, approved indications, and dosage details.
                    </p>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-lg p-3.5 sm:p-4 space-y-1.5">
                    <div className="flex items-center gap-2 text-sky-700">
                      <Building2 className="w-4 h-4 shrink-0" />
                      <span className="text-sm font-semibold text-[#0B2545]">
                        Distribution Network
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Stockist, wholesale, and regional territory partnerships across India.
                    </p>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-lg p-3.5 sm:p-4 space-y-1.5">
                    <div className="flex items-center gap-2 text-sky-700">
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                      <span className="text-sm font-semibold text-[#0B2545]">
                        Institutional Supply
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Dedicated coordination for physicians, hospitals, and healthcare institutions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
