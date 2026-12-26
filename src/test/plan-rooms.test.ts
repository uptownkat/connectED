import { getRoomsForDate, weekKey } from '../data/rooms'
import { canAccessMatching, canTakeProgressQuiz, isPaidPlan, weeklyRoomLimit } from '../services/plan'
import { canRsvpToRoom, filterRooms, toggleWeeklyRsvp } from '../services/rooms'
import { canOpenLesson, filterLessons } from '../services/library'
import { LIBRARY_LESSONS } from '../data/library'
import { matchPeers } from '../services/matching'
import { SAMPLE_PEERS } from '../data/peers'

describe('plan gating', () => {
  it('treats founding and paid as paid access', () => {
    expect(isPaidPlan('free')).toBe(false)
    expect(isPaidPlan('founding')).toBe(true)
    expect(weeklyRoomLimit('free')).toBeNull()
    expect(weeklyRoomLimit('founding')).toBe(3)
    expect(weeklyRoomLimit('paid')).toBeNull()
    expect(canAccessMatching('free')).toBe(false)
    expect(canAccessMatching('founding')).toBe(false)
    expect(canAccessMatching('paid')).toBe(true)
    expect(canTakeProgressQuiz('founding')).toBe(false)
    expect(canTakeProgressQuiz('paid')).toBe(true)
  })
})

describe('rooms', () => {
  it('creates three scheduled rooms for a given day', () => {
    const rooms = getRoomsForDate(new Date('2026-12-24T12:00:00'))
    expect(rooms).toHaveLength(3)
    expect(rooms[0].talkingPoints.phases).toHaveLength(4)
  })

  it('filters rooms by level and interest', () => {
    const rooms = getRoomsForDate(new Date('2026-12-24T12:00:00'))
    const filtered = filterRooms(rooms, { level: 'Intermediate', interest: 'all' })
    expect(filtered.every((room) => room.level === 'Intermediate')).toBe(true)
  })

  it('enforces the free weekly RSVP limit', () => {
    const date = new Date('2026-12-24T12:00:00')
    const key = weekKey(date)
    const weekly = { [key]: ['room-a', 'room-b'] }
    const blocked = canRsvpToRoom({ plan: 'free', roomId: 'room-c', weeklyRsvps: weekly, date })
    expect(blocked.allowed).toBe(false)
    const paid = canRsvpToRoom({ plan: 'paid', roomId: 'room-c', weeklyRsvps: weekly, date })
    expect(paid.allowed).toBe(true)
  })

  it('toggles a weekly RSVP on and off', () => {
    const date = new Date('2026-12-24T12:00:00')
    const added = toggleWeeklyRsvp({}, 'room-a', date)
    expect(added[weekKey(date)]).toEqual(['room-a'])
    const removed = toggleWeeklyRsvp(added, 'room-a', date)
    expect(removed[weekKey(date)]).toEqual([])
  })
})

describe('library and matching', () => {
  it('keeps two free preview lessons and gates the rest', () => {
    const free = LIBRARY_LESSONS.filter((lesson) => lesson.freePreview)
    expect(free).toHaveLength(2)
    expect(canOpenLesson('free', LIBRARY_LESSONS[0])).toBe(true)
    expect(canOpenLesson('free', LIBRARY_LESSONS[2])).toBe(false)
    expect(canOpenLesson('founding', LIBRARY_LESSONS[2])).toBe(false)
    expect(canOpenLesson('paid', LIBRARY_LESSONS[2])).toBe(true)
  })

  it('filters lessons by search text', () => {
    const results = filterLessons(LIBRARY_LESSONS, 'tea', 'all', 'all')
    expect(results.some((lesson) => lesson.id === 'spill-the-tea')).toBe(true)
  })

  it('ranks peers with shared interests and a different country', () => {
    const matches = matchPeers(
      {
        displayName: 'Ana',
        proficiency: 'Intermediate',
        interests: ['Travel', 'Food & cooking'],
        ageRange: '25-34',
        country: 'Brazil',
        timeZone: 'America/Sao_Paulo',
        quizResult: null,
        onboardingComplete: true,
        updatedAt: '2026-12-24T00:00:00.000Z',
      },
      SAMPLE_PEERS,
    )
    expect(matches[0].score).toBeGreaterThan(matches.at(-1)!.score)
    expect(matches[0].reasons.length).toBeGreaterThan(0)
  })
})
