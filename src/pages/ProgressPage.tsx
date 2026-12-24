import { useState } from 'react'
import { ScoreChart } from '../components/ScoreChart'
import { UpgradePrompt } from '../components/UpgradePrompt'
import { CHECKIN_QUESTIONS } from '../data/quiz'
import { useApp } from '../context/app-context'
import { formatDate } from '../lib/format'
import { canTakeProgressQuiz } from '../services/plan'
import { buildProgressStats, nextAttemptId } from '../services/progress'
import { isQuizComplete, scoreQuiz } from '../services/quiz'

export function ProgressPage() {
  const { plan, progressAttempts, roomsCompleted, libraryProgress, addProgressAttempt } = useApp()
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [started, setStarted] = useState(false)
  const stats = buildProgressStats({ attempts: progressAttempts, roomsCompleted, libraryProgress })
  const latest = progressAttempts.at(-1)

  function submit() {
    if (!isQuizComplete(CHECKIN_QUESTIONS, answers)) return
    const result = scoreQuiz(CHECKIN_QUESTIONS, answers)
    addProgressAttempt({
      id: nextAttemptId(),
      takenAt: result.completedAt,
      percent: result.percent,
      level: result.level,
      breakdown: result.breakdown,
      source: 'check-in',
    })
    setStarted(false)
    setAnswers({})
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">Progress tracker</p>
      <h1 className="mt-2 font-display text-4xl text-purple">See your speaking practice add up</h1>
      <p className="mt-3 max-w-2xl text-ink/75">
        Sample history is included so you can preview the chart. New check-ins are saved on this device.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Rooms completed', stats.roomsCompleted],
          ['Idioms practiced', stats.idiomsPracticed],
          ['Check-ins taken', stats.checkIns],
          ['Practice streak', `${stats.currentStreakDays} days`],
        ].map(([label, value]) => (
          <div key={label} className="rounded-3xl bg-lavender p-5">
            <p className="text-sm text-violet">{label}</p>
            <p className="mt-2 font-display text-3xl text-purple">{value}</p>
          </div>
        ))}
      </div>

      <section className="mt-8 rounded-3xl border border-lavender-deep bg-warm p-6">
        <h2 className="font-display text-2xl text-purple">Score trend</h2>
        <ScoreChart attempts={progressAttempts} />
        {latest ? (
          <p className="mt-2 text-sm text-ink/70">
            Latest: {latest.level} · {latest.percent}% on {formatDate(latest.takenAt)}
          </p>
        ) : null}
      </section>

      <section className="mt-8 rounded-3xl border border-lavender-deep bg-warm p-6">
        <h2 className="font-display text-2xl text-purple">Speaking milestones</h2>
        <ul className="mt-4 space-y-2">
          {stats.milestones.map((milestone) => (
            <li key={milestone.id} className="flex items-center gap-2 text-sm">
              <span className={`h-2.5 w-2.5 rounded-full ${milestone.reached ? 'bg-magenta' : 'bg-lavender-deep'}`} />
              {milestone.label}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        {!canTakeProgressQuiz(plan) ? (
          <UpgradePrompt
            title="Periodic progress quizzes are a paid feature"
            body="Free learners keep the onboarding quiz. Switch to Founding Member or Paid to take a check-in and add a new point to your trend."
          />
        ) : !started ? (
          <div className="rounded-3xl bg-lavender p-6">
            <h2 className="font-display text-2xl text-purple">Ready for a check-in?</h2>
            <p className="mt-2 text-ink/75">Five short questions on comfort, idioms, and everyday English.</p>
            <button
              type="button"
              className="mt-4 rounded-full bg-purple px-4 py-2 text-sm font-semibold text-white"
              onClick={() => setStarted(true)}
            >
              Start progress quiz
            </button>
          </div>
        ) : (
          <div className="space-y-5 rounded-3xl border border-lavender-deep bg-warm p-6">
            {CHECKIN_QUESTIONS.map((question) => (
              <fieldset key={question.id}>
                <legend className="font-semibold text-purple">{question.prompt}</legend>
                <div className="mt-2 space-y-2">
                  {question.options.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setAnswers((current) => ({ ...current, [question.id]: option.id }))}
                      className={`block w-full rounded-2xl border px-4 py-2 text-left ${
                        answers[question.id] === option.id ? 'border-magenta bg-lavender' : 'border-lavender-deep'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </fieldset>
            ))}
            <button
              type="button"
              className="rounded-full bg-magenta px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
              disabled={!isQuizComplete(CHECKIN_QUESTIONS, answers)}
              onClick={submit}
            >
              Save check-in
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
