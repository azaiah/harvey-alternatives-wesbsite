import { flags } from './site';

export type Service = {
  slug: string;
  name: string;
  short: string; // tile label on the Book page
  icon: string;
  line: string; // one line under the name
  intro: string;
  includes: string[];
  steps: { title: string; text: string }[];
  notIncluded: string[];
  bring?: string[];
  fees: string;
  toConfirm?: boolean; // Cory still has to confirm details
  enabled: boolean;
  needsAddress?: boolean;
  motion: 'stack' | 'calendar' | 'checklist' | 'seal';
};

const all: Service[] = [
  {
    slug: 'compliance-good-standing',
    name: 'Compliance and Good Standing',
    short: 'Compliance catch-up',
    icon: 'ph:calendar-check',
    line: 'Annual fee reminders, record organization and catch-up for a lapsed business.',
    intro:
      'Forming the business was the first step. Keeping it in good standing with the Virginia State Corporation Commission is the part that slips. Cory tracks the dates, organizes the records and helps you catch up when something was missed.',
    includes: [
      'A check of your status on the SCC Clerk’s Information System, done with you',
      'A compliance calendar with your annual registration fee date and reminders before it',
      'Registered agent and principal office details organized and kept current',
      'Catch-up sessions for a business that is behind or was canceled',
      'A tidy record folder: EIN letter, articles, operating agreement, licenses',
    ],
    steps: [
      { title: 'Check', text: 'We look up your business together and see exactly where it stands.' },
      { title: 'Catch up', text: 'You pay what the SCC shows as due, and Cory helps you file the updates you choose.' },
      { title: 'Stay current', text: 'Every date goes on a calendar, with a reminder before each one.' },
    ],
    notIncluded: [
      'Advice on what kind of business entity to choose',
      'Tax preparation or tax advice',
      'Any promise about how or when the SCC will act on a filing',
    ],
    bring: ['Your business name or SCC ID', 'Any notices you have received from the SCC', 'Your EIN letter, if you have it'],
    fees: 'SCC fees are paid by you directly to the Commonwealth. Cory’s session fee is quoted before any work starts.',
    enabled: true,
    motion: 'calendar',
  },
  {
    slug: 'mobile-notary',
    name: 'Mobile Notary',
    short: 'Mobile notary',
    icon: 'ph:seal-check',
    line: 'Cory comes to your home, office or hospital room in Richmond, Henrico or Hanover.',
    intro:
      'A commissioned Virginia notary public for about six years, Cory travels to you: kitchen table, office, care facility or coffee shop. Evenings are available.',
    includes: [
      'General notarizations and acknowledgments',
      'Affidavits and sworn statements',
      'Notarization of POA documents you bring',
      'Notarization of real estate documents',
      ...(flags.loanSignings ? ['Loan signing appointments'] : []),
    ],
    steps: [
      { title: 'Book', text: 'Pick a time and give the address where you want to meet.' },
      { title: 'Meet', text: 'Cory checks ID, watches each signer sign and completes the notarial certificate.' },
      { title: 'Done', text: 'You keep your documents. Most visits take under 30 minutes.' },
    ],
    notIncluded: [
      'Choosing which document or which type of notarization you need',
      'Explaining what a document means or whether you should sign it',
      'Writing or filling in the document for you',
      ...(flags.onlineNotary ? [] : ['Online (remote) notarization, for now']),
    ],
    bring: [
      'A current government photo ID for every signer',
      'The complete document, unsigned',
      'Every person who has to sign',
      'Any witnesses your document calls for',
    ],
    fees: 'The notary fee for each notarization is capped by Virginia. Travel is a separate fee, agreed before the visit.',
    enabled: true,
    needsAddress: true,
    motion: 'seal',
  },
  {
    slug: 'business-start-up',
    name: 'Business Start-Up Support',
    short: 'Start a business',
    icon: 'ph:rocket-launch',
    line: 'Filing assistance for a Virginia LLC or trade name, an EIN and a clean set of records.',
    intro:
      'You decide what to form and what to call it. Cory handles the administrative side: gathering the details, helping you complete and submit the SCC filings you chose, applying for the EIN with you, and handing back an organized folder.',
    includes: [
      'Filing assistance for Virginia LLC and trade name (DBA) registrations',
      'Name availability check on the SCC system, done with you',
      'EIN application assistance on the IRS website',
      'A first-year checklist: licenses, bank account, annual fee date',
      'A record folder you can hand to your banker or accountant',
    ],
    steps: [
      { title: 'Plan', text: 'A short call to collect your decisions and the details the forms ask for.' },
      { title: 'File', text: 'Cory helps you complete and submit the filings, using your choices and your wording.' },
      { title: 'Organize', text: 'You get your confirmations, a checklist and your first compliance dates.' },
    ],
    notIncluded: [
      'Advice on which entity type is right for you',
      'Writing an operating agreement or contracts',
      'Tax advice',
    ],
    bring: ['The business name you want', 'Owner names and addresses', 'A registered agent choice', 'A card for the SCC filing fee'],
    fees: 'State filing fees are paid by you to the Commonwealth. Cory’s fee is quoted before any work starts.',
    enabled: true,
    motion: 'stack',
  },
  {
    slug: 'administrative-support',
    name: 'Business Administrative Support',
    short: 'Admin support',
    icon: 'ph:folders',
    line: 'Records organized, forms completed with you, paper scanned and filed.',
    intro:
      'For the owner with a shoebox of paper and no time. Cory sorts, labels, scans and sets up a simple system you can keep up yourself.',
    includes: [
      'Document organization, paper and digital',
      'Form completion assistance, using the answers you provide',
      'Scanning and digitizing records',
      'A simple filing system and naming scheme',
      'A one-page list of what is missing and where to get it',
    ],
    steps: [
      { title: 'Sort', text: 'Cory goes through what you have and groups it.' },
      { title: 'Scan', text: 'Paper becomes searchable files in folders that make sense.' },
      { title: 'Hand back', text: 'You get the system, the originals and a short list of gaps.' },
    ],
    notIncluded: ['Bookkeeping or tax preparation', 'Deciding what a form should say', 'Storing your original documents'],
    fees: 'Quoted by the session after a quick look at what you have.',
    enabled: true,
    motion: 'stack',
  },
  {
    slug: 'fingerprinting',
    name: 'Fingerprinting',
    short: 'Fingerprinting',
    icon: 'ph:fingerprint',
    line: 'FD-258 ink fingerprint cards, rolled carefully and checked before you leave.',
    intro:
      'Ink fingerprints on the standard FD-258 card for licensing, employment and background checks that ask for a hard card. Evening appointments are available.',
    includes: [
      'Ink fingerprints on FD-258 cards',
      'Blank FD-258 cards available if your agency did not send one',
      'A second card on request',
      'ID check and the card’s personal details section completed with you',
    ],
    steps: [
      { title: 'Book', text: 'Pick a time. Bring the instructions your agency sent.' },
      { title: 'Roll', text: 'Cory rolls each finger and checks the prints for clarity.' },
      { title: 'Send', text: 'You leave with your card, ready to mail to your agency.' },
    ],
    notIncluded: ['Electronic (Live Scan) submission', 'Sending the card to the agency for you', 'The background check itself'],
    bring: ['A current government photo ID', 'Your agency’s instructions and any codes they gave you', 'The card they sent, if any'],
    fees: 'Priced per card. Ask when you book.',
    enabled: true,
    motion: 'checklist',
  },
  {
    slug: 'education-training',
    name: 'Education and Training',
    short: 'Classes',
    icon: 'ph:chalkboard-teacher',
    line: 'Classes and workshops for new business owners and future professionals.',
    intro:
      'Cory teaches what he has learned the practical way: how to keep a Virginia business in good standing, how to stay organized, and how to build a service business of your own.',
    includes: [
      'Workshops for new Virginia business owners',
      'Training for people entering the notary and administrative support fields',
      'In person in Richmond or online',
      'Group sessions for churches, nonprofits and community programs',
    ],
    steps: [
      { title: 'Ask', text: 'Tell Cory who the class is for and what they need to learn.' },
      { title: 'Plan', text: 'He proposes a format, length and date.' },
      { title: 'Learn', text: 'Plain-English teaching with checklists people keep.' },
    ],
    notIncluded: ['Advice about a specific person’s situation', 'Certification or licensing on behalf of any agency'],
    fees: 'Class schedule and pricing are being set. Ask Cory for the next date.',
    toConfirm: true,
    enabled: flags.education,
    motion: 'checklist',
  },
];

export const services = all.filter((s) => s.enabled);
export const getService = (slug: string) => services.find((s) => s.slug === slug);
