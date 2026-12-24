import type { LessonProgress, ProgressAttempt, ProgressStats } from '../types'

export function buildProgressStats(options: {
  attempts: ProgressAttempt[]
  roomsCompleted: number
  libraryProgress: Record<string, LessonProgress>
}): ProgressStats {
  const idiomsPracticed = Object.values(options.libraryProgress).filter((item) => item.practiced).length
  const checkIns = options.attempts.filter((attempt) => attempt.source !== 'sample').length
  const latest = options.attempts.at(-1)

  return {
    roomsCompleted: options.roomsCompleted,
    idiomsPracticed,
    checkIns,
    currentStreakDays: Math.min(7, Math.max(1, options.roomsCompleted)),
    milestones: [
      {
        id: 'first-quiz',
        label: 'Completed a proficiency quiz',
        reached: options.attempts.some((attempt) => attempt.source !== 'sample'),
      },
      {
        id: 'three-rooms',
        label: 'Joined 3 conversation rooms',
        reached: options.roomsCompleted >= 3,
      },
      {
        id: 'idiom-practice',
        label: 'Practiced 3 idioms or phrases',
        reached: idiomsPracticed >= 3,
      },
      {
        id: 'intermediate',
        label: 'Reached Intermediate or higher',
        reached: latest ? latest.level !== 'High Beginner' : false,
      },
    ],
  }
}

export function nextAttemptId(): string {
  return `attempt-${Date.now()}`
}
