// Content for the generic action dialog (live rooms, resources, mentorship, study lounge).
export const ACTIONS = {
  liveRoom: {
    icon: 'meeting_room', title: 'Join a live room', subtitle: 'Reserve a seat – we will remind you 10 minutes before it starts.',
    confirm: 'Reserve my seat',
    options: [
      { id: 'l1', label: 'System Design Whiteboarding: Scalable Chat Apps', meta: 'Today · 8:00 PM EST · 128 seats left' },
      { id: 'l2', label: 'Building Production LLMs from Scratch (Cohort #4)', meta: 'Live now · Dr. Elena Vance' },
      { id: 'l3', label: 'Figma Micro-Interactions Studio', meta: 'Tomorrow · 6:30 PM EST' },
    ],
    done: (o) => ({ title: 'Seat reserved', body: o.label }),
  },
  resources: {
    icon: 'download', title: 'Free resource library', subtitle: '450+ cheat sheets, repos and PDFs – a few popular picks:',
    confirm: 'Download',
    options: [
      { id: 'r1', label: 'Top 100 System Design Questions', meta: 'PDF · 4.2 MB' },
      { id: 'r2', label: 'Python Data Science Cheat Sheet', meta: 'Notion template' },
      { id: 'r3', label: 'React Hooks Field Guide', meta: 'PDF · 1.8 MB' },
      { id: 'r4', label: 'SQL Window Functions Pack', meta: 'PDF · 2.4 MB' },
    ],
    done: (o) => ({ title: 'Added to your library', body: o.label }),
  },
  mentor: {
    icon: 'calendar_month', title: 'Book a 30-min strategy call', subtitle: 'Pick a slot with Siddharth Kumar, Staff Engineer.',
    confirm: 'Confirm booking',
    options: [
      { id: 'm1', label: 'Tue · 10:00 AM', meta: '30 min · Video call' },
      { id: 'm2', label: 'Wed · 4:30 PM', meta: '30 min · Video call' },
      { id: 'm3', label: 'Fri · 12:00 PM', meta: '30 min · Video call' },
    ],
    done: (o) => ({ title: 'Call booked', body: `${o.label} with Siddharth Kumar` }),
  },
  lounge: {
    icon: 'group_add', title: 'Join a study lounge', subtitle: 'Drop into a focused peer room.',
    confirm: 'Join room',
    options: [
      { id: 's1', label: 'Google SDE Interview Prep', meta: '142 online · Trending' },
      { id: 's2', label: 'Python & Data Structures', meta: '86 online' },
      { id: 's3', label: 'UX Case Study Critique', meta: '41 online' },
    ],
    done: (o) => ({ title: 'You joined the lounge', body: o.label }),
  },
};

export const PLANS = {
  explorer: { name: 'Explorer', monthly: 0, annual: 0, perks: ['Access to 100+ free introductory courses', 'Community access'], cta: 'Create free account', done: 'Welcome aboard! Your Explorer account is ready.' },
  pro: { name: 'Pro Scholar', monthly: 29, annual: 19, perks: ['Unlimited access to 1,200+ courses & bootcamps', 'Verified certificates', '24/7 AI Doubt Solver'], cta: 'Start 14-day free trial', done: 'Your 14-day Pro Scholar trial has started.' },
  accelerator: { name: 'Career Accelerator', monthly: 69, annual: 49, perks: ['Everything in Pro', '1-on-1 mentor calls', 'Resume & portfolio reviews'], cta: 'Submit application', done: 'Application received – a career advisor will reach out within 2 business days.' },
};

export const INFO_PAGES = {
  'teach-on-eduverse': 'Apply as Mentor',
  'instructor-portal': 'Creator Portal',
  'teaching-standards': 'Teaching Guidelines',
  'privacy-policy': 'Privacy Policy',
  'terms-of-service': 'Terms of Service',
  'cookie-settings': 'Cookie Settings',
  security: 'Security',
};
