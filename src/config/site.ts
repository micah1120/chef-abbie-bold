import { env } from '@/env'

export const siteConfig = {
  name: 'Chef Abbie',
  tagline: 'Private chef & intimate catering',
  fullName: 'Chef Abigail Serbins',
  description:
    'Private dining and intimate catering across the San Francisco Bay Area, cooked with classical technique and a mother\'s heart.',
  email: 'hello@chefabbie.com',
  address: 'San Francisco Bay Area',
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Food', href: '/food' },
    { label: 'Media', href: '/media' },
    { label: 'Events', href: '/events' },
    { label: 'Book Chef', href: '/contact' },
  ],
  social: {
    instagram: 'https://www.instagram.com/chefmarieabigail/',
    facebook: 'https://www.facebook.com/abigail.greenberg.7',
  },
  appName: env.appName,
} as const

export type SiteNavItem = (typeof siteConfig.nav)[number]
