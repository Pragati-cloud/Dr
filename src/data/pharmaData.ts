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
  sourceNote?: string;
}

export const PRODUCTS: PharmaProduct[] = [
  {
    id: 'air-cet-m',
    index: '01',
    name: 'AIR CET-M',
    brochureTitle: 'Aircet-M',
    composition: 'Montelukast Sodium 10 mg + Levocetirizine Hydrochloride 5 mg Tablets IP',
    strengthSummary: '10 mg + 5 mg',
    dosageForm: 'Film-Coated Tablets IP',
    packSize: '10 x 10 Tablets',
    therapeuticCategory: 'Anti-allergic and respiratory medicine',
    filterGroup: 'allergy-anti-infective',
    accentBarClass: 'bg-teal-600',
    accentTextClass: 'text-teal-700',
    accentBgClass: 'bg-teal-50/70',
    indicationSummary:
      'Dual-pathway control for allergic airways, allergic rhinitis, seasonal and perennial allergies, allergic asthma, and urticaria.',
    clinicalHighlights: [
      'Relieves nasal symptoms including sneezing, runny nose, and congestion',
      'Supports airway control in allergic rhinitis and bronchial asthma',
      'Convenient once-daily dosing schedule for patient compliance',
      'Well-tolerated profile suited for sustained management',
    ],
    productPhoto: '/assets/products/aircet-m.webp',
    brochureImage: '/assets/brochure/page-6.webp',
    brochurePage: 6,
    rxRequired: true,
  },
  {
    id: 'airpod-200',
    index: '02',
    name: 'AIRPOD 200',
    brochureTitle: 'Airpod 200',
    composition: 'Cefpodoxime Proxetil Tablets IP 200 mg',
    strengthSummary: '200 mg',
    dosageForm: 'Tablets IP',
    packSize: '10 x 10 Tablets',
    therapeuticCategory: 'Antibiotic / Anti-infective',
    filterGroup: 'allergy-anti-infective',
    accentBarClass: 'bg-indigo-600',
    accentTextClass: 'text-indigo-700',
    accentBgClass: 'bg-indigo-50/70',
    indicationSummary:
      'Third-generation oral cephalosporin offering Gram-positive and Gram-negative coverage for respiratory and outpatient bacterial infections.',
    clinicalHighlights: [
      'Broad-spectrum activity against key respiratory tract pathogens',
      'Reliable oral bioavailability for consistent clinical outcomes',
      'Well tolerated across outpatient respiratory therapy',
      'Indicated in community-acquired pneumonia, sinusitis, pharyngitis, and acute COPD exacerbations',
    ],
    productPhoto: '/assets/products/airpod-200.webp',
    brochureImage: '/assets/brochure/page-4.webp',
    brochurePage: 4,
    rxRequired: true,
  },
  {
    id: 'airform-b-200',
    index: '03',
    name: 'AIRFORM-B 200 AIRCAPS',
    brochureTitle: 'AIRFORM-B 200 Aircaps',
    composition: 'Formoterol Fumarate 12 mcg + Budesonide 200 mcg Powder for Inhalation IP',
    strengthSummary: '12 mcg + 200 mcg',
    dosageForm: 'Dry Powder for Inhalation IP',
    packSize: '30 Capsules (DPI)',
    therapeuticCategory: 'Respiratory medicine – inhalation therapy',
    filterGroup: 'respiratory',
    accentBarClass: 'bg-sky-600',
    accentTextClass: 'text-sky-700',
    accentBgClass: 'bg-sky-50/70',
    indicationSummary:
      'Dual-action inhalation therapy combining rapid-onset bronchodilation with inhaled corticosteroid control for asthma and COPD.',
    clinicalHighlights: [
      'Dual action: Formoterol + Budesonide for maintenance and airway control',
      'Rapid onset of bronchodilation for timely symptom relief',
      'Helps reduce frequency of exacerbations and supports lung function',
      'Compatible with standard piercing dry powder inhaler (DPI) devices',
    ],
    productPhoto: '/assets/products/airform-b-200.webp',
    brochureImage: '/assets/brochure/page-1.webp',
    brochurePage: 1,
    rxRequired: true,
    sourceNote: 'Refer to approved carton and prescribing leaflet for batch-specific strength and DPI instructions.',
  },
  {
    id: 'airform-b-400',
    index: '04',
    name: 'AIRFORM-B 400 AIRCAPS',
    brochureTitle: 'AIRFORM-B 400 Aircaps',
    composition: 'Formoterol Fumarate 6 mcg + Budesonide 400 mcg Powder for Inhalation IP',
    strengthSummary: '6 mcg + 400 mcg',
    dosageForm: 'Dry Powder for Inhalation IP',
    packSize: '30 Capsules (DPI)',
    therapeuticCategory: 'Respiratory medicine – inhalation therapy',
    filterGroup: 'respiratory',
    accentBarClass: 'bg-rose-600',
    accentTextClass: 'text-rose-700',
    accentBgClass: 'bg-rose-50/60',
    indicationSummary:
      'Higher-strength inhaled corticosteroid and long-acting bronchodilator combination suited for moderate to severe asthma and COPD.',
    clinicalHighlights: [
      'Higher budesonide strength for patients needing enhanced airway control',
      'Quick-onset bronchodilation paired with sustained anti-inflammatory action',
      'Reduces exacerbations and supports improved day-to-day quality of life',
      'Compatible with standard piercing dry powder inhaler (DPI) devices',
    ],
    productPhoto: '/assets/products/airform-b-400.webp',
    brochureImage: '/assets/brochure/page-2.webp',
    brochurePage: 2,
    rxRequired: true,
  },
  {
    id: 'airmv-capsules',
    index: '05',
    name: 'AIRMV CAPSULES',
    brochureTitle: 'AirMV Capsule',
    composition: 'Grape Seed Extract, Lycopene, Lutein, Multivitamins and Antioxidants',
    strengthSummary: 'Antioxidant + Multivitamin',
    dosageForm: 'Softgel / Capsules',
    packSize: '10 x 10 Capsules',
    therapeuticCategory: 'Nutritional supplementation and antioxidant formulation',
    filterGroup: 'nutritional-allied',
    accentBarClass: 'bg-emerald-600',
    accentTextClass: 'text-emerald-700',
    accentBgClass: 'bg-emerald-50/60',
    indicationSummary:
      'Comprehensive antioxidant and micronutrient support formulated as an adjunct for lung protection, vision health, and general immunity.',
    clinicalHighlights: [
      'Antioxidant support with Grape Seed Extract and Lycopene for respiratory wellness',
      'Lutein and essential carotenoids to support ocular and visual health',
      'Essential multivitamins and minerals for immunity and recovery support',
      'Suitable as nutritional adjunct alongside chronic respiratory care',
    ],
    productPhoto: '/assets/products/airmv.webp',
    brochureImage: '/assets/brochure/page-3.webp',
    brochurePage: 3,
    rxRequired: false,
  },
  {
    id: 'rair-d',
    index: '06',
    name: 'RAIR-D',
    brochureTitle: 'Rair-D',
    composition: 'Rabeprazole (EC) 20 mg + Domperidone (SR) 30 mg Capsules',
    strengthSummary: '20 mg + 30 mg',
    dosageForm: 'Sustained-Release Capsules',
    packSize: '10 x 10 Capsules',
    therapeuticCategory: 'Allied Gastrointestinal Care (Official Brochure Range)',
    filterGroup: 'nutritional-allied',
    accentBarClass: 'bg-amber-600',
    accentTextClass: 'text-amber-700',
    accentBgClass: 'bg-amber-50/60',
    indicationSummary:
      'Dual-action upper gastrointestinal formulation combining acid suppression with prokinetic motility support for GERD, gastritis, and dyspepsia.',
    clinicalHighlights: [
      'Effective acid suppression with enteric-coated Rabeprazole 20 mg',
      'Improved gastric motility via sustained-release Domperidone 30 mg',
      'Helps relieve heartburn, acid reflux, nausea, and post-meal fullness',
      'Featured in the official AIR Pharmaceuticals Allied Care Portfolio',
    ],
    productPhoto: '/assets/products/rair-d.webp',
    brochureImage: '/assets/brochure/page-5.webp',
    brochurePage: 5,
    rxRequired: true,
    sourceNote: 'Featured in the official AIR Pharmaceuticals Product Brochure (Allied GI Care).',
  },
];

