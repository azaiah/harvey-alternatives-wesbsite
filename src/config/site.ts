// One place for facts and switches. Anything Cory still has to confirm is a flag here.

export const site = {
  name: 'Harvey Alternatives LLC',
  shortName: 'Harvey Alternatives',
  owner: 'Cory A. Harvey',
  descriptor: 'Business Administrative and Compliance Support Services',
  slogan: 'Plan · Comply · Grow',
  tagline: 'Your Partner in Building a Stronger Tomorrow',
  // Comes from astro.config.mjs (Netlify's URL at build time; placeholder locally).
  url: import.meta.env.SITE as string,
  phone: { display: '(804) 263-2194', href: 'tel:+18042632194' },
  secondPhone: { display: '(804) 653-2260', href: 'tel:+18046532260' },
  email: 'cory70.69@gmail.com',
  city: 'Richmond',
  region: 'VA',
  streetAddress: '395 Winston St',
  postalCode: '23222',
  serviceArea: ['Richmond', 'Henrico', 'Hanover'],
  hours: 'By appointment, including evenings',
  facebook: 'https://www.facebook.com/harveyalternatives',
  linkedin: 'https://www.linkedin.com/in/cory-harvey-4213982b7',
  // The only place the restricted words may appear. Rendered by <Disclaimer />.
  disclaimer:
    'Harvey Alternatives LLC is not a law firm. Cory Harvey is not an attorney and does not give legal advice or represent clients in court.',
};

export const flags = {
  // Needs a Virginia electronic notary commission. Keep off until Cory confirms.
  onlineNotary: false,
  // Loan signing appointments. On his notary profile; Cory to confirm.
  loanSignings: true,
  // Education and Training service page. New line of work; details to confirm.
  education: true,
  // Show prices. Off until Cory confirms the list.
  showPrices: false,
  // Show the street address (he works mobile).
  showStreetAddress: false,
  // Show the second phone number.
  showSecondPhone: false,
  // Faith on the site: 'none' | 'light' | 'full'. Cory to confirm.
  faith: 'light' as 'none' | 'light' | 'full',
  // Link for clients to leave a Google review. Empty hides the link.
  reviewUrl: '',
};

export const booking = {
  // Paste a Cal.com or Calendly link here once Cory picks one, e.g. 'https://cal.com/cory-harvey'.
  // While empty, the Book page uses the built-in day and time picker and sends a Netlify form.
  schedulerUrl: '',
};

export const sources = {
  sccFees: 'https://www.scc.virginia.gov/businesses/business-faqs/annual-registration-fees/',
  sccReinstate: 'https://www.scc.virginia.gov/businesses/business-faqs/reinstatements/',
  sccLlcForms: 'https://www.scc.virginia.gov/businesses/forms-and-fees/virginia-limited-liability-companies/',
  sccCis: 'https://cis.scc.virginia.gov/',
  fincenBoi: 'https://www.fincen.gov/boi',
  verifiedOn: 'December 10, 2026',
};
