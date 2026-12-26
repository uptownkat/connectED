import type { PricingTier } from '../types'

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'free',
    name: 'Free',
    priceLabel: '$0',
    features: [
      'Onboarding proficiency quiz',
      '1 drop-in room per month',
      'Starter in-call exercises & talking points',
      'Preview of the practice library',
    ],
    cta: 'Start Free',
  },
  {
    id: 'founding',
    name: 'Basic',
    priceLabel: '$12',
    cadence: ' /mo',
    annualPriceLabel: '$9',
    annualCadence: ' /mo',
    annualBilled: 'billed $108/yr',
    features: [
      '3 drop-in rooms per week',
      'Full in-call talking points & exercises',
      'Limited practice library access',
      'Session history & speaking streaks',
    ],
    cta: 'Choose Basic',
  },
  {
    id: 'paid',
    name: 'Premium',
    priceLabel: '$24',
    cadence: ' /mo',
    annualPriceLabel: '$18',
    annualCadence: ' /mo',
    annualBilled: 'billed $216/yr',
    highlight: true,
    features: [
      'Unlimited drop-in rooms',
      'Weekly 1-on-1 smart peer match',
      'Unlimited practice library access',
      'Proficiency exams & progress tracking',
    ],
    cta: 'Choose Premium',
  },
  {
    id: 'coach',
    name: 'VIP',
    priceLabel: '$49',
    cadence: ' /mo',
    annualPriceLabel: '$39',
    annualCadence: ' /mo',
    annualBilled: 'billed $468/yr',
    comingSoon: true,
    features: [
      'Everything in Premium',
      'Weekly coached group session with a native speaker',
      'Live pronunciation & phrasing feedback',
      'Priority matching & early access',
    ],
    cta: 'Join VIP Waitlist',
  },
]

export const PRICING_SUBTITLE = 'Start free and upgrade anytime as your confidence grows.'
