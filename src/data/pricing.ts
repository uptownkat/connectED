import type { PricingTier } from '../types'

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'free',
    name: 'Free',
    priceLabel: '$0',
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
    name: 'Basic',
    priceLabel: '$9',
    cadence: ' /month',
    annualPriceLabel: '$90',
    annualCadence: ' /year',
    features: [
      'Unlimited drop-in rooms',
      'Full in-call talking points',
      'Colloquialism video library & practice exercises',
      'Community topic calendar',
    ],
    cta: 'Choose Basic',
  },
  {
    id: 'paid',
    name: 'Premium',
    priceLabel: '$15',
    cadence: ' /month',
    annualPriceLabel: '$119',
    annualCadence: ' /year',
    highlight: true,
    features: [
      'Everything in Basic',
      '1-on-1 smart peer matching',
      'Periodic proficiency progress quizzes',
      'Personalized progress tracking',
    ],
    cta: 'Choose Premium',
  },
  {
    id: 'coach',
    name: 'VIP',
    priceLabel: '$29–$45',
    cadence: ' /month',
    comingSoon: true,
    features: [
      'Everything in Premium',
      'Small-group sessions with a live moderator',
      'Native-speaker coach option',
      'Guided feedback after each session',
    ],
    cta: 'Join the waitlist',
  },
]

export const PRICING_SUBTITLE = 'Start free and upgrade anytime as your confidence grows.'
