import { CATEGORY_LABELS } from '../data/quiz'
import type {
  CategoryScore,
  ProficiencyLevel,
  QuizQuestion,
  QuizResult,
} from '../types'

export function levelFromPercent(percent: number): ProficiencyLevel {
  if (percent >= 76) return 'Advanced'
  if (percent >= 46) return 'Intermediate'
  return 'High Beginner'
}

export function scoreQuiz(
  questions: QuizQuestion[],
  answers: Record<string, string>,
  completedAt = new Date().toISOString(),
): QuizResult {
  const categories: Array<CategoryScore['category']> = ['comfort', 'idioms', 'everyday']

  const breakdown = categories.map((category) => {
    const items = questions.filter((question) => question.category === category)
    const possible = items.reduce((sum, question) => {
      const max = Math.max(...question.options.map((option) => option.score))
      return sum + max
    }, 0)
    const earned = items.reduce((sum, question) => {
      const selected = question.options.find((option) => option.id === answers[question.id])
      return sum + (selected?.score ?? 0)
    }, 0)
    const percent = possible === 0 ? 0 : Math.round((earned / possible) * 100)
    return {
      category,
      label: CATEGORY_LABELS[category],
      earned,
      possible,
      percent,
    }
  })

  const totalEarned = breakdown.reduce((sum, item) => sum + item.earned, 0)
  const totalPossible = breakdown.reduce((sum, item) => sum + item.possible, 0)
  const percent = totalPossible === 0 ? 0 : Math.round((totalEarned / totalPossible) * 100)

  return {
    totalEarned,
    totalPossible,
    percent,
    level: levelFromPercent(percent),
    breakdown,
    answers,
    completedAt,
  }
}

export function isQuizComplete(
  questions: QuizQuestion[],
  answers: Record<string, string>,
): boolean {
  return questions.every((question) => Boolean(answers[question.id]))
}
