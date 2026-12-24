import type { PlanId } from '../types'

export const FREE_WEEKLY_ROOM_LIMIT = 2

export function isPaidPlan(plan: PlanId): boolean {
  return plan === 'founding' || plan === 'paid'
}

export function planLabel(plan: PlanId): string {
  if (plan === 'founding') return 'Founding Member'
  if (plan === 'paid') return 'Paid'
  return 'Free'
}

export function canAccessMatching(plan: PlanId): boolean {
  return isPaidPlan(plan)
}

export function canAccessFullLibrary(plan: PlanId): boolean {
  return isPaidPlan(plan)
}

export function canTakeProgressQuiz(plan: PlanId): boolean {
  return isPaidPlan(plan)
}

export function canUseFullTalkingPoints(plan: PlanId): boolean {
  return isPaidPlan(plan)
}

export function weeklyRoomLimit(plan: PlanId): number | null {
  return isPaidPlan(plan) ? null : FREE_WEEKLY_ROOM_LIMIT
}

/**
 * Future milestone: replace demo plan state with Stripe customer + subscription status.
 * Env vars: VITE_STRIPE_PUBLISHABLE_KEY, STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET.
 */
export const billingAdapter = {
  isPaidPlan,
  weeklyRoomLimit,
}
