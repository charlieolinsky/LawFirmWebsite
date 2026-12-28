/**
 * Every fact the site repeats in more than one place lives here: phone numbers,
 * email, address, hours, links. Change a value once and every page, the /card
 * page, the vCard and the structured data for Google all update.
 *
 * Values marked `todo` still need the client's answer. They show on the draft
 * site as a yellow "To confirm" note and are listed by `npm run check:placeholders`.
 * When a value is confirmed, fix it and delete its `todo` line.
 */

export const site = {
  name: 'Olinsky Law Firm, P.C.',
  shortName: 'Olinsky Law Firm',
  url: 'https://olinskylawfirm.com',
  tagline: 'Real estate closings and estate planning on Staten Island',
  description:
    'Olinsky Law Firm, P.C. is a Staten Island law practice led by Michele Olinsky, Esq., representing buyers, sellers and lenders in New York real estate transactions and helping families with wills, trusts, powers of attorney and probate.',

  attorney: {
    name: 'Michele Olinsky, Esq.',
    shortName: 'Michele',
    admitted: ['New York', 'New Jersey'],
    education: 'J.D., New York Law School, 2017',
  },

  phone: {
    display: '(718) 586-1909',
    tel: '+17185861909',
  },

  // Number used by the "Text us" buttons.
  text: {
    display: '(718) 909-2311',
    sms: '+17189092311',
    todo: 'Text number: a new business text line (Quo) or Michele\'s cell? Using the cell from the current site for now. (Plan question 6)',
  },

  // Second number shown in contact details. Remove if a business text line replaces it.
  cell: {
    display: '(718) 909-2311',
    tel: '+17189092311',
  },

  email: {
    address: 'molinsky@olinskylawfirm.com',
    todo: 'Which email should the site show, molinsky@ or molinskylawfirm@? (Plan question 3)',
  },

  address: {
    street: '456 Arlene Street',
    city: 'Staten Island',
    region: 'NY',
    postalCode: '10314',
    country: 'US',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=456+Arlene+Street+Staten+Island+NY+10314',
  },

  hours: {
    display: 'Monday to Friday, 9:00 a.m. to 5:00 p.m.',
    // Used in structured data for Google.
    schema: ['Mo-Fr 09:00-17:00'],
    todo: 'Office hours: the old site had "M-F 9:00am - 5:00pm" commented out. Confirm.',
  },

  afterHours: {
    display: 'Evening and weekend appointments by arrangement.',
    todo: 'Should the site promise evening and weekend contact? (Plan question 8)',
  },

  serviceArea: {
    short: 'Staten Island, all of New York City, Long Island, Westchester and New Jersey',
    todo: 'Service area is taken from the current site. Confirm it is still right. (Plan question 8)',
  },

  // Google "Write a review" link, used by /review and /card.
  // Find it in Google Business Profile > "Ask for reviews".
  googleReviewUrl: '',
  googleReviewTodo: 'Paste the Google Business Profile "Ask for reviews" link.',

  social: {
    facebook: 'https://www.facebook.com/Michele-Olinsky-Esq-106081468221649/',
    instagram: 'https://www.instagram.com/michele.olinsky/',
    linkedin: 'https://www.linkedin.com/in/michele-olinsky-esq-16b29111/',
  },

  form: {
    // Web3Forms access key (free tier). Create it at web3forms.com with the inbox
    // that should receive inquiries; the key is safe to publish.
    web3formsKey: 'YOUR-WEB3FORMS-ACCESS-KEY',
    todo: 'Create the Web3Forms access key for the inbox that should receive requests (Michele\'s address for v1, info@ once the shared mailbox exists).',
  },

  analytics: {
    // Cloudflare Web Analytics token. Leave empty to load no analytics at all.
    cloudflareToken: '',
  },
} as const;

export const telHref = (tel: string) => `tel:${tel}`;
export const smsHref = (sms: string) => `sms:${sms}`;
export const mailHref = (address: string) => `mailto:${address}`;

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export const nav = [
  { label: 'Real Estate', href: '/real-estate/' },
  { label: 'Estate Planning', href: '/estate-planning/' },
  { label: 'Guides', href: '/guides/' },
  { label: 'About', href: '/about/' },
  { label: 'FAQ', href: '/faq/' },
];

/**
 * Options for "What can we help with?" on the consultation form. The `value` is what
 * appears in the email. Links like /contact/?topic=buying pre-select an option.
 */
export const helpTopics = [
  { key: 'buying', label: 'Buying a home or apartment', area: 'Real estate' },
  { key: 'selling', label: 'Selling a home or apartment', area: 'Real estate' },
  { key: 'co-op-condo', label: 'Co-op or condo purchase or sale', area: 'Real estate' },
  { key: 'short-sale', label: 'Short sale, foreclosure or bank-owned property', area: 'Real estate' },
  { key: 'commercial', label: 'Commercial property', area: 'Real estate' },
  { key: 'lender', label: 'Lender or bank representation', area: 'Real estate' },
  { key: 'litigation', label: 'Real estate dispute', area: 'Real estate' },
  { key: 'will', label: 'Will or trust', area: 'Estate planning' },
  { key: 'proxy-poa', label: 'Health care proxy or power of attorney', area: 'Estate planning' },
  { key: 'probate', label: 'Probate or estate administration', area: 'Estate planning' },
  { key: 'other', label: 'Something else', area: 'Other' },
] as const;

/** Review links show on the draft, and on the live site once the Google review link is set. */
export const showReviewLinks = () => DRAFT || Boolean(site.googleReviewUrl);

/** While true, every page shows a "draft" banner and yellow "To confirm" notes. Set to false at launch. */
export const DRAFT = true;
