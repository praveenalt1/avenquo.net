// ALL frequently-changing company data lives here (later: load from the Laravel admin API).
// Empty strings = placeholders. Nothing here is invented: fill in once official values exist.
const env = import.meta.env;

export const site = {
  name: 'Avenquo',
  url: env.VITE_SITE_URL ?? 'https://avenquo.net',
  apiBase: (env.VITE_API_BASE_URL ?? '') as string,
  stripeCheckoutUrl: 'https://buy.stripe.com/test_fZu5kDcDUd878pkdelbAs01',
  formspree: { contact: (env.VITE_FORMSPREE_CONTACT_ID || 'xvkrpeeo') as string, demo: (env.VITE_FORMSPREE_DEMO_ID ?? '') as string },
  email: (env.VITE_CONTACT_EMAIL || 'contact@avenquo.net') as string,
  legalUpdated: 'DRAFT — date to be set at legal review',
  founded: 'September 22, 2023',
  founder: 'Nilan Pathmanathan',
  legalNames: { lk: 'Avenquo Associates (Pvt) Ltd', us: 'Avenquo Associates LLC' },
};

export const offices = [
  { id: 'us', company: 'Avenquo Associates LLC', country: 'United States', badge: 'Primary Global HQ', lines: ['350 Fifth Avenue,', 'New York, NY 10118, USA.'], phone: '+1 212 187 0168', query: '350 Fifth Avenue, New York, NY 10118, USA' },
  { id: 'lk', company: 'Avenquo Associates (Pvt) Ltd', country: 'Sri Lanka', badge: 'APAC Regional & R&D Hub', lines: ['No. 18, Bauddhaloka Road,', 'Gampaha, Sri Lanka, 11000.'], phone: '+94 33 082 0168', query: 'No. 18, Bauddhaloka Road, Gampaha, Sri Lanka 11000' },
];

export const nav = [
  { label: 'Home', to: '/', hash: '' },
  { label: 'About', to: '/', hash: 'about' },
  { label: 'Platform', to: '/', hash: 'platform' },
  { label: 'Features', to: '/', hash: 'features' },
  { label: 'Solutions', to: '/', hash: 'solutions' },
  { label: 'Pricing', to: '/', hash: 'pricing' },
  { label: 'Contact', to: '/', hash: 'contact' },
];

// Official social profile URLs for Avenquo.
export const socials = [
  { id: 'facebook', label: 'Facebook', url: 'https://web.facebook.com/avenquo1' },
  { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@avenquo01' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/company/avenquo' },
  { id: 'crunchbase', label: 'Crunchbase', url: 'https://www.crunchbase.com/organization/avenquo-associates' },
  { id: 'f6s', label: 'F6S', url: 'https://www.f6s.com/avenquo-associates' },
  { id: 'medium', label: 'Medium', url: 'https://medium.com/@arenquo1' },
  { id: 'pinterest', label: 'Pinterest', url: 'https://www.pinterest.com/avenquo/' },
];

export interface Plan {
  id: string; name: string; monthly: number; yearlyTotal: number; recommended?: boolean;
  blurb: string; features: string[]; stripeUrl?: string; stripeYearlyUrl?: string;
}
// Editable placeholders inside the specified ranges: monthly $49–$200, yearly minimum $400.
export const plans: Plan[] = [
  {
    id: 'starter', name: 'Starter', monthly: 49, yearlyTotal: 400, blurb: 'For individual engineers and small projects.',
    stripeUrl: 'https://buy.stripe.com/test_4gMeVd47o9VV8pkeipbAs00',
    stripeYearlyUrl: 'https://buy.stripe.com/test_dRm8wPeM2gkj6hc1vDbAs02',
    features: ['Basic engineering project management', 'Limited design records', 'Technical documentation', 'Basic project dashboard', 'Standard support']
  },
  {
    id: 'professional', name: 'Professional', monthly: 99, yearlyTotal: 950, recommended: true, blurb: 'For teams running several projects.',
    stripeUrl: 'https://buy.stripe.com/test_4gM9AT6fw4BB4943DLbAs03',
    stripeYearlyUrl: 'https://buy.stripe.com/test_5kQbJ19rI8RR4941vDbAs04',
    features: ['Expanded engineering projects', 'Design revision management', 'Simulation scenario documentation', 'Results organization', 'Advanced project reporting', 'Priority support']
  },
  {
    id: 'enterprise', name: 'Enterprise', monthly: 200, yearlyTotal: 1900, blurb: 'For organizations with larger teams.',
    stripeUrl: 'https://buy.stripe.com/test_14AeVd5bsc435d8b6dbAs05',
    stripeYearlyUrl: 'https://buy.stripe.com/test_eVq28r9rIgkj8pk1vDbAs06',
    features: ['Advanced project management', 'Expanded team access', 'Extended document management', 'Advanced reporting', 'Organization-level permissions', 'Enterprise support']
  },
];

export const comparison: { row: string; values: (string | boolean)[] }[] = [
  { row: 'Engineering projects', values: ['Basic', 'Expanded', 'Advanced'] },
  { row: 'Design records', values: ['Limited', 'Expanded', 'Extended'] },
  { row: 'Design revision management', values: [false, true, true] },
  { row: 'Simulation scenario documentation', values: [false, true, true] },
  { row: 'Reporting', values: ['Basic dashboard', 'Advanced', 'Advanced'] },
  { row: 'Organization-level permissions', values: [false, false, true] },
  { row: 'Support', values: ['Standard', 'Priority', 'Enterprise'] },
];

// Proposed, not-yet-available. Prices intentionally blank until approved by the company.
export const aiPlans = [
  { name: 'AI Starter', price: '', limits: 'Usage limits to be defined', items: ['Proposed: engineering data search', 'Proposed: record summaries'] },
  { name: 'AI Professional', price: '', limits: 'Usage limits to be defined', items: ['Proposed: workflow organization assistance', 'Proposed: report drafting support'] },
  { name: 'AI Enterprise', price: '', limits: 'Custom', items: ['Proposed: organization-wide data intelligence', 'Proposed: custom integrations'] },
];

export const faqs = [
  ['Who can use the Avenquo platform?', 'Avenquo is designed for mechanical engineers, structural designers, computational engineers, simulation specialists, engineering managers, and technical project teams.'],
  ['Does Avenquo perform CAD design or execute engineering simulations?', 'No. Avenquo focuses on managing CAD references, engineering design records, simulation configurations, and available analysis results. Direct CAD authoring and computational simulation execution are outside its initial application scope.'],
  ['Can I manage multiple engineering projects?', 'Yes. Users can create and organize multiple engineering projects, maintain project information, assign team members, and track project progress.'],
  ['Can I manage design revisions and simulation records?', 'Yes. Avenquo allows users to maintain design revision histories, document simulation parameters, organize technical records, and associate available results with relevant projects.'],
  ['What subscription plans does Avenquo offer?', 'Avenquo offers three subscription options: Starter, Professional, and Enterprise, designed to accommodate individual users, engineering teams, and larger organizations.'],
];
