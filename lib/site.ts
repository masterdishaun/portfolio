export const site = {
  name: "Luxton Solicitors",
  short: "Luxton",
  tagline: "Counsel with conviction. Outcomes that endure.",
  phone: "020 7946 0321",
  phoneHref: "tel:+442079460321",
  email: "enquiries@luxtonsolicitors.co.uk",
  address: "12 Bedford Row, Holborn, London WC1R 4BU",
  sraNumber: "SRA No. 642 189",
  founded: 1998,
  socials: {
    linkedin: "https://www.linkedin.com/",
    x: "https://x.com/",
  },
};

export const navPrimary = [
  { label: "About", href: "/about" },
  { label: "Practice Areas", href: "/services" },
  { label: "Locations", href: "/locations" },
  { label: "Contact", href: "/contact" },
];

export type PracticeArea = {
  slug: string;
  title: string;
  short: string;
  description: string;
  bullets: string[];
  image: string;
};

export const practiceAreas: PracticeArea[] = [
  {
    slug: "family-law",
    title: "Family Law",
    short: "Separation, children, finances — handled with discretion.",
    description:
      "From divorce and financial settlements to child arrangements and pre-nuptial agreements, our family team guides you through sensitive matters with calm clarity and commercial realism.",
    bullets: ["Divorce & financial remedy", "Children Act proceedings", "Pre & post-nuptial agreements", "Civil partnerships", "International family disputes"],
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "corporate-commercial",
    title: "Corporate & Commercial",
    short: "M&A, investment, shareholder structures.",
    description:
      "We act for founders, funds and established companies on transactions, shareholder arrangements and day-to-day commercial contracts. Pragmatic counsel that keeps deals moving.",
    bullets: ["M&A and disposals", "Private equity & venture", "Shareholder agreements", "Commercial contracts", "Corporate governance"],
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "property-real-estate",
    title: "Property & Real Estate",
    short: "Residential, commercial, development.",
    description:
      "Acquisitions, disposals, lending, leasing and complex development work. Trusted by private clients and institutional developers across the UK.",
    bullets: ["Residential conveyancing", "Commercial leases", "Development & planning", "Secured lending", "Landlord & tenant disputes"],
    image:
      "https://images.unsplash.com/photo-1464146072230-91cabc968266?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "employment",
    title: "Employment",
    short: "For businesses and senior executives.",
    description:
      "From boardroom exits to tribunal defence, we advise on the full spectrum of employment issues — privately, promptly, and with commercial sensitivity.",
    bullets: ["Settlement agreements", "Tribunal claims", "Restrictive covenants", "TUPE & restructuring", "Whistleblowing & discrimination"],
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "dispute-resolution",
    title: "Dispute Resolution",
    short: "Commercial litigation & arbitration.",
    description:
      "A measured, strategic approach to resolving disputes — whether in the High Court, in arbitration, or through negotiated settlement. We pursue outcomes, not headlines.",
    bullets: ["Commercial litigation", "International arbitration", "Injunctive relief", "Contentious trusts & probate", "Mediation"],
    image:
      "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "immigration",
    title: "Immigration",
    short: "Business, investor and personal immigration.",
    description:
      "We advise HNW individuals, skilled professionals and sponsoring employers on UK visas, settlement and citizenship — with the rigour complex cases demand.",
    bullets: ["Skilled Worker & Sponsor Licence", "Global Talent & Innovator", "Investor & HNW routes", "Settlement & naturalisation", "Appeals & judicial review"],
    image:
      "https://images.unsplash.com/photo-1473163928189-364b2c4e1135?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "wills-probate",
    title: "Wills, Trusts & Probate",
    short: "Protecting wealth across generations.",
    description:
      "Thoughtful estate planning, trust structures and probate administration — crafted to preserve legacies and protect the people who matter most.",
    bullets: ["Wills & lasting powers of attorney", "Trust creation & administration", "Probate & estate administration", "Inheritance tax planning", "Contentious probate"],
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1600&q=80",
  },
];

export const stats = [
  { n: "27", label: "Years in practice" },
  { n: "£1.4bn", label: "In transactional value" },
  { n: "96%", label: "Case success rate" },
  { n: "42", label: "Solicitors & counsel" },
];

export const people = [
  { name: "Charlotte Ashworth KC", role: "Managing Partner", area: "Commercial Litigation", image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=900&q=80" },
  { name: "James Okonkwo", role: "Partner", area: "Corporate & M&A", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80" },
  { name: "Priya Raman", role: "Partner", area: "Family Law", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=80" },
  { name: "Edward Lyall", role: "Partner", area: "Property & Development", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80" },
  { name: "Sofia Marchetti", role: "Senior Associate", area: "Employment", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80" },
  { name: "Daniel Foster", role: "Senior Associate", area: "Immigration", image: "https://images.unsplash.com/photo-1557862921-37829c790f19?auto=format&fit=crop&w=900&q=80" },
];

export const offices = [
  {
    city: "London",
    address: "12 Bedford Row, Holborn, London WC1R 4BU",
    phone: "020 7946 0321",
    email: "london@luxtonsolicitors.co.uk",
    hours: "Mon–Fri, 8:30am – 6:30pm",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1600&q=80",
  },
  {
    city: "Manchester",
    address: "King Street Chambers, 38 King Street, Manchester M2 6BA",
    phone: "0161 509 4410",
    email: "manchester@luxtonsolicitors.co.uk",
    hours: "Mon–Fri, 9:00am – 6:00pm",
    image: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?auto=format&fit=crop&w=1600&q=80",
  },
  {
    city: "Birmingham",
    address: "One Colmore Square, Birmingham B4 6AJ",
    phone: "0121 345 2209",
    email: "birmingham@luxtonsolicitors.co.uk",
    hours: "Mon–Fri, 9:00am – 6:00pm",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1600&q=80",
  },
];

export const testimonials = [
  {
    quote:
      "Luxton handled a multi-jurisdictional shareholder dispute with a discretion and rigour that changed the trajectory of our business. They are exceptional.",
    name: "Eleanor Whitaker",
    role: "CEO, Whitaker Partners",
  },
  {
    quote:
      "Clear, calm and commercially sharp. Charlotte's team delivered an outcome three firms told us was impossible.",
    name: "Marcus Delaney",
    role: "Founder, Delaney Capital",
  },
  {
    quote:
      "They guided our family through the most difficult chapter of our lives with extraordinary care. I could not recommend them more highly.",
    name: "Isabella Hart",
    role: "Private Client",
  },
  {
    quote:
      "A City-grade practice that still answers the phone. Luxton is our first call for anything that really matters.",
    name: "Rohan Mehta",
    role: "COO, Ardent Logistics",
  },
];

export const accreditations = [
  "The Legal 500",
  "Chambers UK",
  "Lexcel",
  "Law Society",
  "SRA Regulated",
  "ISO 27001",
];
