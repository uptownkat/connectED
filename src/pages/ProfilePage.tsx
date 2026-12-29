import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PlanSwitcher } from '../components/PlanSwitcher'
import { AGE_RANGES, COUNTRY_OPTIONS, INTEREST_OPTIONS } from '../data/interests'
import { useApp } from '../context/app-context'
import { detectBrowserTimeZone, formatTimeZoneLabel, timeZoneChoices } from '../lib/timezone'
import { planLabel } from '../services/plan'
import type { AgeRange, LearnerProfile, ProficiencyLevel } from '../types'

const LEVELS: ProficiencyLevel[] = ['High Beginner', 'Intermediate', 'Advanced']

export function ProfilePage() {
  const { profile, saveProfile, plan } = useApp()
  const [draft, setDraft] = useState<LearnerProfile>(
    profile ?? {
      displayName: '',
      proficiency: 'High Beginner',
      interests: ['Daily life'],
      ageRange: '25-34',
      country: '',
      timeZone: detectBrowserTimeZone(),
      quizResult: null,
      onboardingComplete: false,
      updatedAt: '2026-12-24T00:00:00.000Z',
    },
  )
  const [saved, setSaved] = useState(false)

  function toggleInterest(interest: string) {
    setDraft((current) => ({
      ...current,
      interests: current.interests.includes(interest)
        ? current.interests.filter((item) => item !== interest)
        : [...current.interests, interest],
    }))
  }

  function handleSave() {
    saveProfile({
      ...draft,
      displayName: draft.displayName.trim() || 'Learner',
      onboardingComplete: true,
      updatedAt: new Date().toISOString(),
    })
    setSaved(true)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">Learner profile</p>
      <h1 className="mt-2 font-display text-4xl text-purple">Your practice identity</h1>
      <p className="mt-3 text-ink/75">
        Current demo plan: <strong>{planLabel(plan)}</strong>
      </p>

      <div className="mt-6 rounded-3xl border border-lavender-deep bg-lavender p-5">
        <PlanSwitcher />
        <p className="mt-2 text-sm text-ink/70">
          Switch plans to preview gating for rooms, talking points, the library, matching, and progress quizzes.
        </p>
      </div>

      {!profile?.onboardingComplete ? (
        <p className="mt-6 rounded-2xl bg-warm p-4 text-sm">
          You have not finished onboarding yet.{' '}
          <Link to="/onboarding" className="font-semibold text-magenta">
            Take the proficiency quiz
          </Link>
        </p>
      ) : null}

      <section className="mt-6 rounded-3xl border border-lavender-deep bg-warm p-6">
        <label className="block text-sm font-medium">
          Display name
          <input
            className="mt-1 w-full rounded-2xl border border-lavender-deep bg-cream px-3 py-2"
            value={draft.displayName}
            onChange={(event) => setDraft({ ...draft, displayName: event.target.value })}
            placeholder="Enter your name"
          />
        </label>
        <label className="mt-4 block text-sm font-medium">
          Proficiency level
          <select
            className="mt-1 w-full rounded-2xl border border-lavender-deep bg-cream px-3 py-2"
            value={draft.proficiency}
            onChange={(event) => setDraft({ ...draft, proficiency: event.target.value as ProficiencyLevel })}
          >
            {LEVELS.map((level) => (
              <option key={level}>{level}</option>
            ))}
          </select>
        </label>
        <fieldset className="mt-4">
          <legend className="text-sm font-medium">Interests</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map((interest) => (
              <button
                key={interest}
                type="button"
                onClick={() => toggleInterest(interest)}
                className={`rounded-full px-3 py-1 text-sm ${
                  draft.interests.includes(interest) ? 'bg-purple text-white' : 'bg-lavender text-purple'
                }`}
              >
                {interest}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium">
            Age range
            <select
              className="mt-1 w-full rounded-2xl border border-lavender-deep bg-cream px-3 py-2"
              value={draft.ageRange}
              onChange={(event) => setDraft({ ...draft, ageRange: event.target.value as AgeRange })}
            >
              {AGE_RANGES.map((range) => (
                <option key={range}>{range}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium">
            Country
            <select
              className="mt-1 w-full rounded-2xl border border-lavender-deep bg-cream px-3 py-2"
              value={draft.country}
              onChange={(event) => setDraft({ ...draft, country: event.target.value })}
            >
              <option value="">Select a country</option>
              {COUNTRY_OPTIONS.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium sm:col-span-2">
            Time zone
            <select
              className="mt-1 w-full rounded-2xl border border-lavender-deep bg-cream px-3 py-2"
              value={draft.timeZone}
              onChange={(event) => setDraft({ ...draft, timeZone: event.target.value })}
            >
              {timeZoneChoices(draft.timeZone).map((item) => (
                <option key={item} value={item}>
                  {formatTimeZoneLabel(item)}
                </option>
              ))}
            </select>
          </label>
        </div>
        {draft.quizResult ? (
          <p className="mt-4 text-sm text-violet">
            Last quiz: {draft.quizResult.level} · {draft.quizResult.percent}%
          </p>
        ) : null}
        <button
          type="button"
          className="mt-6 rounded-full bg-magenta px-4 py-2 text-sm font-semibold text-white"
          onClick={handleSave}
        >
          Save changes
        </button>
        {saved ? <p className="mt-2 text-sm text-purple">Profile saved on this device.</p> : null}
      </section>
    </div>
  )
}
