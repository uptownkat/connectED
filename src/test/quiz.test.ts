import { CHECKIN_QUESTIONS, ONBOARDING_QUESTIONS } from '../data/quiz'
import { isQuizComplete, levelFromPercent, scoreQuiz } from '../services/quiz'

describe('quiz scoring', () => {
  it('places high scores into Advanced', () => {
    expect(levelFromPercent(90)).toBe('Advanced')
    expect(levelFromPercent(60)).toBe('Intermediate')
    expect(levelFromPercent(20)).toBe('High Beginner')
  })

  it('scores a complete onboarding quiz and returns a breakdown', () => {
    const answers = Object.fromEntries(
      ONBOARDING_QUESTIONS.map((question) => {
        const best = question.options.reduce((winner, option) =>
          option.score > winner.score ? option : winner,
        )
        return [question.id, best.id]
      }),
    )
    expect(isQuizComplete(ONBOARDING_QUESTIONS, answers)).toBe(true)
    const result = scoreQuiz(ONBOARDING_QUESTIONS, answers, '2026-12-24T00:00:00.000Z')
    expect(result.percent).toBeGreaterThan(70)
    expect(result.level).toBe('Advanced')
    expect(result.breakdown).toHaveLength(3)
    expect(result.breakdown.map((item) => item.category)).toEqual(['comfort', 'idioms', 'everyday'])
  })

  it('treats unanswered check-in questions as incomplete', () => {
    expect(isQuizComplete(CHECKIN_QUESTIONS, { p1: 'p1d' })).toBe(false)
  })
})
