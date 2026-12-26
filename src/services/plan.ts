import type { PlanId } from '../types'

export const FREE_MONTHLY_ROOM_LIMIT = 1
export const BASIC_WEEKLY_ROOM_LIMIT = 3

export function isPaidPlan(plan: PlanId): boolean {
  return plan === 'founding' || plan === 'paid'
}

export function planLabel(plan: PlanId): string {
  if (plan === 'founding') return 'Basic'
  if (plan === 'paid') return 'Premium'
  return 'Free'
}

export function canAccessMatching(plan: PlanId): boolean {
  return plan === 'paid'
}

export function canAccessFullLibrary(plan: PlanId): boolean {
  return plan === 'paid'
}

export function canTakeProgressQuiz(plan: PlanId): boolean {
  return plan === 'paid'
}

export function canUseFullTalkingPoints(plan: PlanId): boolean {
  return isPaidPlan(plan)
}

export function weeklyRoomLimit(plan: PlanId): number | null {
  if (plan === 'founding') return BASIC_WEEKLY_ROOM_LIMIT
  if (plan === 'paid') return null
  return null
}

export function monthlyRoomLimit(plan: PlanId): number | null {
  return plan === 'free' ? FREE_MONTHLY_ROOM_LIMIT : null
}

/**
 * Future milestone: replace demo plan state with Stripe customer + subscription status.
 * Env vars: VITE_STRIPE_PUBLISHABLE_KEY, STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET.
 */
export const billingAdapter = {
  isPaidPlan,
  weeklyRoomLimit,
}
