import type { ProgressAttempt } from '../types'

export const SAMPLE_PROGRESS_ATTEMPTS: ProgressAttempt[] = [
  {
    id: 'sample-1',
    takenAt: '2026-11-12T18:00:00.000Z',
    percent: 42,
    level: 'High Beginner',
    source: 'sample',
    breakdown: [
      { category: 'comfort', label: 'Conversational comfort', earned: 5, possible: 12, percent: 42 },
      { category: 'idioms', label: 'Idioms & figurative language', earned: 4, possible: 12, percent: 33 },
      { category: 'everyday', label: 'Everyday English usage', earned: 6, possible: 12, percent: 50 },
    ],
  },
  {
    id: 'sample-2',
    takenAt: '2026-11-26T18:00:00.000Z',
    percent: 58,
    level: 'Intermediate',
    source: 'sample',
    breakdown: [
      { category: 'comfort', label: 'Conversational comfort', earned: 7, possible: 12, percent: 58 },
      { category: 'idioms', label: 'Idioms & figurative language', earned: 6, possible: 12, percent: 50 },
      { category: 'everyday', label: 'Everyday English usage', earned: 8, possible: 12, percent: 67 },
    ],
  },
  {
    id: 'sample-3',
    takenAt: '2026-12-10T18:00:00.000Z',
    percent: 69,
    level: 'Intermediate',
    source: 'sample',
    breakdown: [
      { category: 'comfort', label: 'Conversational comfort', earned: 8, possible: 12, percent: 67 },
      { category: 'idioms', label: 'Idioms & figurative language', earned: 8, possible: 12, percent: 67 },
      { category: 'everyday', label: 'Everyday English usage', earned: 9, possible: 12, percent: 75 },
    ],
  },
]
