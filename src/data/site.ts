export const site = {
  name: 'Stu 25',
  domain: 'stu25.com',
  url: 'https://stu25.com',
  phoneDisplay: '(323) 559-3526',
  phoneTel: '+13235593526',
  email: 'warren@stu25.com',
  hours: '9 AM–9 PM Pacific',
  area: 'Las Vegas Valley',
  homeBase: 'Summerlin / Las Vegas',
} as const

export const nav = [
  { href: '#fixes', label: 'Fixes' },
  { href: '#services', label: 'Web design' },
  { href: '#process', label: 'How we work' },
  { href: '#team', label: 'Team' },
  { href: '#vegas', label: 'Las Vegas' },
] as const

export const team = [
  {
    name: 'Warren Thompson',
    role: 'Head of Operations · Web & Tech',
    initials: 'WT',
    accent: 'amber' as const,
    bio: 'Leads web and tech for Stu 25: website rebuilds, live fixes, the preview link, and the systems that keep a local site fast, clear, and ready to book.',
  },
  {
    name: 'Kelly Thompson',
    role: 'Social Media & Video',
    initials: 'KT',
    accent: 'cyan' as const,
    bio: 'Supports the studio with social and video when a Las Vegas business wants that extra visibility after the website is doing its job.',
  },
  {
    name: 'Michelle Jacobs',
    role: 'Client Support & Operations',
    initials: 'MJ',
    accent: 'amber' as const,
    bio: 'Eight years with the team. Summerlin / Las Vegas local. Keeps website projects moving and clients supported from first call through launch.',
  },
] as const

export const webService = {
  kicker: 'Web Design, Rebuilds & Turnkey Fixes',
  title: 'A website that works as hard as your front door.',
  summary:
    'Modern websites for local Las Vegas businesses, plus fast repairs when the current site is broken. We send a preview link by end of day, charge nothing upfront, and hand the finished site off face to face.',
  deliverables: [
    'New websites and full redesigns built to convert visits into calls and bookings',
    'Repairs for expired SSL warnings, 404 pages, blank screens, and broken links',
    'Mobile layouts with tap-to-call, contact, and booking on the first screen',
    'Speed and structure fixes for outdated or slow local business sites',
    'A preview link you can click through before you commit',
    'Face-to-face handoff in the Las Vegas Valley',
  ],
  before: [
    'A browser warning, a blank page, or a 404 where the menu should be',
    'Broken links, and a phone number that is hard to find',
    'A desktop layout that collapses on a phone',
    'No preview, no local handoff, and money asked for upfront',
  ],
  after: [
    'A secure, working site with the offer and the next step up front',
    'Fast pages that read clearly and fit the phone',
    'A preview link sent by end of day, with no cost upfront',
    'A finished site handed off in person here in Las Vegas',
  ],
} as const

export const steps = [
  {
    n: '01',
    title: 'Send the site. Get a preview link by end of day',
    body: 'Share the current website, or tell us it will not load. We review the warnings, missing pages, and mobile problems, then send a working preview link by end of day.',
  },
  {
    n: '02',
    title: 'Meet in person here in Vegas, or hop on a quick call',
    body: 'Sit down with Warren and Kelly in the Las Vegas Valley, or jump on a short call. Walk the preview together. There is no cost upfront.',
  },
  {
    n: '03',
    title: 'Launch the fixed or rebuilt site',
    body: 'We launch the repaired or redesigned website and hand it off face to face when you want that. The family team stays reachable after the site is live.',
  },
] as const
