export interface NavItem {
  label: string
  to: string
}

export const mainNav: NavItem[] = [
  { label: 'Get help', to: '/get-help' },
  { label: 'Refer someone', to: '/refer' },
  { label: 'Offer help', to: '/offer-help' },
  { label: 'Resources', to: '/resources' },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
]

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: 'Get support',
    items: [
      { label: 'Ask for help', to: '/get-help' },
      { label: 'UK support directory', to: '/resources' },
      { label: 'Urgent help', to: '/resources#urgent' },
      { label: 'Guides & blog', to: '/blog' },
    ],
  },
  {
    title: 'Get involved',
    items: [
      { label: 'Worried about someone?', to: '/refer' },
      { label: 'Offer your help', to: '/offer-help' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Trust & safety',
    items: [
      { label: 'About', to: '/about' },
      { label: 'Staying safe', to: '/staying-safe' },
      { label: 'Privacy notice', to: '/privacy' },
      { label: 'Terms & disclaimer', to: '/terms' },
      { label: 'Cookies', to: '/cookies' },
      { label: 'Accessibility', to: '/accessibility' },
    ],
  },
]
