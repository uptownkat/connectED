import { createContext, useContext } from 'react'
import type {
  BillingInterval,
  LearnerProfile,
  LessonProgress,
  PersistedState,
  PlanId,
  ProgressAttempt,
} from '../types'

export interface AppContextValue extends PersistedState {
  setPlan: (plan: PlanId) => void
  setBillingInterval: (interval: BillingInterval) => void
  saveProfile: (profile: LearnerProfile) => void
  signIn: (displayName?: string) => void
  signOut: () => void
  toggleRsvp: (roomId: string) => { ok: boolean; reason?: string }
  isRsvped: (roomId: string) => boolean
  weeklyCount: number
  setMeetingLink: (roomId: string, link: string) => void
  markRoomCompleted: (roomId: string) => void
  requestMatch: (peerId: string, peerName: string, note: string) => void
  updateLessonProgress: (lessonId: string, patch: Partial<LessonProgress>) => void
  addProgressAttempt: (attempt: ProgressAttempt) => void
  setCoachWaitlist: (joined: boolean) => void
}

export const AppContext = createContext<AppContextValue | null>(null)

export function useApp(): AppContextValue {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}
