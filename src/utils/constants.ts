export const SITE = {
  name: 'MyMetaAds',
  tagline: 'We Turn Ad Spend Into Predictable Revenue',
  description: 'Premium Meta Ads agency specializing in scaling businesses through high-ROAS Facebook and Instagram advertising.',
  email: 'hello@mymetaads.com',
}

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Results', href: '#results' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
  { label: 'News', href: '/news' },
]

export const STATS = [
  { value: 50, suffix: '+', label: 'Clients Served', prefix: '' },
  { value: 10, suffix: 'M+', label: 'Ad Spend Managed', prefix: '$' },
  { value: 8, suffix: '+', label: 'Years Experience', prefix: '' },
  { value: 500, suffix: '%', label: 'Average ROAS', prefix: '' },
]

export const PROCESS_STEPS = [
  { step: 1, title: 'Research', description: 'Deep-dive into your market, audience, and competitors to uncover high-conversion opportunities.' },
  { step: 2, title: 'Creative Strategy', description: 'Data-driven creative concepts designed to stop the scroll and drive action.' },
  { step: 3, title: 'Campaign Launch', description: 'Precision-targeted campaigns with optimized bidding and placement strategies.' },
  { step: 4, title: 'Optimization', description: 'Daily monitoring, A/B testing, and iterative improvements based on real-time data.' },
  { step: 5, title: 'Scaling', description: 'Systematic scale-up of winning campaigns while maintaining ROAS targets.' },
]

export const RESULTS = [
  { value: 5, suffix: 'M+', label: 'Revenue Generated', prefix: '$' },
  { value: 8.4, suffix: 'x', label: 'Avg. ROAS Achieved', prefix: '' },
  { value: 15000, suffix: '+', label: 'Leads Generated', prefix: '' },
  { value: 340, suffix: '%', label: 'Avg. Conversion Improvement', prefix: '' },
]

export interface Testimonial {
  type: 'text' | 'video'
  name: string
  title: string
  quote: string
  avatar: string
  before: string
  after: string
  gradient?: string
}

export const FEATURED_TESTIMONIAL: Testimonial = {
  type: 'video',
  name: 'Marcus Johnson',
  title: 'Founder, FitPro Studios',
  quote: 'The level of strategic thinking and creative execution is unmatched. We booked 47% more discovery calls in the first month alone. Our ROAS went from 2.1x to 8.4x.',
  avatar: 'MJ',
  before: '2.1x ROAS',
  after: '8.4x ROAS',
  gradient: 'from-accent to-accent-purple',
}

export const TESTIMONIALS: Testimonial[] = [
  {
    type: 'text',
    name: 'Sarah Chen',
    title: 'CEO, Bloom Cosmetics',
    quote: 'They transformed our Meta Ads from a cost center into our highest-converting channel.',
    avatar: 'SC',
    before: '2.1x ROAS',
    after: '8.4x ROAS',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    type: 'video',
    name: 'Emily Rodriguez',
    title: 'CMO, Luxe Home Decor',
    quote: 'Finally, an agency that understands both the art and science of Meta advertising. Our CPA dropped by 62%.',
    avatar: 'ER',
    before: '$87 CPA',
    after: '$33 CPA',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    type: 'text',
    name: 'David Kim',
    title: 'Director, TechFlow SaaS',
    quote: 'They don\'t just run ads — they build systems. Our pipeline grew 5x with a 12.3x ROAS.',
    avatar: 'DK',
    before: '2.8x ROAS',
    after: '12.3x ROAS',
    gradient: 'from-blue-600 to-indigo-600',
  },
  {
    type: 'video',
    name: 'Jessica Patel',
    title: 'Owner, Moda Boutique',
    quote: 'Our brand awareness skyrocketed and sales followed. Best agency decision we ever made.',
    avatar: 'JP',
    before: '$45k Revenue',
    after: '$280k Revenue',
    gradient: 'from-cyan-500 to-teal-500',
  },
  {
    type: 'text',
    name: 'Alex Thompson',
    title: 'CEO, Thrive Health',
    quote: 'They took our Meta Ads from bleeding cash to printing money. 6-figure months became the norm.',
    avatar: 'AT',
    before: '1.2x ROAS',
    after: '7.8x ROAS',
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    type: 'video',
    name: 'Rachel Kim',
    title: 'Founder, Glow Beauty',
    quote: 'The creative alone is worth the investment. We went from 10 leads/week to 200+.',
    avatar: 'RK',
    before: '10 Leads/wk',
    after: '200+ Leads/wk',
    gradient: 'from-rose-500 to-orange-500',
  },
]
