import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AGE_RANGES, COUNTRY_OPTIONS, INTEREST_OPTIONS } from '../data/interests'
import { CATEGORY_LABELS, ONBOARDING_QUESTIONS } from '../data/quiz'
import { useApp } from '../context/app-context'
import { detectBrowserTimeZone, formatTimeZoneLabel, timeZoneChoices } from '../lib/timezone'
import { isQuizComplete, scoreQuiz } from '../services/quiz'
import type { AgeRange, LearnerProfile, QuizResult } from '../types'

const STEPS = ['Quiz', 'Score', 'Profile'] as const

const FIELD_CLASS =
  'mt-1 w-full rounded-2xl border border-[#C9E4D6] bg-white px-3 py-2 outline-none focus:border-purple'

export function OnboardingPage() {
  const { saveProfile, addProgressAttempt, profile } = useApp()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [result, setResult] = useState<QuizResult | null>(null)
  const [displayName, setDisplayName] = useState(profile?.displayName ?? '')
  const [interests, setInterests] = useState<string[]>(profile?.interests ?? ['Daily life'])
  const [ageRange, setAgeRange] = useState<AgeRange>(profile?.ageRange ?? '25-34')
  const [country, setCountry] = useState(profile?.country ?? '')
  const [timeZone, setTimeZone] = useState(profile?.timeZone ?? detectBrowserTimeZone())
  const zones = useMemo(() => timeZoneChoices(timeZone, detectBrowserTimeZone()), [timeZone])

  const question = ONBOARDING_QUESTIONS[index]
  const progress = useMemo(
    () => Math.round(((index + (answers[question.id] ? 1 : 0)) / ONBOARDING_QUESTIONS.length) * 100),
    [answers, index, question.id],
  )

  function choose(optionId: string) {
    setAnswers((current) => ({ ...current, [question.id]: optionId }))
  }

  function nextQuestion() {
    if (index < ONBOARDING_QUESTIONS.length - 1) {
      setIndex((value) => value + 1)
      return
    }
    if (!isQuizComplete(ONBOARDING_QUESTIONS, answers)) return
    const scored = scoreQuiz(ONBOARDING_QUESTIONS, answers)
    setResult(scored)
    setStep(1)
  }

  function toggleInterest(interest: string) {
    setInterests((current) =>
      current.includes(interest) ? current.filter((item) => item !== interest) : [...current, interest],
    )
  }

  function saveOnboardingProfile() {
    if (!result) return false
    const nextProfile: LearnerProfile = {
      displayName: displayName.trim() || 'New learner',
      proficiency: result.level,
      interests,
      ageRange,
      country,
      timeZone,
      quizResult: result,
      onboardingComplete: true,
      updatedAt: new Date().toISOString(),
    }
    saveProfile(nextProfile)
    addProgressAttempt({
      id: `onboarding-${Date.now()}`,
      takenAt: result.completedAt,
      percent: result.percent,
      level: result.level,
      breakdown: result.breakdown,
      source: 'onboarding',
    })
    return true
  }

  function finish() {
    if (!saveOnboardingProfile()) return
    navigate('/')
  }

  function skipToRooms() {
    if (!saveOnboardingProfile()) return
    navigate('/rooms')
  }

  return (
    <div className="flex-1 bg-[linear-gradient(180deg,#DCEFE6_0%,#EAF6F0_52%,#F4FBF7_100%)]">
      <div className="mx-auto max-w-3xl px-4 py-12">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">Onboarding</p>
        <h1 className="mt-2 font-display text-4xl text-purple">Find your conversation level</h1>
        <p className="mt-3 max-w-2xl text-ink/75">
          Answer a short quiz, then add a few profile details so we can place you with suitable conversation partners.
        </p>
        <div className="mt-6 flex gap-2">
          {STEPS.map((label, stepIndex) => (
            <div
              key={label}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                stepIndex === step ? 'bg-purple text-white' : 'bg-white/80 text-purple'
              }`}
            >
              {label}
            </div>
          ))}
        </div>

        {step === 0 ? (
          <section className="mt-8 rounded-3xl border border-[#C9E4D6] bg-white p-6 shadow-sm">
            <div className="h-2 overflow-hidden rounded-full bg-[#DCEFE6]">
              <div className="h-full bg-magenta" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-4 text-sm text-violet">
              Question {index + 1} of {ONBOARDING_QUESTIONS.length} · {CATEGORY_LABELS[question.category]}
            </p>
            <h2 className="mt-2 font-display text-2xl text-purple">{question.prompt}</h2>
            {question.helper ? <p className="mt-2 text-sm text-ink/70">{question.helper}</p> : null}
            <div className="mt-5 space-y-3">
              {question.options.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => choose(option.id)}
                  className={`block w-full rounded-2xl border px-4 py-3 text-left ${
                    answers[question.id] === option.id
                      ? 'border-magenta bg-[#F3EAF8]'
                      : 'border-[#C9E4D6] bg-[#F7FCF9] hover:border-violet'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <div className="mt-6 flex justify-between">
              <button
                type="button"
                className="text-sm font-semibold text-purple disabled:opacity-40"
                disabled={index === 0}
                onClick={() => setIndex((value) => value - 1)}
              >
                Back
              </button>
              <button
                type="button"
                className="rounded-full bg-purple px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
                disabled={!answers[question.id]}
                onClick={nextQuestion}
              >
                {index === ONBOARDING_QUESTIONS.length - 1 ? 'See my score' : 'Next'}
              </button>
            </div>
          </section>
        ) : null}

        {step === 1 && result ? (
          <section className="mt-8 rounded-3xl border border-[#C9E4D6] bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-magenta">Your placement</p>
            <h2 className="mt-2 font-display text-4xl text-purple">{result.level}</h2>
            <p className="mt-2 text-ink/75">
              Score {result.totalEarned} / {result.totalPossible} · {result.percent}%
            </p>
            <div className="mt-6 space-y-4">
              {result.breakdown.map((item) => (
                <div key={item.category}>
                  <div className="flex justify-between text-sm">
                    <span>{item.label}</span>
                    <span>
                      {item.earned}/{item.possible} · {item.percent}%
                    </span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-[#DCEFE6]">
                    <div className="h-2 rounded-full bg-violet" style={{ width: `${item.percent}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="mt-6 rounded-full bg-magenta px-4 py-2 text-sm font-semibold text-white"
              onClick={() => setStep(2)}
            >
              Continue to profile
            </button>
          </section>
        ) : null}

        {step === 2 ? (
          <section className="mt-8 rounded-3xl border border-[#C9E4D6] bg-white p-6 shadow-sm">
            <h2 className="font-display text-2xl text-purple">Set up your learner profile</h2>
            <p className="mt-2 text-sm text-ink/70">
              These details help match you with conversation partners. You can change them later on your profile page.
            </p>
            <label className="mt-4 block text-sm font-medium">
              Display name
              <input
                className={FIELD_CLASS}
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                placeholder="Enter your name"
                autoComplete="nickname"
              />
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
                      interests.includes(interest) ? 'bg-purple text-white' : 'bg-[#EAF6F0] text-purple'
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
                  className={FIELD_CLASS}
                  value={ageRange}
                  onChange={(event) => setAgeRange(event.target.value as AgeRange)}
                >
                  {AGE_RANGES.map((range) => (
                    <option key={range}>{range}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium">
                Country
                <select
                  className={FIELD_CLASS}
                  value={country}
                  onChange={(event) => setCountry(event.target.value)}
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
                  className={FIELD_CLASS}
                  value={timeZone}
                  onChange={(event) => setTimeZone(event.target.value)}
                >
                  {zones.map((item) => (
                    <option key={item} value={item}>
                      {formatTimeZoneLabel(item)}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                className="rounded-full bg-magenta px-4 py-2 text-sm font-semibold text-white"
                onClick={finish}
              >
                Save profile
              </button>
              <button
                type="button"
                className="rounded-full border border-purple px-4 py-2 text-sm font-semibold text-purple"
                onClick={skipToRooms}
              >
                Skip to rooms
              </button>
            </div>
          </section>
        ) : null}
      </div>
    </div>
  )
}