export const PROMISE_PILLARS = [
  {
    title: 'Quality',
    detail: 'Collaborating with GMP-compliant manufacturing partners committed to pharmacopoeial standards.',
  },
  {
    title: 'Trust',
    detail: 'Transparent product documentation, ethical detailing, and dependable supply commitments.',
  },
  {
    title: 'Innovation',
    detail: 'Targeted respiratory and inhalation combinations tailored to modern clinical practice.',
  },
  {
    title: 'Better Healthcare',
    detail: 'Accessible formulations built around patient adherence, airway relief, and recovery.',
  },
];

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
    name: 'Respiratory Medicine',
    scope: 'Core airway formulations addressing acute and chronic pulmonary conditions.',
  },
  {
    name: 'Asthma and COPD',
    scope: 'Dual bronchodilator and corticosteroid combinations for sustained breathing control.',
  },
  {
    name: 'Allergy Management',
    scope: 'Once-daily anti-allergic therapies for rhinitis, seasonal allergies, and urticaria.',
  },
  {
    name: 'Inhalation Therapy',
    scope: 'Dry powder inhalation capsules engineered for targeted pulmonary delivery.',
  },
  {
    name: 'Anti-infective Medicine',
    scope: 'Broad-spectrum oral cephalosporin coverage for respiratory and outpatient infections.',
  },
  {
    name: 'Nutritional Supplements',
    scope: 'Antioxidant, multivitamin, and ocular-respiratory supportive formulations.',
  },
  {
    name: 'Critical Care and General Medicine',
    scope: 'Expanding allied formulations including upper gastrointestinal and supportive care.',
  },
];

