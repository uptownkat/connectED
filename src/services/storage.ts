import type { PersistedState } from '../types'
import { SAMPLE_PROGRESS_ATTEMPTS } from '../data/progress'

export const STORAGE_KEY = 'connected.v1'

export const DEFAULT_STATE: PersistedState = {
  signedIn: false,
  profile: null,
  plan: 'free',
  billingInterval: 'monthly',
  rsvpRoomIds: [],
  weeklyRsvps: {},
  meetingLinks: {},
  matchRequests: [],
  libraryProgress: {},
  progressAttempts: SAMPLE_PROGRESS_ATTEMPTS,
  roomsCompleted: 4,
  coachWaitlist: false,
  completedRoomIds: [],
}

function canUseStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

export function loadState(): PersistedState {
  if (!canUseStorage()) return { ...DEFAULT_STATE }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...DEFAULT_STATE }
    const parsed = JSON.parse(raw) as Partial<PersistedState>
    const profile = parsed.profile ?? null
    return {
      ...DEFAULT_STATE,
      ...parsed,
      profile,
      signedIn: parsed.signedIn ?? Boolean(profile?.onboardingComplete),
      weeklyRsvps: parsed.weeklyRsvps ?? {},
      meetingLinks: parsed.meetingLinks ?? {},
      matchRequests: parsed.matchRequests ?? [],
      libraryProgress: parsed.libraryProgress ?? {},
      progressAttempts: parsed.progressAttempts ?? SAMPLE_PROGRESS_ATTEMPTS,
      rsvpRoomIds: parsed.rsvpRoomIds ?? [],
      completedRoomIds: parsed.completedRoomIds ?? [],
    }
  } catch {
    return { ...DEFAULT_STATE }
  }
}

export function saveState(state: PersistedState): void {
  if (!canUseStorage()) return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function clearState(): void {
  if (!canUseStorage()) return
  window.localStorage.removeItem(STORAGE_KEY)
}

/**
 * Future milestone: swap this module for a Supabase-backed repository.
 * Keep the same load/save shape so UI code does not need to change.
 */
export const storageAdapter = {
  loadState,
  saveState,
  clearState,
}
