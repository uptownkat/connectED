import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getRoomById } from '../data/rooms'
import { useApp } from '../context/app-context'
import { formatTimer } from '../lib/format'
import { canUseFullTalkingPoints } from '../services/plan'

export function GuidePage() {
  const { roomId = '' } = useParams()
  const { plan, markRoomCompleted, completedRoomIds } = useApp()
  const room = getRoomById(roomId)
  const phases = useMemo(() => {
    if (!room) return []
    return room.talkingPoints.phases.filter((phase) => canUseFullTalkingPoints(plan) || !phase.paidOnly)
  }, [plan, room])
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [promptIndex, setPromptIndex] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)
  const completed = room ? completedRoomIds.includes(room.id) : false

  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000)
    return () => window.clearInterval(timer)
  }, [running])

  const safePhaseIndex = phaseIndex >= phases.length ? 0 : phaseIndex
  const phase = phases[safePhaseIndex]
  const safePromptIndex = phase && promptIndex >= phase.prompts.length ? 0 : promptIndex
  const prompt = phase?.prompts[safePromptIndex]

  if (!room) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="font-display text-3xl text-purple">Guide not found</h1>
        <Link to="/rooms" className="mt-4 inline-block text-magenta">
          Back to rooms
        </Link>
      </div>
    )
  }

  function nextPrompt() {
    if (!phase) return
    if (safePromptIndex < phase.prompts.length - 1) {
      setPromptIndex(safePromptIndex + 1)
      return
    }
    if (safePhaseIndex < phases.length - 1) {
      setPhaseIndex(safePhaseIndex + 1)
      setPromptIndex(0)
    }
  }

  function previousPrompt() {
    if (safePromptIndex > 0) {
      setPromptIndex(safePromptIndex - 1)
      return
    }
    if (safePhaseIndex > 0) {
      const previous = phases[safePhaseIndex - 1]
      setPhaseIndex(safePhaseIndex - 1)
      setPromptIndex(previous.prompts.length - 1)
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">In-call companion</p>
      <h1 className="mt-2 font-display text-4xl text-purple">{room.title}</h1>
      <p className="mt-2 text-ink/75">
        Keep this guide beside Zoom, Meet, or Whereby so the conversation always has a next question.
      </p>
      <p className="mt-2 text-sm text-violet">{room.topic}</p>

      <div className="mt-6 flex flex-wrap items-center gap-3 rounded-3xl bg-lavender p-4">
        <p className="font-display text-3xl text-purple">{formatTimer(seconds)}</p>
        <button type="button" className="rounded-full bg-purple px-4 py-2 text-sm font-semibold text-white" onClick={() => setRunning(true)}>
          Start
        </button>
        <button type="button" className="rounded-full bg-warm px-4 py-2 text-sm font-semibold text-purple" onClick={() => setRunning(false)}>
          Pause
        </button>
        <button
          type="button"
          className="rounded-full bg-warm px-4 py-2 text-sm font-semibold text-purple"
          onClick={() => {
            setRunning(false)
            setSeconds(0)
          }}
        >
          Reset
        </button>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {phases.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setPhaseIndex(index)
              setPromptIndex(0)
            }}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              index === safePhaseIndex ? 'bg-magenta text-white' : 'bg-lavender text-purple'
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>

      {!canUseFullTalkingPoints(plan) ? (
        <p className="mt-4 rounded-2xl bg-warm px-4 py-3 text-sm text-ink/75">
          Free plan includes basic talking points: Warm-Up and Main Topic. Founding Member and Paid unlock Cultural
          Exchange and the Idiom Challenge.
        </p>
      ) : null}

      {phase && prompt ? (
        <section className="mt-6 rounded-3xl border border-lavender-deep bg-warm p-6">
          <p className="text-sm font-semibold text-violet">
            {phase.title} · about {phase.minutes} minutes
          </p>
          <p className="mt-1 text-sm text-ink/70">{phase.summary}</p>
          <h2 className="mt-4 font-display text-3xl text-purple">{prompt.text}</h2>
          {prompt.followUp ? <p className="mt-3 text-ink/80">Follow-up: {prompt.followUp}</p> : null}
          <p className="mt-4 text-sm text-violet">
            Prompt {safePromptIndex + 1} of {phase.prompts.length}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className="rounded-full border border-purple px-4 py-2 text-sm font-semibold text-purple" onClick={previousPrompt}>
              Previous
            </button>
            <button type="button" className="rounded-full bg-purple px-4 py-2 text-sm font-semibold text-white" onClick={nextPrompt}>
              Next prompt
            </button>
            <button
              type="button"
              className="rounded-full bg-magenta px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
              disabled={completed}
              onClick={() => markRoomCompleted(room.id)}
            >
              {completed ? 'Session marked complete' : 'Mark session complete'}
            </button>
          </div>
        </section>
      ) : null}
    </div>
  )
}
