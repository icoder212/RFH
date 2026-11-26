import {
  Ban,
  BookOpen,
  Eye,
  FileText,
  GraduationCap,
  HandHeart,
  Handshake,
  House,
  Lock,
  MessageCircleHeart,
  Scale,
  Sprout,
  Users,
  Utensils,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

export interface Item {
  icon: LucideIcon
  title: string
  text: string
}

/** What the founder can realistically help with. Keep this honest. */
export const helpAreas: Item[] = [
  {
    icon: MessageCircleHeart,
    title: 'Someone to talk to',
    text: 'A friendly, non-judgemental ear when things feel too much, and help to work out a next step.',
  },
  {
    icon: Utensils,
    title: 'Food & essentials',
    text: 'Finding food banks, community pantries and local schemes, and practical help with essentials where possible.',
  },
  {
    icon: Wallet,
    title: 'Money & bills',
    text: 'Checking what support you might be missing, and getting you to free, expert debt and benefits advice.',
  },
  {
    icon: FileText,
    title: 'Forms & letters',
    text: 'Help to understand confusing letters and forms, and to find the right person to contact.',
  },
  {
    icon: GraduationCap,
    title: 'Student life',
    text: 'Hardship funds, student finance, feeling isolated or overwhelmed: help finding your way through it.',
  },
  {
    icon: House,
    title: 'Housing worries',
    text: 'If you are worried about rent, repairs or losing your home, I can help you reach the right advice quickly.',
  },
]

export const steps = [
  {
    title: 'You get in touch',
    text: 'Send me a message from the Contact page. Share as much or as little as you like. You can use a first name only.',
  },
  {
    title: 'I listen, and we make a plan',
    text: `I'll read your message personally and reply. Together we'll work out what would help most.`,
  },
  {
    title: 'Help, or the right connection',
    text: `Where I can help directly, I will. Where I can't, I'll try to connect you with a trusted helper or organisation that can.`,
  },
]

export const promises: Item[] = [
  {
    icon: Ban,
    title: 'Never any money',
    text: `I will never ask you for money, bank details, PINs or passwords. Not now, not ever. This is free, with no catch.`,
  },
  {
    icon: Lock,
    title: 'Your privacy comes first',
    text: 'Your details are only used to help you. They are never sold, and never shared without your permission, except in an emergency.',
  },
  {
    icon: HandHeart,
    title: 'No judgement',
    text: `Hard times can happen to anyone. You won't be judged for asking, however big or small it feels.`,
  },
  {
    icon: Scale,
    title: 'Honest about limits',
    text: `I'll always be clear about what I can and can't do, and I won't make promises I can't keep.`,
  },
  {
    icon: Eye,
    title: 'Independent',
    text: 'Not part of any charity, company, political party or religious group. No hidden agenda, just help.',
  },
  {
    icon: Sprout,
    title: 'You stay in control',
    text: 'Nothing happens without your agreement. You can stop at any time, and ask me to delete your details.',
  },
]

export const audiences = [
  'People struggling with the cost of everyday living',
  'Students facing money worries or feeling alone',
  'Families going through a difficult patch',
  'Older people who need a hand or a friendly voice',
  'Anyone who feels they have nowhere else to turn',
  'Anyone worried about a friend, neighbour or relative',
]

export const waysToConnect: (Item & { to: string; cta: string })[] = [
  {
    icon: HandHeart,
    title: 'I need some help',
    text: 'Tell me what is going on. I will reply personally and we can work out the next step together.',
    to: '/get-help',
    cta: 'Ask for help',
  },
  {
    icon: Users,
    title: `I'm worried about someone`,
    text: 'Know someone who is struggling but might not reach out? You can get in touch on their behalf.',
    to: '/refer',
    cta: 'Refer someone',
  },
  {
    icon: Handshake,
    title: `I'd like to help`,
    text: 'Offer your time, skills or spare items, and stay anonymous to the person you help if you prefer.',
    to: '/offer-help',
    cta: 'Offer help',
  },
]

export const guidesTeaser: Item = {
  icon: BookOpen,
  title: 'Guides & blog',
  text: 'Plain-English guides on where to find help in the UK, kept up to date.',
}
