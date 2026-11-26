import {
  GraduationCap,
  HandHeart,
  HeartPulse,
  House,
  ShieldAlert,
  ShieldCheck,
  Siren,
  Users,
  Utensils,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

/**
 * UK support directory.
 *
 * IMPORTANT: Wrong details on a page like this can harm someone.
 * Re-check every entry against the organisation's official website at least every 3 months,
 * and update RESOURCES_LAST_CHECKED when you do.
 */
export const RESOURCES_LAST_CHECKED = '23 November 2026'

export interface Phone {
  number: string
  label?: string
}

export interface Resource {
  name: string
  description: string
  phones?: Phone[]
  /** e.g. "Text SHOUT to 85258" */
  text?: string
  url?: string
  hours?: string
  coverage: string
}

export interface ResourceCategory {
  id: string
  title: string
  intro: string
  icon: LucideIcon
  resources: Resource[]
}

export const resourceCategories: ResourceCategory[] = [
  {
    id: 'urgent',
    title: 'Urgent help',
    intro: 'If you or someone else is in danger, or you need to talk to someone right now.',
    icon: Siren,
    resources: [
      {
        name: 'Emergency services',
        description:
          'Police, ambulance, fire or coastguard, when a life is at risk or someone is in immediate danger. If you can’t speak, call 999 from a mobile, listen, and press 55 when asked, and the call will be put through to the police.',
        phones: [{ number: '999' }, { number: '112', label: 'also works' }],
        hours: '24/7',
        coverage: 'UK',
      },
      {
        name: 'emergencySMS (if you are deaf or can’t speak)',
        description:
          'Lets you text 999. You must register first, so do it now before you need it: text "register" to 999, then reply "yes".',
        url: 'https://www.relayuk.bt.com/how-to-use-relay-uk/contact-999-using-relay-uk.html',
        hours: '24/7',
        coverage: 'UK',
      },
      {
        name: 'Samaritans',
        description: 'Talk to someone about anything that’s troubling you, without judgement. Free from any phone.',
        phones: [{ number: '116 123' }, { number: '0808 164 0123', label: 'Welsh language' }],
        url: 'https://www.samaritans.org/how-we-can-help/contact-samaritan/',
        hours: '24/7',
        coverage: 'UK & Ireland',
      },
      {
        name: 'Shout',
        description: 'Free, confidential text support if you’re struggling to cope and would rather not talk.',
        text: 'Text SHOUT to 85258',
        url: 'https://giveusashout.org',
        hours: '24/7',
        coverage: 'UK',
      },
      {
        name: 'NHS 111',
        description:
          'Urgent medical help or advice that isn’t life-threatening, including urgent mental health support (choose the mental health option).',
        phones: [{ number: '111' }, { number: '18001 111', label: 'text relay' }],
        url: 'https://111.nhs.uk',
        hours: '24/7',
        coverage: 'England (NHS 24 on 111 in Scotland, NHS 111 Wales)',
      },
      {
        name: 'Police non-emergency',
        description: 'To report a crime or concern that isn’t an emergency.',
        phones: [{ number: '101' }, { number: '18001 101', label: 'textphone' }],
        url: 'https://www.police.uk',
        hours: '24/7',
        coverage: 'UK',
      },
    ],
  },
  {
    id: 'money',
    title: 'Money, bills & benefits',
    intro: 'Free, expert, confidential advice. You never need to pay for debt or benefits help.',
    icon: Wallet,
    resources: [
      {
        name: 'Citizens Advice',
        description:
          'Free, independent advice on benefits, debt, work, housing, consumer problems and more, online, by phone or in person.',
        phones: [
          { number: '0800 144 8848', label: 'England' },
          { number: '0800 702 2020', label: 'Wales' },
          { number: '0800 028 1456', label: 'Scotland' },
        ],
        url: 'https://www.citizensadvice.org.uk',
        hours: 'England: Mon–Fri 9am–5pm',
        coverage: 'UK',
      },
      {
        name: 'StepChange Debt Charity',
        description: 'Free debt advice and practical solutions, whatever your situation.',
        phones: [{ number: '0800 138 1111' }],
        url: 'https://www.stepchange.org',
        hours: 'Mon–Fri 8am–8pm, Sat 9am–2pm',
        coverage: 'UK',
      },
      {
        name: 'National Debtline',
        description: 'Free, confidential and independent debt advice by phone and online.',
        phones: [{ number: '0808 808 4000' }],
        url: 'https://nationaldebtline.org',
        hours: 'Mon–Fri 9am–8pm, Sat 9:30am–1pm',
        coverage: 'England, Wales & Scotland',
      },
      {
        name: 'MoneyHelper',
        description: 'Free, impartial money guidance, backed by the government. Budgeting tools, guides and webchat.',
        url: 'https://www.moneyhelper.org.uk',
        coverage: 'UK',
      },
      {
        name: 'Turn2us benefits calculator & grants search',
        description: 'Check which benefits you could get in about 10 minutes, and search for charitable grants.',
        url: 'https://benefits-calculator.turn2us.org.uk',
        coverage: 'UK',
      },
      {
        name: 'entitledto',
        description: 'Another free, anonymous benefits calculator, useful for checking Universal Credit and more.',
        url: 'https://www.entitledto.co.uk',
        coverage: 'UK',
      },
      {
        name: 'Universal Credit helpline',
        description: 'For questions about an existing Universal Credit claim.',
        phones: [{ number: '0800 328 5644' }, { number: '0800 328 1744', label: 'Welsh language' }],
        url: 'https://www.gov.uk/universal-credit/contact-universal-credit',
        hours: 'Mon–Fri 8am–6pm',
        coverage: 'England, Scotland & Wales',
      },
      {
        name: 'Help from your local council',
        description:
          'If you can’t afford essentials like food, energy or housing costs, your council may be able to help. In England this is the Crisis and Resilience Fund, in Scotland the Scottish Welfare Fund, and in Wales the Discretionary Assistance Fund.',
        url: 'https://www.gov.uk/cost-living-help-local-council',
        coverage: 'Varies by nation',
      },
      {
        name: 'Warm Home Discount',
        description:
          'A £150 discount on your electricity bill each winter for many people on certain benefits. Often applied automatically.',
        url: 'https://www.gov.uk/the-warm-home-discount-scheme',
        coverage: 'England, Wales & Scotland',
      },
    ],
  },
  {
    id: 'food',
    title: 'Food & essentials',
    intro: 'Nobody should go hungry. Here’s where to find emergency food and ongoing help.',
    icon: Utensils,
    resources: [
      {
        name: 'Trussell: Help through Hardship helpline',
        description:
          'Free, confidential advice if you can’t afford essentials, and help getting a referral to a food bank in the Trussell network.',
        phones: [{ number: '0808 208 2138' }],
        url: 'https://www.trussell.org.uk/emergency-food/get-a-food-voucher',
        hours: 'Mon–Fri 9am–5pm',
        coverage: 'England & Wales',
      },
      {
        name: 'Independent Food Aid Network (IFAN)',
        description: 'Find independent food banks near you. Some don’t need a referral.',
        url: 'https://www.foodaidnetwork.org.uk/our-members',
        coverage: 'UK',
      },
      {
        name: 'Healthy Start',
        description:
          'A prepaid card to help buy milk, fruit, vegetables and vitamins if you’re pregnant or have a child under 4 and get certain benefits.',
        url: 'https://www.healthystart.nhs.uk',
        coverage: 'England, Wales & Northern Ireland',
      },
      {
        name: 'Best Start Foods',
        description: 'A payment card to help buy healthy food if you’re pregnant or have a child under 3.',
        url: 'https://www.mygov.scot/best-start-grant-best-start-foods',
        coverage: 'Scotland',
      },
      {
        name: 'Free school meals',
        description: 'Check if your child can get free school meals, and apply through your council.',
        url: 'https://www.gov.uk/apply-free-school-meals',
        coverage: 'England',
      },
    ],
  },
  {
    id: 'housing',
    title: 'Housing & homelessness',
    intro: 'If you’re worried about losing your home, get advice early. It gives you more options.',
    icon: House,
    resources: [
      {
        name: 'Shelter emergency helpline',
        description: 'Expert housing advice if you’re homeless, at risk of homelessness, or facing eviction.',
        phones: [{ number: '0808 800 4444' }],
        url: 'https://england.shelter.org.uk/get_help/helpline',
        hours: 'Mon–Fri 8am–5pm',
        coverage: 'England',
      },
      {
        name: 'Shelter Scotland helpline',
        description: 'Free housing advice for anyone in Scotland.',
        phones: [{ number: '0808 800 4444' }],
        url: 'https://scotland.shelter.org.uk/get_help/helpline',
        hours: 'Mon–Fri 9am–5pm',
        coverage: 'Scotland',
      },
      {
        name: 'Your local council’s housing team',
        description:
          'Your council must help if you’re legally homeless, or will become homeless within the next 8 weeks. Contact them as early as you can.',
        url: 'https://www.gov.uk/if-youre-homeless-at-risk-of-homelessness',
        coverage: 'England',
      },
    ],
  },
  {
    id: 'mental-health',
    title: 'Mental health & wellbeing',
    intro: 'It’s OK not to be OK. Talking to someone can help, whatever you’re going through.',
    icon: HeartPulse,
    resources: [
      {
        name: 'Mind Infoline',
        description: 'Information about mental health problems, treatment options and where to get help near you.',
        phones: [{ number: '0300 123 3393' }],
        url: 'https://www.mind.org.uk/information-support/helplines/',
        hours: 'Mon–Fri 9am–6pm (not bank holidays)',
        coverage: 'England & Wales',
      },
      {
        name: 'Cruse Bereavement Support',
        description: 'Support for anyone grieving the death of someone close to them.',
        phones: [{ number: '0808 808 1677' }],
        url: 'https://www.cruse.org.uk/get-support/helpline/',
        hours: 'Mon, Wed–Fri 9:30am–5pm; Tue 1pm–8pm',
        coverage: 'England, Wales & Northern Ireland',
      },
      {
        name: 'Beat eating disorders helpline',
        description: 'Support for anyone affected by an eating disorder, including friends and family.',
        phones: [
          { number: '0808 801 0677', label: 'England' },
          { number: '0808 801 0432', label: 'Scotland' },
          { number: '0808 801 0433', label: 'Wales' },
          { number: '0808 801 0434', label: 'N. Ireland' },
        ],
        url: 'https://www.beateatingdisorders.org.uk',
        hours: 'Mon–Fri 3pm–8pm',
        coverage: 'UK',
      },
      {
        name: 'FRANK',
        description: 'Honest, confidential information and advice about drugs.',
        phones: [{ number: '0300 123 6600' }],
        text: 'Text 82111',
        url: 'https://www.talktofrank.com',
        hours: '24/7',
        coverage: 'UK',
      },
      {
        name: 'National Gambling Helpline (GamCare)',
        description: 'Free support for anyone worried about their own or someone else’s gambling.',
        phones: [{ number: '0808 8020 133' }],
        url: 'https://www.gamcare.org.uk',
        hours: '24/7',
        coverage: 'Great Britain',
      },
    ],
  },
  {
    id: 'abuse',
    title: 'Abuse & personal safety',
    intro: 'If someone is hurting, threatening or controlling you, it’s not your fault, and help is available.',
    icon: ShieldAlert,
    resources: [
      {
        name: 'National Domestic Abuse Helpline (Refuge)',
        description: 'Free, confidential support for women experiencing domestic abuse, and anyone worried about someone. Live chat is available too.',
        phones: [{ number: '0808 2000 247' }],
        url: 'https://www.nationaldahelpline.org.uk',
        hours: '24/7',
        coverage: 'England',
      },
      {
        name: 'Men’s Advice Line (Respect)',
        description: 'Confidential support for men experiencing domestic abuse.',
        phones: [{ number: '0808 801 0327' }],
        url: 'https://mensadviceline.org.uk',
        hours: 'Mon–Fri 10am–5pm',
        coverage: 'UK',
      },
      {
        name: 'Galop: LGBT+ abuse helpline',
        description: 'Support for LGBT+ people experiencing abuse or violence, including domestic abuse.',
        phones: [{ number: '0800 999 5428' }],
        url: 'https://galop.org.uk/helpline',
        hours: 'Mon–Tue 9:15am–8pm; Wed–Fri 9:15am–4:30pm',
        coverage: 'UK',
      },
      {
        name: 'Rape Crisis 24/7 Support Line',
        description: 'For anyone aged 16+ affected by rape, sexual assault or sexual abuse, at any time in their life.',
        phones: [{ number: '0808 500 2222' }],
        url: 'https://rapecrisis.org.uk',
        hours: '24/7',
        coverage: 'England & Wales',
      },
      {
        name: 'Victim Support',
        description: 'Free, confidential support for anyone affected by crime, whether or not it was reported.',
        phones: [{ number: '08 08 16 89 111' }],
        url: 'https://www.victimsupport.org.uk',
        hours: '24/7',
        coverage: 'England & Wales',
      },
      {
        name: 'Hourglass',
        description: 'Support if an older person is being harmed, abused or exploited, or for anyone worried about them.',
        phones: [{ number: '0808 808 8141' }],
        text: 'Free text 07860 052906',
        url: 'https://wearehourglass.org',
        hours: '24/7',
        coverage: 'UK',
      },
      {
        name: 'Modern Slavery & Exploitation Helpline',
        description: 'Confidential help if you, or someone you know, are being forced to work or are being exploited.',
        phones: [{ number: '08000 121 700' }],
        url: 'https://www.modernslaveryhelpline.org',
        hours: 'Currently midday–5pm, 7 days a week',
        coverage: 'UK',
      },
      {
        name: 'NSPCC Helpline',
        description: 'For adults worried about a child. If a child is in immediate danger, call 999.',
        phones: [{ number: '0808 800 5000' }],
        url: 'https://www.nspcc.org.uk/about-us/our-services/nspcc-helpline/',
        hours: 'Mon–Fri 10am–4pm',
        coverage: 'UK',
      },
      {
        name: 'Childline',
        description: 'Free, private support for children and young people under 19, about anything.',
        phones: [{ number: '0800 1111' }],
        url: 'https://www.childline.org.uk',
        hours: '24/7 (phone and 1-to-1 chat)',
        coverage: 'UK',
      },
    ],
  },
  {
    id: 'students',
    title: 'Students & young people',
    intro: 'Your university or college wants to help, and there’s more support out there than you might think.',
    icon: GraduationCap,
    resources: [
      {
        name: 'Your university or college support service',
        description:
          'Most have a student support or wellbeing team, a hardship fund for students short of money, and free counselling. Your students’ union can help too. Many also have a student-run Nightline listening service.',
        coverage: 'UK',
      },
      {
        name: 'Student Minds: urgent support',
        description: 'The UK’s student mental health charity. Clear information on where to get help quickly.',
        url: 'https://www.studentminds.org.uk/urgent-support/',
        coverage: 'UK',
      },
      {
        name: 'Student finance',
        description: 'Loans, grants and extra help, including support if you have children, a disability or are a care leaver.',
        url: 'https://www.gov.uk/student-finance',
        coverage: 'England (other nations have their own services)',
      },
      {
        name: 'Council Tax for students',
        description:
          'If everyone in your home is a full-time student, you don’t pay Council Tax. You’ll usually need to tell your council.',
        url: 'https://www.gov.uk/council-tax/discounts-for-full-time-students',
        coverage: 'England, Scotland & Wales',
      },
      {
        name: 'The Mix (under 25s)',
        description: 'Free, confidential support for young people on anything from money to mental health.',
        text: 'Text THEMIX to 85258',
        url: 'https://www.themix.org.uk/get-support/',
        hours: 'Text service 24/7',
        coverage: 'UK',
      },
    ],
  },
  {
    id: 'older-people',
    title: 'Older people',
    intro: 'Friendly conversation, expert advice and help claiming what you’re entitled to.',
    icon: Users,
    resources: [
      {
        name: 'Age UK Advice Line',
        description: 'Free, confidential advice for older people, their families and carers.',
        phones: [{ number: '0800 678 1602' }],
        url: 'https://www.ageuk.org.uk/services/age-uk-advice-line/',
        hours: '8am–7pm, 365 days a year',
        coverage: 'England',
      },
      {
        name: 'The Silver Line (Age UK)',
        description: 'A free, confidential helpline for people aged 55 and over, for a friendly chat, day or night.',
        phones: [{ number: '0800 4 70 80 90' }],
        url: 'https://www.thesilverline.org.uk',
        hours: '24/7',
        coverage: 'UK',
      },
      {
        name: 'Pension Credit',
        description:
          'Extra money for people over State Pension age on a low income. Many people who could get it don’t claim, so it’s worth checking.',
        phones: [{ number: '0800 99 1234' }],
        url: 'https://www.gov.uk/pension-credit/how-to-claim',
        hours: 'Mon–Fri 8am–6pm',
        coverage: 'England, Scotland & Wales',
      },
    ],
  },
  {
    id: 'carers-disability',
    title: 'Carers & disability',
    intro: 'Support with your rights, money and wellbeing, for disabled people and the people who care for them.',
    icon: HandHeart,
    resources: [
      {
        name: 'Carers UK Helpline',
        description: 'Expert information and advice for unpaid carers, including benefits and practical support.',
        phones: [{ number: '0808 808 7777' }],
        url: 'https://www.carersuk.org/help-and-advice/helpline-and-other-support/',
        hours: 'Mon–Fri 9am–6pm',
        coverage: 'UK',
      },
      {
        name: 'Scope disability helpline',
        description: 'Free, independent advice for disabled people and their families.',
        phones: [{ number: '0808 800 3333' }],
        url: 'https://www.scope.org.uk/helpline',
        hours: 'Mon–Sat 10am–5pm',
        coverage: 'England & Wales',
      },
    ],
  },
  {
    id: 'scams',
    title: 'Scams & fraud',
    intro: 'People going through hard times are often targeted by scammers. If something feels wrong, stop and check.',
    icon: ShieldCheck,
    resources: [
      {
        name: '159: call your bank safely',
        description:
          'If you get an unexpected call about your bank account, hang up and call 159. It connects you safely to your own bank.',
        phones: [{ number: '159' }],
        url: 'https://stopscamsuk.org.uk/our-programmes/159-phone-number/',
        coverage: 'UK',
      },
      {
        name: 'Report Fraud (formerly Action Fraud)',
        description:
          'The national service for reporting fraud and cybercrime. In Scotland, report to Police Scotland on 101.',
        phones: [{ number: '0300 123 2040' }],
        url: 'https://www.reportfraud.police.uk',
        hours: 'Phone Mon–Fri 8am–8pm; online 24/7',
        coverage: 'England, Wales & Northern Ireland',
      },
    ],
  },
]

export function telHref(number: string) {
  return `tel:${number.replace(/[^\d+]/g, '')}`
}
