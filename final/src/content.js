// Every fact on the site, from the 2026 company profile. Never add a figure, quote or price that a client has not confirmed.

export const email = 'support@nexussolution.cloud';

export const nav = [['/services', 'Services'], ['/work', 'Work'], ['/contractor-growth-engine', 'Contractors'], ['/about', 'About']];

export const services = [
  {
    slug: 'build', name: 'Build', title: 'Software that runs your business',
    text: 'Custom operations systems and client portals, internal tools, websites and web apps, and our own SaaS products.',
    image: 'final-build.jpg', alt: 'A system made of blocks: jobs, clients, diary, stock and reports. The last block, invoices, drops into place',
    list: 'What we build',
    items: [
      ['Operations systems', 'One place for the work your team does every day, instead of separate sheets and messages.'],
      ['Client portals', 'Your clients log in to apply, send documents and see where things stand.'],
      ['Internal tools', 'Small, focused tools for the jobs that ready-made software does not fit.'],
      ['Websites and web apps', 'From a first website to a full listing site or booking system.'],
      ['Our own SaaS products', 'Software that we design, build and run ourselves.'],
    ],
    work: ['luhambo-students', 'collfin-group'],
  },
  {
    slug: 'automate', name: 'Automate', title: 'AI that takes work off your team',
    text: 'AI agents for customer service and bookings, automated workflows, admin and document handling, CRM setup and integrations.',
    image: 'final-automate.jpg', alt: 'At 21:14 the office is closed. A customer asks for Thursday and gets a booking for 10:00',
    list: 'What we automate',
    items: [
      ['Customer service', 'AI agents answer common questions, including after hours.'],
      ['Bookings', 'AI agents offer a time and put the appointment in the diary.'],
      ['Workflows', 'One step starts the next, so nobody has to remember to pass it on.'],
      ['Admin and documents', 'Details are read, filed and sent to the right place without retyping.'],
      ['CRM and integrations', 'We set up your CRM and connect it to the tools you already use.'],
    ],
    work: ['the-specialists', 'cupboard-warehouse'],
  },
  {
    slug: 'grow', name: 'Grow', title: 'Marketing and sales systems',
    text: 'Sales funnels and lead generation, Google and Meta ads, SEO and AI-search optimisation, social media, content and creatives.',
    image: 'final-grow.jpg', alt: 'A search for a plumber nearby, with your business as the first result',
    list: 'How we bring in customers',
    items: [
      ['Sales funnels and leads', 'A clear path from first click to enquiry, with follow-up built in.'],
      ['Google and Meta ads', 'Paid ads that reach people who need what you sell.'],
      ['SEO and AI search', 'Your business is easier to find on Google and in AI answers.'],
      ['Social media', 'Your pages planned, posted and looked after.'],
      ['Content and creatives', 'The words, pictures and designs that your ads and pages need.'],
    ],
    work: ['the-specialists', 'cupboard-warehouse', 'jacana-river-lodge'],
  },
];

// The first result is the one shown largest. A result without a figure gets a tick.
export const clients = [
  {
    slug: 'luhambo-students', name: 'Luhambo Students', colour: '#f5c519', logo: 'logo-luhambo.jpg',
    text: 'Operations system, website and socials for student accommodation in Mpumalanga.',
    shot: ['shot-luhambo.jpg', 1469, 707], alt: "The Luhambo Students admin portal: a dashboard with today's applications, a calendar and pending tasks",
    results: [['4,000+', 'Applications processed'], ['1,000+', 'Daily users on the system'], ['20+', 'Months live and running']],
    work: ['Operations system', 'Website', 'Socials'], services: ['build', 'grow'],
  },
  {
    slug: 'the-specialists', name: 'The Specialists', colour: '#251b63', logo: 'logo-specialists.jpg',
    text: 'Contractor Growth Engine for cleaning, pest control and hygiene.',
    shot: ['shot-specialists.jpg', 1469, 556], alt: 'The Specialists website: professional cleaning services with a quote request form',
    results: [['37', 'Booked appointments in the first 3 months'], ['1,200', 'Website clicks in 3 months, up from 55'], ['87', 'Form submissions']],
    work: ['Contractor Growth Engine', '40+ page website', 'Database reactivation'], services: ['automate', 'grow'],
  },
  {
    slug: 'cupboard-warehouse', name: 'Cupboard Warehouse', colour: '#245230', logo: 'logo-cupboardwarehouse.jpg', phone: true,
    text: 'Contractor Growth Engine for a kitchen and cabinet studio.',
    shot: ['shot-cupboard.jpg', 398, 676], alt: 'The Cupboard Warehouse website on a phone: kitchen renovations in Nelspruit and Mbombela',
    results: [['+150%', 'Google Business Profile traffic'], ['97', 'Website clicks in month one'], ['5', 'Booked appointments in the first 30 days']],
    work: ['Contractor Growth Engine', 'Mobile-first website'], services: ['automate', 'grow'],
  },
  {
    slug: 'collfin-group', name: 'Collfin Group', colour: '#15506d', logo: 'logo-collfin.jpg',
    text: 'Revamped their landing page into a full property listing website.',
    shot: ['shot-collfin.jpg', 1469, 707], alt: 'The Collfin Group property website',
    results: [[null, 'Property listing website'], [null, 'SEO'], [null, 'Online reputation management']],
    services: ['build', 'grow'],
  },
  {
    slug: 'jacana-river-lodge', name: 'Jacana River Lodge', colour: '#9a4823', logo: 'logo-jacana.jpg',
    text: 'Digital growth and marketing for a five-star safari lodge.',
    shot: ['shot-jacana.jpg', 1469, 709], alt: 'The Jacana River Lodge website: private safari lodge in Mpumalanga',
    results: [[null, 'Hospitality website'], [null, 'Digital growth'], [null, 'Marketing']],
    services: ['grow', 'build'],
  },
];

export const steps = [
  ['Discovery', "We learn how your business works and where it's held back."],
  ['Plan', 'We design the system around your goals and processes.'],
  ['Build', 'Our team builds, connects and tests everything.'],
  ['Launch', 'We go live and train your team to use it.'],
  ['Support and improve', 'Ongoing support, maintenance and new features as your business grows.'],
];

// The two directors come first.
export const team = [
  ['Nkosana Mpinga', 'Director, client acquisition and marketing'],
  ['Moketsi Jayson (MJ) Mokoena', 'Director, operations and technical'],
  ['Diako Msibi', 'Social media and ads manager'],
  ['Kabelo Bopape', 'Creative and content manager'],
  ['Wandile Mvula', 'Backend developer'],
  ['Kamogelo Shaquan Legae', 'Full-Stack AI Engineer'],
  ['Olerato Phafane', 'Full-Stack Developer'],
  ['Lesedi Ndaba', 'SEO specialist and client manager'],
];

// Title, description and address of a page, for browsers and search engines
export const site = 'https://nexussolution.cloud';
export const head = (title, description, path) => ({
  meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:url', content: site + path }],
  links: [{ rel: 'canonical', href: site + path }],
});
