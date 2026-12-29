import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { weekKey } from '../data/rooms'
import { detectBrowserTimeZone } from '../lib/timezone'
import { loadState, saveState } from '../services/storage'
import { canRsvpToRoom, toggleWeeklyRsvp } from '../services/rooms'
import type {
  BillingInterval,
  LearnerProfile,
  LessonProgress,
  MatchRequest,
  PersistedState,
  PlanId,
  ProgressAttempt,
} from '../types'
import { AppContext, type AppContextValue } from './app-context'

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => loadState())
  const [today] = useState(() => new Date())

  useEffect(() => {
    saveState(state)
  }, [state])

  const setPlan = useCallback((plan: PlanId) => {
    setState((current) => ({ ...current, plan }))
  }, [])

  const setBillingInterval = useCallback((billingInterval: BillingInterval) => {
    setState((current) => ({ ...current, billingInterval }))
  }, [])

  const saveProfile = useCallback((profile: LearnerProfile) => {
    setState((current) => ({
      ...current,
      profile,
      signedIn: current.signedIn || profile.onboardingComplete,
    }))
  }, [])

  const signIn = useCallback((displayName?: string) => {
    setState((current) => {
      const name = displayName?.trim() || current.profile?.displayName || 'Learner'
      const profile: LearnerProfile = current.profile
        ? { ...current.profile, displayName: name, updatedAt: new Date().toISOString() }
        : {
            displayName: name,
            proficiency: 'High Beginner',
            interests: ['Daily life'],
            ageRange: '25-34',
            country: '',
            timeZone: detectBrowserTimeZone(),
            quizResult: null,
            onboardingComplete: false,
            updatedAt: new Date().toISOString(),
          }
      return { ...current, signedIn: true, profile }
    })
  }, [])

  const signOut = useCallback(() => {
    setState((current) => ({ ...current, signedIn: false }))
  }, [])

  const toggleRsvp = useCallback((roomId: string) => {
    const already = state.rsvpRoomIds.includes(roomId)
    if (!already) {
      const gate = canRsvpToRoom({
        plan: state.plan,
        roomId,
        weeklyRsvps: state.weeklyRsvps,
      })
      if (!gate.allowed) {
        return { ok: false, reason: gate.reason }
      }
    }
    setState((current) => {
      const currentlyRsvped = current.rsvpRoomIds.includes(roomId)
      const rsvpRoomIds = currentlyRsvped
        ? current.rsvpRoomIds.filter((id) => id !== roomId)
        : [...current.rsvpRoomIds, roomId]
      return {
        ...current,
        rsvpRoomIds,
        weeklyRsvps: toggleWeeklyRsvp(current.weeklyRsvps, roomId),
      }
    })
    return { ok: true }
  }, [state.plan, state.rsvpRoomIds, state.weeklyRsvps])

  const isRsvped = useCallback(
    (roomId: string) => state.rsvpRoomIds.includes(roomId),
    [state.rsvpRoomIds],
  )

  const weeklyCount = state.weeklyRsvps[weekKey(today)]?.length ?? 0

  const setMeetingLink = useCallback((roomId: string, link: string) => {
    setState((current) => ({
      ...current,
      meetingLinks: { ...current.meetingLinks, [roomId]: link },
    }))
  }, [])

  const markRoomCompleted = useCallback((roomId: string) => {
    setState((current) => {
      if (current.completedRoomIds.includes(roomId)) return current
      return {
        ...current,
        completedRoomIds: [...current.completedRoomIds, roomId],
        roomsCompleted: current.roomsCompleted + 1,
      }
    })
  }, [])

  const requestMatch = useCallback((peerId: string, peerName: string, note: string) => {
    setState((current) => {
      const alreadyRequested = current.matchRequests.some(
        (request) => request.peerId === peerId && request.status === 'pending',
      )
      if (alreadyRequested) return current
      const request: MatchRequest = {
        id: `match-${Date.now()}`,
        peerId,
        peerName,
        note,
        status: 'pending',
        createdAt: new Date().toISOString(),
      }
      return {
        ...current,
        matchRequests: [request, ...current.matchRequests],
      }
    })
  }, [])

  const updateLessonProgress = useCallback((lessonId: string, patch: Partial<LessonProgress>) => {
    setState((current) => {
      const existing = current.libraryProgress[lessonId] ?? {
        lessonId,
        viewed: false,
        practiced: false,
        correct: null,
      }
      return {
        ...current,
        libraryProgress: {
          ...current.libraryProgress,
          [lessonId]: { ...existing, ...patch, lessonId },
        },
      }
    })
  }, [])

  const addProgressAttempt = useCallback((attempt: ProgressAttempt) => {
    setState((current) => ({
      ...current,
      progressAttempts: [...current.progressAttempts, attempt],
    }))
  }, [])

  const setCoachWaitlist = useCallback((coachWaitlist: boolean) => {
    setState((current) => ({ ...current, coachWaitlist }))
  }, [])

  const value = useMemo<AppContextValue>(
    () => ({
      ...state,
      setPlan,
      setBillingInterval,
      saveProfile,
      signIn,
      signOut,
      toggleRsvp,
      isRsvped,
      weeklyCount,
      setMeetingLink,
      markRoomCompleted,
      requestMatch,
      updateLessonProgress,
      addProgressAttempt,
      setCoachWaitlist,
    }),
    [
      state,
      setPlan,
      setBillingInterval,
      saveProfile,
      signIn,
      signOut,
      toggleRsvp,
      isRsvped,
      weeklyCount,
      setMeetingLink,
      markRoomCompleted,
      requestMatch,
      updateLessonProgress,
      addProgressAttempt,
      setCoachWaitlist,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
