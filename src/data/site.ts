export const site = {
  name: 'Stu 25',
  domain: 'stu25.com',
  url: 'https://stu25.com',
  phoneDisplay: '(323) 559-3526',
  phoneTel: '+13235593526',
  email: 'warren@stu25.com',
  calendly: 'https://calendly.com/stu25/member-portal',
  hours: '9 AM–9 PM Pacific',
  area: 'Las Vegas Valley',
  homeBase: 'Summerlin / Las Vegas',
} as const

export const nav = [
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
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
    bio: 'Leads web and tech for Stu 25: the builds, the live previews, and the systems that keep a local site fast, clear, and ready to book.',
  },
  {
    name: 'Kelly Thompson',
    role: 'Social Media & Video',
    initials: 'KT',
    accent: 'cyan' as const,
    bio: 'Leads social and video: short-form clips, brand storytelling, and the steady local presence that keeps a Vegas business visible.',
  },
  {
    name: 'Michelle Jacobs',
    role: 'Client Support & Operations',
    initials: 'MJ',
    accent: 'amber' as const,
    bio: 'Eight years with the team. Summerlin / Las Vegas local. Keeps projects moving and clients supported from first call through launch.',
  },
] as const

export type ServiceId = 'web' | 'social'

export const services: Record<
  ServiceId,
  {
    id: ServiceId
    kicker: string
    title: string
    summary: string
    deliverables: string[]
    before: string[]
    after: string[]
  }
> = {
  web: {
    id: 'web',
    kicker: 'Web Design & Turnkey Fixes',
    title: 'A site that works as hard as your front door.',
    summary:
      'Modern, high-converting websites for local Las Vegas businesses. We fix outdated, slow, or broken sites fast, show a working preview first, and hand the finished site off in person. No-fluff local partnership — you see the work before you commit.',
    deliverables: [
      'Mobile-first pages built to convert visits into calls and bookings',
      'Clear tap-to-call, contact, and booking paths on every key screen',
      'Speed, layout, and structure fixes for outdated or broken sites',
      'A live working preview you can click through before launch',
      'Turnkey delivery with an in-person Las Vegas handoff',
      'Zero upfront risk: review the preview, then decide',
    ],
    before: [
      'A template that looks years behind the business',
      'Slow on a phone, with the offer buried below the fold',
      'Phone number and next step hard to find',
      'No preview, no local handoff, no clear owner of the work',
    ],
    after: [
      'A sharp first screen that states what you do and where',
      'Fast, readable pages with tap-to-call and booking up front',
      'A live preview you review with the team before launch',
      'A turnkey site handed off in person here in Las Vegas',
    ],
  },
  social: {
    id: 'social',
    kicker: 'Social Media & Video Production',
    title: 'Turn Vegas scrolls and foot traffic into booked customers.',
    summary:
      'Short-form vertical video, Instagram and Facebook growth, and brand storytelling built for local visibility. Consistent presence that helps people who already walk and scroll the Valley actually find you, remember you, and book.',
    deliverables: [
      'Short-form vertical video for Reels, Stories, and feed placements',
      'Instagram and Facebook presence aimed at local discovery',
      'Brand storytelling that sounds like the real business',
      'A consistent posting rhythm for ongoing local visibility',
      'Clips and captions that point people toward a visit or booking',
      'A local partner who can shoot, edit, and stay in the conversation',
    ],
    before: [
      'A quiet feed with no posting rhythm',
      'Stock visuals that could belong to any city',
      'No local story, no face, no reason to stop scrolling',
      'Followers with nowhere clear to go next',
    ],
    after: [
      'Vertical clips of the real place, people, and offer',
      'A consistent local presence on Instagram and Facebook',
      'Storytelling that feels like Las Vegas, not a stock library',
      'A clear path from the feed to a call, visit, or booking',
    ],
  },
}

export const steps = [
  {
    n: '01',
    title: 'We audit & build a live preview',
    body: 'We look at the current site or social presence, then build a working preview you can actually click through. You see the direction before anything goes live.',
  },
  {
    n: '02',
    title: 'Meet in person here in Vegas, or hop on a quick call',
    body: 'Sit down with the family team in the Las Vegas Valley, or jump on a short call. We walk the preview together and lock the next move.',
  },
  {
    n: '03',
    title: 'Launch & grow',
    body: 'We launch the turnkey site, keep social and video moving, and stay reachable. Local partnership after the handoff, with no vanishing freelancer act.',
  },
] as const
