export type TherapeuticFilter =
  | 'all'
  | 'respiratory'
  | 'allergy-anti-infective'
  | 'nutritional-allied';

export interface PharmaProduct {
  id: string;
  index: string;
  name: string;
  brochureTitle: string;
  composition: string;
  strengthSummary: string;
  dosageForm: string;
  packSize: string;
  therapeuticCategory: string;
  filterGroup: Exclude<TherapeuticFilter, 'all'>;
  accentBarClass: string;
  accentTextClass: string;
  accentBgClass: string;
  indicationSummary: string;
  clinicalHighlights: string[];
  productPhoto: string;
  brochureImage: string;
  brochurePage: number;
  rxRequired: boolean;
  marketingCompany: string;
  manufacturerName: string;
  manufacturerAddress: string;
  packagingType: string;
  qualityStandard: string;
  sourceNote?: string;
}

export const COMPANY_CREDENTIALS = {
  legalName: 'AIR PHARMACEUTICALS',
  tagline: 'Respiring a Healthier Tomorrow',
  gstin: '23ACPFA0306A1Z8',
  drugLicences: [
    { label: 'Wholesale Drug Licence (Form 20B)', number: '20B/7533/47/2026' },
    { label: 'Wholesale Drug Licence (Form 21B)', number: '21B/7534/47/2026' },
  ],
  regulatoryNote:
    'Form 20B and Form 21B are wholesale drug licences held for pharmaceutical distribution. Manufacturing is conducted through licensed partner facilities.',
  marketingOffice:
    'E-1407, Express Green, Sector-1, Vaishali, Ghaziabad, Uttar Pradesh – 201010, India',
};

