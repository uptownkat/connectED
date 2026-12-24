import type { LibraryLesson, PlanId } from '../types'
import { canAccessFullLibrary } from './plan'

export function filterLessons(
  lessons: LibraryLesson[],
  query: string,
  kind: string,
  level: string,
): LibraryLesson[] {
  const needle = query.trim().toLowerCase()
  return lessons.filter((lesson) => {
    const matchesQuery =
      needle.length === 0 ||
      lesson.title.toLowerCase().includes(needle) ||
      lesson.phrase.toLowerCase().includes(needle) ||
      lesson.summary.toLowerCase().includes(needle)
    const matchesKind = kind === 'all' || lesson.kind === kind
    const matchesLevel = level === 'all' || lesson.level === level
    return matchesQuery && matchesKind && matchesLevel
  })
}

export function canOpenLesson(plan: PlanId, lesson: LibraryLesson): boolean {
  return lesson.freePreview || canAccessFullLibrary(plan)
}
