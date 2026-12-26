import { useMemo, useState } from 'react'
import { UpgradePrompt } from '../components/UpgradePrompt'
import { LIBRARY_LESSONS } from '../data/library'
import { useApp } from '../context/app-context'
import { canOpenLesson, filterLessons } from '../services/library'
import { canAccessFullLibrary } from '../services/plan'
import type { LibraryLesson } from '../types'

export function LibraryPage() {
  const { plan, libraryProgress, updateLessonProgress } = useApp()
  const [query, setQuery] = useState('')
  const [kind, setKind] = useState('all')
  const [level, setLevel] = useState('all')
  const [active, setActive] = useState<LibraryLesson | null>(null)
  const [choice, setChoice] = useState('')
  const lessons = useMemo(() => filterLessons(LIBRARY_LESSONS, query, kind, level), [query, kind, level])

  function openLesson(lesson: LibraryLesson) {
    if (!canOpenLesson(plan, lesson)) return
    setActive(lesson)
    setChoice('')
    updateLessonProgress(lesson.id, { viewed: true })
  }

  function submitExercise() {
    if (!active) return
    const correct = choice === active.exercise.answer
    updateLessonProgress(active.id, { practiced: true, correct })
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">Resource library</p>
      <h1 className="mt-2 font-display text-4xl text-purple">Idioms, slang, and colloquialisms</h1>
      <p className="mt-3 max-w-2xl text-ink/75">
        Search everyday phrases, watch a short preview, then try a quick practice question before your next room.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <input
          aria-label="Search library"
          className="min-w-[220px] flex-1 rounded-full border border-lavender-deep bg-warm px-4 py-2"
          placeholder="Search phrases"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <select
          aria-label="Filter by type"
          className="rounded-full border border-lavender-deep bg-warm px-3 py-2"
          value={kind}
          onChange={(event) => setKind(event.target.value)}
        >
          <option value="all">All types</option>
          <option value="idiom">Idioms</option>
          <option value="slang">Slang</option>
          <option value="colloquialism">Colloquialisms</option>
        </select>
        <select
          aria-label="Filter lessons by level"
          className="rounded-full border border-lavender-deep bg-warm px-3 py-2"
          value={level}
          onChange={(event) => setLevel(event.target.value)}
        >
          <option value="all">All levels</option>
          <option>High Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
      </div>

      {!canAccessFullLibrary(plan) ? (
        <div className="mt-6">
          <UpgradePrompt
            title="Preview lessons are included"
            body="Basic includes limited practice library access. Premium unlocks the full video library and practice exercises. Use the demo plan switcher to preview the gated lessons."
          />
        </div>
      ) : null}

      {lessons.length === 0 ? (
        <p className="mt-8 rounded-3xl border border-lavender-deep bg-warm p-6 text-ink/75">
          No lessons match this search. Try another phrase, type, or level.
        </p>
      ) : (
      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {lessons.map((lesson) => {
          const locked = !canOpenLesson(plan, lesson)
          const progress = libraryProgress[lesson.id]
          return (
            <article key={lesson.id} className="rounded-3xl border border-lavender-deep bg-warm p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-violet">{lesson.kind}</p>
                {lesson.freePreview ? (
                  <span className="rounded-full bg-blue/15 px-2 py-1 text-xs font-semibold text-blue">Free preview</span>
                ) : locked ? (
                  <span className="rounded-full bg-lavender px-2 py-1 text-xs font-semibold text-purple">Premium</span>
                ) : null}
              </div>
              <h2 className="mt-2 font-display text-2xl text-purple">{lesson.title}</h2>
              <p className="mt-2 text-sm text-ink/75">{lesson.summary}</p>
              <p className="mt-3 text-sm text-violet">
                {lesson.level} · {lesson.duration}
                {progress?.practiced ? ' · practiced' : ''}
              </p>
              <button
                type="button"
                className="mt-4 rounded-full bg-purple px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
                disabled={locked}
                onClick={() => openLesson(lesson)}
              >
                {locked ? 'Locked on Free' : 'Open lesson'}
              </button>
            </article>
          )
        })}
      </div>
      )}

      {active ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-cream p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-magenta">{active.videoLabel}</p>
                <h2 className="font-display text-3xl text-purple">{active.title}</h2>
              </div>
              <button type="button" className="text-sm font-semibold text-purple" onClick={() => setActive(null)}>
                Close
              </button>
            </div>
            <div className="mt-4 flex h-40 items-center justify-center rounded-3xl bg-purple text-lavender">
              Video lesson preview · {active.duration}
            </div>
            <p className="mt-4 text-ink/80">{active.culturalNote}</p>
            <div className="mt-4 space-y-2 rounded-2xl bg-lavender p-4">
              {active.dialogue.map((line) => (
                <p key={`${line.speaker}-${line.line}`}>
                  <strong>{line.speaker}:</strong> {line.line}
                </p>
              ))}
            </div>
            <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-ink/80">
              {active.examples.map((example) => (
                <li key={example}>{example}</li>
              ))}
            </ul>
            {canAccessFullLibrary(plan) || active.freePreview ? (
              <div className="mt-5">
                <p className="font-semibold text-purple">{active.exercise.prompt}</p>
                <div className="mt-3 space-y-2">
                  {active.exercise.options.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setChoice(option)}
                      className={`block w-full rounded-2xl border px-4 py-2 text-left ${
                        choice === option ? 'border-magenta bg-lavender' : 'border-lavender-deep bg-warm'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="mt-4 rounded-full bg-magenta px-4 py-2 text-sm font-semibold text-white"
                  onClick={submitExercise}
                  disabled={!choice}
                >
                  Check answer
                </button>
                {libraryProgress[active.id]?.practiced ? (
                  <p className="mt-3 text-sm text-purple">
                    {libraryProgress[active.id]?.correct ? 'Correct. ' : 'Not quite. '}
                    {active.exercise.explanation}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  )
}