export interface ManufacturerAuthSheet {
  id: string;
  partner: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface ManufacturingPartner {
  id: string;
  name: string;
  shortName: string;
  unitLabel: string;
  address: string;
  searchQueries: string[];
  certifications: string[];
  highlights: string[];
  established?: string;
  contactPhones?: string;
  contactEmails?: string;
  contactPersons?: string;
  branchOffices?: string[];
  capabilitiesSummary?: string;
  groupUnits?: { name: string; location: string }[];
  patronsTitle?: string;
  patronsImage?: string;
  patronsList?: string[];
  authSheets?: ManufacturerAuthSheet[];
}

export const MANUFACTURING_PARTNERS: ManufacturingPartner[] = [
  {
    id: 'symbiosis',
    name: 'Symbiosis Pharmaceuticals Pvt. Ltd.',
    shortName: 'Symbiosis Group of Pharma Companies',
    unitLabel: 'Plant-I · Primary Partner Facility',
    address: 'Suketi Road, Kala Amb, Sirmaur, Himachal Pradesh – 173030, India',
    searchQueries: [
      'Symbiosis Pharmaceuticals Pvt. Ltd., Suketi Road, Kala Amb, Sirmour, Himachal Pradesh 173030, India',
      'Suketi Road, Kala Amb, Sirmour, Himachal Pradesh 173030, India',
      'Kala Amb, Sirmour, Himachal Pradesh 173030, India',
    ],
    established: '2006',
    contactPhones: '9340246029, 8878888974, 8819948884',
    contactEmails: 'business4sym@gmail.com / business.symbiosispharma@gmail.com',
    contactPersons: 'Khushi Singh / Saarika Sisodiya',
    capabilitiesSummary:
      'Pharmaceuticals, Nutraceuticals, Dermaceuticals, Hormones, Soft Gels, Pellets & Medicated Suppositories',
    branchOffices: [
      'B2-1107, Palladium, B/h Divya Bhaskar, Makarba, Ahmedabad – 380051',
      '109, Sector-H, Platinum Paradise, Indore (M.P.) – 452010',
      '1, Gitanjalli Pally, Noapara, Barasat, Kolkata – 700125',
      '501, 5th Floor, Twin Tower Plot No-7, Sector-22 IT Park, Panchkula – 134109',
    ],
    certifications: ['ISO 9001:2015', 'GMP', 'WHO-GMP', 'PIC/S Approved'],
    highlights: [
      'Part of Symbiosis Group (7 manufacturing units across HP, Gujarat & Haryana)',
      'Self-contained in-house QC laboratories & R&D facilities',
      'Dedicated QA, QC, and technical manufacturing teams',
      'Capabilities spanning tablets, capsules, softgels, inhalation & allied formulations',
    ],
    groupUnits: [
      { name: 'Symbiosis Pharmaceuticals Pvt. Ltd. (Plant-I)', location: 'Suketi Road, Kala Amb – 173030 (HP)' },
      { name: 'Saitech Medicare Pvt. Ltd. (Plant-II)', location: 'Trilokpur Road, Kala Amb – 173030 (HP)' },
      { name: 'Ovation Remedies (Plant-III)', location: 'Trilokpur Road, Kala Amb – 173030 (HP)' },
      { name: 'Prism Medico & Pharmacy Ltd.', location: 'Suketi Road, Kala Amb – 173030 (HP)' },
      { name: 'Hightech Healthcare', location: 'Kala Amb – 173030 (HP)' },
      { name: 'Symbiosis Bioscience Pvt. Ltd.', location: 'Ahmedabad, Gujarat – 380051' },
      { name: 'Infuze Well Private Limited', location: 'Shahzadpur, Ambala, Haryana' },
    ],
    patronsTitle: 'Symbiosis Group Satisfied Patrons (As per Brochure)',
    patronsImage: '/assets/manufacturers/symbiosis-patrons-grid.webp',
    patronsList: [
      'Acme Pharmaceuticals',
      'Bestochem',
      'Corona Remedies Pvt. Ltd.',
      'Galpha Laboratories Limited',
      'Hegde & Hegde Pharmaceutica LLP',
      'Lifekyor Pharmaceuticals',
      'Sarabhai Chemicals',
      'Wallace Pharmaceuticals Pvt. Ltd.',
      'AN Pharmaceuticals Pvt. Ltd.',
      'Cadila Pharmaceuticals Limited',
      "D.R. John's Lab Healthcare Pvt. Ltd.",
      'Gufic Biosciences Limited',
      'Intas Pharmaceuticals Ltd.',
      'Medley',
      'Troikaa',
      'Zydus Healthcare Limited',
      'Anglo-French',
      'Comed',
      'DWD',
      'Gopal Lifesciences',
      'Knoll',
      'Dr. Morepen',
      'Univentis Medicare Ltd.',
      'Zota Pharmaceuticals',
    ],
    authSheets: [
      {
        id: 'sym-cert',
        partner: 'Symbiosis Group',
        title: 'Certifications & Growth Timeline (Est. 2006 – 2025)',
        subtitle: 'ISO 9001:2015, GMP, WHO & PIC/S Approved',
        image: '/assets/manufacturers/symbiosis-certifications.webp',
      },
      {
        id: 'sym-units',
        partner: 'Symbiosis Group',
        title: 'Seven (7) Manufacturing Units & QC/R&D Overview',
        subtitle: 'Kala Amb (HP), Ahmedabad (GJ) & Ambala (HR)',
        image: '/assets/manufacturers/symbiosis-units.webp',
      },
      {
        id: 'sym-offices',
        partner: 'Symbiosis Group',
        title: 'Corporate Office, Plant Contacts & Branch Offices',
        subtitle: 'Plant-I, Plant-II (Saitech Medicare) & Plant-III (Ovation Remedies)',
        image: '/assets/manufacturers/symbiosis-offices.webp',
      },
      {
        id: 'sym-global',
        partner: 'Symbiosis Group',
        title: 'Global Presence & Symbiosis Group Patrons',
        subtitle: 'Partner group export footprint & industry patrons',
        image: '/assets/manufacturers/symbiosis-global-patrons.webp',
      },
    ],
  },
  {
    id: 'legency',
    name: 'Legency Remedies Pvt. Ltd.',
    shortName: 'Legency Remedies Pvt. Ltd.',
    unitLabel: 'Manufacturing Partner Unit 2 · AIRFORM-B 200 & 400',
    address: 'Village Katha, Tehsil Baddi (or Nalagarh), District Solan, Himachal Pradesh – 173205, India',
    searchQueries: [
      'Legency Remedies Pvt. Ltd., Village Katha, Baddi, Solan, Himachal Pradesh 173205, India',
      'Village Katha, Baddi, Solan, Himachal Pradesh 173205, India',
      'Baddi, Solan, Himachal Pradesh 173205, India',
    ],
    capabilitiesSummary: 'Committed to Better Health... Always · State-of-the-Art Baddi Manufacturing Facility',
    certifications: ['ISO 9001:2015 Certified', 'GMP Certified', 'WHO-GMP Compliant', 'PIC/S Approved'],
    highlights: [
      'State-of-the-art pharmaceutical manufacturing facility in Baddi pharma hub',
      'Quality-focused production processes with strict regulatory compliance',
      'Reliable supply capacity supporting consistent commercial availability',
      'Manufacturing partner for AIRFORM-B 200 Aircaps & AIRFORM-B 400 Aircaps',
    ],
    patronsTitle: 'Legency Remedies Esteemed Clients (As per Brochure)',
    patronsImage: '/assets/manufacturers/legency-clients-grid.webp',
    patronsList: [
      'Lupin Pvt. Ltd.',
      'Cipla Pvt. Ltd.',
      'Mankind',
      'Alkem Laboratories',
      'Rite Labs',
      'Macleods Pharmaceuticals',
    ],
    authSheets: [
      {
        id: 'legency-profile',
        partner: 'Legency Remedies Pvt. Ltd.',
        title: 'Legency Remedies Pvt. Ltd. — Official Facility & Certification Profile',
        subtitle: 'Village Katha, Tehsil Baddi, District Solan (HP) · ISO, GMP, WHO-GMP & PIC/S',
        image: '/assets/manufacturers/legency-profile.webp',
      },
    ],
  },
];

export const PRODUCTS: PharmaProduct[] = [
  {
    id: 'air-cet-m',
    index: '01',
    name: 'AIR CET-M',
    brochureTitle: 'Aircet-M',
    composition: 'Montelukast Sodium 10 mg + Levocetirizine Hydrochloride 5 mg Tablets IP',
    strengthSummary: '10 mg + 5 mg',
    dosageForm: 'Tablets IP',
    packSize: '10 x 10 Tablets',
    therapeuticCategory: 'Allergy & Airway Care',
    filterGroup: 'allergy-anti-infective',
    accentBarClass: 'bg-teal-600',
    accentTextClass: 'text-teal-700',
    accentBgClass: 'bg-teal-50/70',
    indicationSummary:
      'Dual control for allergic airways, useful in allergic rhinitis, seasonal allergies, perennial allergic symptoms, allergic asthma, and urticaria.',
    clinicalHighlights: [
      'Relieves nasal symptoms including sneezing, runny nose, and nasal congestion',
      'Improves airway control in allergic rhinitis and bronchial asthma',
      'Once-daily convenience for better patient compliance',
      'Well-tolerated combination for sustained symptom control and improved quality of life',
    ],
    productPhoto: '/assets/products/aircet-m.webp',
    brochureImage: '/assets/brochure/page-6.webp?v=2',
    brochurePage: 6,
    rxRequired: true,
    marketingCompany: 'AIR PHARMACEUTICALS',
    manufacturerName: 'Symbiosis Pharmaceuticals Pvt. Ltd.',
    manufacturerAddress: 'Suketi Road, Kala Amb, Sirmaur, Himachal Pradesh – 173030, India',
    packagingType: '10 x 10 Alu-Alu / Blister Box',
    qualityStandard: 'GMP / WHO-GMP / ISO 9001:2015 Partner Facility',
  },
  {
    id: 'airpod-200',
    index: '02',
    name: 'AIRPOD 200',
    brochureTitle: 'Airpod 200',
    composition: 'Cefpodoxime Proxetil 200 mg Tablets IP',
    strengthSummary: '200 mg',
    dosageForm: 'Tablets IP',
    packSize: '10 x 10 Tablets',
    therapeuticCategory: 'Anti-Infective Care (Respiratory Infections)',
    filterGroup: 'allergy-anti-infective',
    accentBarClass: 'bg-indigo-600',
    accentTextClass: 'text-indigo-700',
    accentBgClass: 'bg-indigo-50/70',
    indicationSummary:
      'Powerful Gram + & Gram - coverage for respiratory tract infections including community-acquired pneumonia, acute bacterial sinusitis, pharyngitis/tonsillitis, otitis media, and acute exacerbations of COPD.',
    clinicalHighlights: [
      'Broad-spectrum coverage (Gram + & Gram -) against key respiratory pathogens',
      'Excellent oral bioavailability for reliable clinical outcomes',
      'Well tolerated and suitable for outpatient therapy',
      'Convenient 200 mg dosage for ease of use in CAP, sinusitis, pharyngitis, otitis media, and AECOPD',
    ],
    productPhoto: '/assets/products/airpod-200.webp',
    brochureImage: '/assets/brochure/page-4.webp?v=2',
    brochurePage: 4,
    rxRequired: true,
    marketingCompany: 'AIR PHARMACEUTICALS',
    manufacturerName: 'Symbiosis Pharmaceuticals Pvt. Ltd.',
    manufacturerAddress: 'Suketi Road, Kala Amb, Sirmaur, Himachal Pradesh – 173030, India',
    packagingType: '10 x 10 Alu-Alu / Blister Box',
    qualityStandard: 'GMP / WHO-GMP / ISO 9001:2015 Partner Facility',
  },
  {
    id: 'airform-b-200',
    index: '03',
    name: 'AIRFORM-B 200 AIRCAPS',
    brochureTitle: 'AIRFORM-B 200 Aircaps',
    composition: 'Formoterol Fumarate 6 mcg + Budesonide 200 mcg Powder for Inhalation IP',
    strengthSummary: '6 mcg + 200 mcg',
    dosageForm: 'Powder for Inhalation IP',
    packSize: '30 Capsules (DPI)',
    therapeuticCategory: 'Respiratory Care (Asthma & COPD)',
    filterGroup: 'respiratory',
    accentBarClass: 'bg-sky-600',
    accentTextClass: 'text-sky-700',
    accentBgClass: 'bg-sky-50/70',
    indicationSummary:
      'Powerful control for better breathing with dual-action Formoterol + Budesonide inhalation therapy for appropriate patients with asthma and COPD.',
    clinicalHighlights: [
      'Dual action: Formoterol + Budesonide for optimal airway control',
      'Rapid symptom relief with quick-onset bronchodilation',
      'Reduces exacerbations and improves lung function & quality of life',
      'Compatible with any piercing dry powder inhaler (DPI) device',
    ],
    productPhoto: '/assets/products/airform-b-200.webp',
    brochureImage: '/assets/brochure/page-1.webp?v=2',
    brochurePage: 1,
    rxRequired: true,
    marketingCompany: 'AIR PHARMACEUTICALS',
    manufacturerName: 'Legency Remedies Pvt. Ltd.',
    manufacturerAddress: 'Village Katha, Tehsil Baddi (or Nalagarh), District Solan, Himachal Pradesh – 173205, India',
    packagingType: '30 Capsules HDPE Container + Carton (DPI)',
    qualityStandard: 'GMP / WHO-GMP / ISO 9001:2015 Partner Facility',
    sourceNote: 'Refer to approved carton and prescribing leaflet for batch-specific strength and DPI instructions.',
  },
  {
    id: 'airform-b-400',
    index: '04',
    name: 'AIRFORM-B 400 AIRCAPS',
    brochureTitle: 'AIRFORM-B 400 Aircaps',
    composition: 'Formoterol Fumarate 6 mcg + Budesonide 400 mcg Powder for Inhalation IP',
    strengthSummary: '6 mcg + 400 mcg',
    dosageForm: 'Powder for Inhalation IP',
    packSize: '30 Capsules (DPI)',
    therapeuticCategory: 'Respiratory Care (Moderate to Severe Asthma & COPD)',
    filterGroup: 'respiratory',
    accentBarClass: 'bg-rose-600',
    accentTextClass: 'text-rose-700',
    accentBgClass: 'bg-rose-50/60',
    indicationSummary:
      'Higher-strength Formoterol + Budesonide combination ideal for moderate to severe asthma & COPD requiring enhanced bronchodilation and airway control.',
    clinicalHighlights: [
      'Dual action & higher strength for better control in moderate to severe asthma & COPD',
      'Rapid symptom relief with quick-onset bronchodilation',
      'Reduces exacerbations and improves lung function & quality of life',
      'Compatible with any piercing dry powder inhaler (DPI) device',
    ],
    productPhoto: '/assets/products/airform-b-400.webp',
    brochureImage: '/assets/brochure/page-2.webp?v=2',
    brochurePage: 2,
    rxRequired: true,
    marketingCompany: 'AIR PHARMACEUTICALS',
    manufacturerName: 'Legency Remedies Pvt. Ltd.',
    manufacturerAddress: 'Village Katha, Tehsil Baddi (or Nalagarh), District Solan, Himachal Pradesh – 173205, India',
    packagingType: '30 Capsules HDPE Container + Carton (DPI)',
    qualityStandard: 'GMP / WHO-GMP / ISO 9001:2015 Partner Facility',
  },
  {
    id: 'airmv-capsules',
    index: '05',
    name: 'AIRMV CAPSULES',
    brochureTitle: 'AirMV Capsule',
    composition: 'Grape Seed Extract, Lycopene, Lutein, Essential Vitamins, Minerals & Antioxidants',
    strengthSummary: 'Antioxidant + Multivitamin',
    dosageForm: 'Capsules',
    packSize: '10 x 10 Capsules',
    therapeuticCategory: 'Immunity & Nutritional Support (Lungs, Eyes & Overall Well-being)',
    filterGroup: 'nutritional-allied',
    accentBarClass: 'bg-emerald-600',
    accentTextClass: 'text-emerald-700',
    accentBgClass: 'bg-emerald-50/60',
    indicationSummary:
      'Complete antioxidant & multivitamin support for lungs, eyes, and immunity, supporting antioxidant protection, eye health, general wellness, and chronic respiratory care.',
    clinicalHighlights: [
      'Lung protection: supports respiratory health with powerful antioxidants',
      'Eye health: supports vision and eye health with Lutein and Lycopene',
      'Immunity support: essential vitamins & minerals for overall well-being',
      'Useful as a nutritional adjunct in chronic respiratory diseases',
    ],
    productPhoto: '/assets/products/airmv.webp',
    brochureImage: '/assets/brochure/page-3.webp?v=2',
    brochurePage: 3,
    rxRequired: false,
    marketingCompany: 'AIR PHARMACEUTICALS',
    manufacturerName: 'Symbiosis Pharmaceuticals Pvt. Ltd.',
    manufacturerAddress: 'Suketi Road, Kala Amb, Sirmaur, Himachal Pradesh – 173030, India',
    packagingType: '10 x 10 Softgel Blister Box',
    qualityStandard: 'GMP / WHO-GMP / ISO 9001:2015 Partner Facility',
  },
  {
    id: 'rair-d',
    index: '06',
    name: 'RAIR-D',
    brochureTitle: 'Rair-D',
    composition: 'Rabeprazole (EC) 20 mg + Domperidone (SR) 30 mg Capsules',
    strengthSummary: '20 mg + 30 mg',
    dosageForm: 'Capsules (EC + SR)',
    packSize: '10 x 10 Capsules',
    therapeuticCategory: 'Gastrointestinal Care (GERD, Gastritis & Functional Dyspepsia)',
    filterGroup: 'nutritional-allied',
    accentBarClass: 'bg-amber-600',
    accentTextClass: 'text-amber-700',
    accentBgClass: 'bg-amber-50/60',
    indicationSummary:
      'Dual action for comprehensive upper GI care, indicated for GERD, gastritis, functional dyspepsia, and nausea & vomiting.',
    clinicalHighlights: [
      'Effective acid suppression with enteric-coated Rabeprazole 20 mg',
      'Improved gastric motility with sustained-release Domperidone 30 mg',
      'Helps relieve nausea & fullness associated with dyspepsia',
      'Comprehensive upper GI management for GERD and gastritis',
    ],
    productPhoto: '/assets/products/rair-d.webp',
    brochureImage: '/assets/brochure/page-5.webp?v=2',
    brochurePage: 5,
    rxRequired: true,
    marketingCompany: 'AIR PHARMACEUTICALS',
    manufacturerName: 'Symbiosis Pharmaceuticals Pvt. Ltd.',
    manufacturerAddress: 'Suketi Road, Kala Amb, Sirmaur, Himachal Pradesh – 173030, India',
    packagingType: '10 x 10 Blister Box',
    qualityStandard: 'GMP / WHO-GMP / ISO 9001:2015 Partner Facility',
    sourceNote: 'Featured in the official AIR Pharmaceuticals Product Brochure (Gastrointestinal Care).',
  },
];

export const PROMISE_PILLARS = [
  {
    title: 'Quality',
    detail: 'High-quality, evidence-based formulations manufactured in GMP-compliant facilities.',
  },
  {
    title: 'Safety',
    detail: 'Scientifically balanced therapies aligned with pharmacopoeial standards and clinical safety.',
  },
  {
    title: 'Trust',
    detail: 'Transparent product documentation, ethical detailing, and dependable supply commitments.',
  },
  {
    title: 'Better Health',
    detail: 'Accessible therapeutic solutions built around better patient outcomes in everyday practice.',
  },
];

export const OUR_COMMITMENT = {
  tagline: 'Better Medicines. Healthier Tomorrows.',
  statement:
    'At AIR Pharmaceuticals, we are dedicated to delivering high-quality, evidence-based therapies to support better patient outcomes in respiratory and allied care. Our focus is on quality, affordability and therapeutic solutions that make a meaningful difference in everyday practice.',
};

export const MISSION_POINTS = [
  'To provide quality-conscious pharmaceutical products.',
  'To strengthen respiratory healthcare through specialised formulations.',
  'To support physicians and healthcare professionals.',
  'To promote responsible and ethical pharmaceutical marketing.',
  'To make healthcare solutions more accessible.',
  'To build long-term relationships based on trust and transparency.',
];

export const THERAPEUTIC_SEGMENTS = [
  {
    name: 'Respiratory Care',
    scope: 'Core inhalation and airway therapies for acute and chronic pulmonary conditions.',
    conditions: ['Asthma', 'COPD', 'Respiratory infections', 'Allergic airway disease'],
  },
  {
    name: 'Gastrointestinal Care',
    scope: 'Dual-action acid suppression and prokinetic motility support for upper GI management.',
    conditions: ['GERD', 'Gastritis', 'Functional dyspepsia', 'Nausea & vomiting'],
  },
  {
    name: 'Immunity & Nutritional Support',
    scope: 'Complete antioxidant, multivitamin, mineral, and carotenoid support for lungs, eyes, and immunity.',
    conditions: [
      'Antioxidant support',
      'Eye health',
      'General wellness',
      'Adjunct in chronic respiratory diseases',
    ],
  },
  {
    name: 'Allergy & Airway Care',
    scope: 'Once-daily dual-pathway control for upper and lower allergic airway symptoms.',
    conditions: ['Allergic rhinitis', 'Allergic asthma', 'Urticaria', 'Allergic symptoms'],
  },
  {
    name: 'Anti-Infective Care',
    scope: 'Broad-spectrum Gram + & Gram - oral cephalosporin therapy for respiratory tract infections.',
    conditions: [
      'Community acquired pneumonia',
      'Acute bacterial sinusitis',
      'Pharyngitis / Tonsillitis',
      'Otitis Media',
      'Acute exacerbations of COPD',
    ],
  },
];

export const WHY_AIR_PILLARS = [
  {
    index: '01',
    title: 'High-Demand Respiratory & Allied Range',
    description: 'Focused portfolio across inhalation therapy, anti-infectives, allergy, GI, and nutritional care.',
  },
  {
    index: '02',
    title: 'Verified Manufacturing Partnerships',
    description: 'Backed by Symbiosis Pharmaceuticals Pvt. Ltd. and Legency Remedies Pvt. Ltd. (ISO, GMP, WHO-GMP, PIC/S).',
  },
  {
    index: '03',
    title: 'Transparent Regulatory Compliance',
    description: 'Registered GSTIN (23ACPFA0306A1Z8) and wholesale drug licences (20B & 21B) for confident onboarding.',
  },
  {
    index: '04',
    title: 'Reliable Supply & Territory Support',
    description: 'Consistent stock availability, competitive commercial terms, and territory-wise distributor coordination.',
  },
  {
    index: '05',
    title: 'Promotional & Detailing Collateral',
    description: 'Complete product visual aids, clinical literature, and marketing support for field teams.',
  },
];

export const PARTNERSHIP_CATEGORIES = [
  'Authorized Distributor',
  'Stockist & Wholesaler',
  'Hospital & Institutional Supply',
  'Pharmaceutical Marketing Partner',
  'Bulk / Commercial Quotation',
];

export const BROCHURE_SHEETS = [
  { page: 8, title: 'Complete Product Range Overview', image: '/assets/brochure/page-8.webp?v=2' },
  { page: 9, title: 'Portfolio at a Glance & Therapeutic Focus', image: '/assets/brochure/page-9.webp?v=2' },
  { page: 7, title: 'Brand & Composition Quick Reference', image: '/assets/brochure/page-7.webp?v=2' },
  { page: 1, title: 'AIRFORM-B 200 Aircaps Visual Aid', image: '/assets/brochure/page-1.webp?v=2' },
  { page: 2, title: 'AIRFORM-B 400 Aircaps Visual Aid', image: '/assets/brochure/page-2.webp?v=2' },
  { page: 3, title: 'AirMV Capsule Visual Aid', image: '/assets/brochure/page-3.webp?v=2' },
  { page: 4, title: 'Airpod 200 Visual Aid', image: '/assets/brochure/page-4.webp?v=2' },
  { page: 5, title: 'Rair-D Visual Aid', image: '/assets/brochure/page-5.webp?v=2' },
  { page: 6, title: 'Aircet-M Visual Aid', image: '/assets/brochure/page-6.webp?v=2' },
];