export const WHY_AIR_PILLARS = [
  {
    index: '01',
    title: 'Respiratory Healthcare Focus',
    description: 'A specialised approach towards respiratory medicine and better breathing across clinical care.',
  },
  {
    index: '02',
    title: 'Quality Commitment',
    description: 'Working with pharmaceutical manufacturing partners committed to applicable quality and GMP standards.',
  },
  {
    index: '03',
    title: 'Scientific Approach',
    description: 'Promoting responsible pharmaceutical information and evidence-based healthcare communication.',
  },
  {
    index: '04',
    title: 'Professional Partnerships',
    description: 'Building meaningful relationships with physicians, hospitals, distributors, and healthcare institutions.',
  },
  {
    index: '05',
    title: 'Patient-Centric Philosophy',
    description: 'Keeping patient needs, treatment accessibility, and quality of life at the centre of our vision.',
  },
];

export const PARTNERSHIP_CATEGORIES = [
  'Pharmaceutical distributors',
  'Stockists and wholesalers',
  'Hospitals and healthcare institutions',
  'Doctors and healthcare professionals',
  'Pharmaceutical marketing partners',
];

export const BROCHURE_SHEETS = [
  { page: 8, title: 'Complete Product Range Overview', image: '/assets/brochure/page-8.webp' },
  { page: 9, title: 'Portfolio at a Glance & Therapeutic Focus', image: '/assets/brochure/page-9.webp' },
  { page: 7, title: 'Brand & Composition Quick Reference', image: '/assets/brochure/page-7.webp' },
  { page: 1, title: 'AIRFORM-B 200 Aircaps Visual Aid', image: '/assets/brochure/page-1.webp' },
  { page: 2, title: 'AIRFORM-B 400 Aircaps Visual Aid', image: '/assets/brochure/page-2.webp' },
  { page: 3, title: 'AirMV Capsule Visual Aid', image: '/assets/brochure/page-3.webp' },
  { page: 4, title: 'Airpod 200 Visual Aid', image: '/assets/brochure/page-4.webp' },
  { page: 5, title: 'Rair-D Visual Aid', image: '/assets/brochure/page-5.webp' },
  { page: 6, title: 'Aircet-M Visual Aid', image: '/assets/brochure/page-6.webp' },
];
