import type { PricingTier } from '../types'

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'free',
    name: 'Free',
    priceLabel: '$0',
    cadence: ' forever',
    features: [
      'Initial proficiency quiz',
      '1–2 drop-in rooms per week',
      'Basic in-call talking points',
      'Two library preview lessons',
    ],
    cta: 'Start free',
  },
  {
    id: 'founding',
    name: 'Founding Member',
    priceLabel: '$9',
    cadence: ' /month, locked in',
    highlight: true,
    features: [
      'Early-adopter badge for the first cohorts',
      'Every paid feature included',
      'Unlimited drop-in rooms',
      '1-on-1 smart matching and full library',
    ],
    cta: 'Become a founding member',
  },
  {
    id: 'paid',
    name: 'Paid Subscription',
    priceLabel: '$15',
    cadence: ' /month or $119/year',
    features: [
      'Unlimited drop-in rooms',
      '1-on-1 smart matching',
      'Colloquialism video library and practice exercises',
      'Periodic progress quizzes',
    ],
    cta: 'Choose paid',
  },
  {
    id: 'coach',
    name: 'Small-Group Coach',
    priceLabel: '$29–$45',
    cadence: ' /month',
    comingSoon: true,
    features: [
      'Small-group sessions with a live moderator',
      'Native-speaker coach option',
      'Guided feedback after each session',
      'Priority placement in new cohorts',
    ],
    cta: 'Join the waitlist',
  },
]

export const PAID_PRICE_NOTE =
  'Launch pricing sits in the $12–$19/month or $99–$149/year range. The current listed price is $15/month or $119/year.'
