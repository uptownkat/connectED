import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { UpgradePrompt } from '../components/UpgradePrompt'
import { INTEREST_OPTIONS } from '../data/interests'
import { SAMPLE_PEERS } from '../data/peers'
import { getRoomsForDate } from '../data/rooms'
import { useApp } from '../context/app-context'
import { formatRoomTime } from '../lib/format'
import { matchPeers } from '../services/matching'
import { canAccessMatching, monthlyRoomLimit, planLabel, weeklyRoomLimit } from '../services/plan'
import { roomsUsedThisMonth } from '../services/rooms'
import { filterRooms } from '../services/rooms'
import type { VideoProvider } from '../types'

const LEVELS = ['all', 'High Beginner', 'Intermediate', 'Advanced']

export function RoomsPage() {
  const app = useApp()
  const [tab, setTab] = useState<'rooms' | 'matching'>('rooms')
  const [level, setLevel] = useState('all')
  const [interest, setInterest] = useState('all')
  const [notice, setNotice] = useState('')
  const [note, setNote] = useState('Would you like a 20-minute practice chat this week?')
  const [today] = useState(() => new Date())
  const rooms = useMemo(() => filterRooms(getRoomsForDate(today), { level, interest }), [today, level, interest])
  const weeklyLimit = weeklyRoomLimit(app.plan)
  const monthlyLimit = monthlyRoomLimit(app.plan)
  const monthlyCount = roomsUsedThisMonth(app.weeklyRsvps, today)
  const matches = useMemo(() => {
    const profile = app.profile ?? {
      displayName: 'Guest',
      proficiency: 'Intermediate' as const,
      interests: ['Daily life', 'Travel'],
      ageRange: '25-34' as const,
      country: 'Brazil',
      timeZone: 'America/Sao_Paulo',
      quizResult: null,
      onboardingComplete: false,
      updatedAt: '2026-12-24T00:00:00.000Z',
    }
    return matchPeers(profile, SAMPLE_PEERS)
  }, [app.profile])

  function handleRsvp(roomId: string) {
    const result = app.toggleRsvp(roomId)
    setNotice(result.ok ? '' : result.reason ?? 'Unable to RSVP.')
  }

  function joinLink(roomId: string, fallback: string) {
    return app.meetingLinks[roomId] || fallback
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">Practice dashboard</p>
      <h1 className="mt-2 font-display text-4xl text-purple">Drop-in rooms and smart matching</h1>
      <p className="mt-3 max-w-2xl text-ink/75">
        Scheduled rooms keep v1 moving: fixed times, clear topics, and no waiting for a cold start.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          className={`rounded-full px-4 py-2 text-sm font-semibold ${tab === 'rooms' ? 'bg-purple text-white' : 'bg-lavender text-purple'}`}
          onClick={() => setTab('rooms')}
        >
          Scheduled Drop-In Rooms
        </button>
        <button
          type="button"
          className={`rounded-full px-4 py-2 text-sm font-semibold ${tab === 'matching' ? 'bg-purple text-white' : 'bg-lavender text-purple'}`}
          onClick={() => setTab('matching')}
        >
          1-on-1 Smart Matching
        </button>
        <span className="rounded-full bg-warm px-3 py-2 text-sm text-violet">
          {planLabel(app.plan)} ·{' '}
          {monthlyLimit !== null
            ? `${monthlyCount} / ${monthlyLimit} room used this month`
            : weeklyLimit === null
              ? 'Unlimited rooms this week'
              : `${app.weeklyCount} / ${weeklyLimit} rooms used this week`}
        </span>
      </div>

      {notice ? (
        <div className="fixed bottom-4 left-1/2 z-30 flex w-[min(92vw,36rem)] -translate-x-1/2 items-start justify-between gap-3 rounded-2xl border border-magenta/30 bg-lavender px-4 py-3 text-sm text-purple shadow-lg">
          <p>{notice}</p>
          <button type="button" className="font-semibold" onClick={() => setNotice('')}>
            Dismiss
          </button>
        </div>
      ) : null}

      {tab === 'rooms' ? (
        <section className="mt-8">
          <div className="flex flex-wrap gap-3">
            <select
              aria-label="Filter by level"
              className="rounded-full border border-lavender-deep bg-warm px-3 py-2 text-sm"
              value={level}
              onChange={(event) => setLevel(event.target.value)}
            >
              {LEVELS.map((item) => (
                <option key={item} value={item}>
                  {item === 'all' ? 'All levels' : item}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter by interest"
              className="rounded-full border border-lavender-deep bg-warm px-3 py-2 text-sm"
              value={interest}
              onChange={(event) => setInterest(event.target.value)}
            >
              <option value="all">All interests</option>
              {INTEREST_OPTIONS.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          {rooms.length === 0 ? (
            <p className="mt-6 rounded-3xl border border-lavender-deep bg-warm p-6 text-ink/75">
              No rooms match these filters. Try another level or interest.
            </p>
          ) : (
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            {rooms.map((room) => {
              const rsvped = app.isRsvped(room.id)
              const customLink = app.meetingLinks[room.id] ?? ''
              return (
                <article key={room.id} className="rounded-3xl border border-lavender-deep bg-warm p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-blue">{formatRoomTime(room.startsAt, app.profile?.timeZone)}</p>
                      <h2 className="mt-1 font-display text-2xl text-purple">{room.title}</h2>
                    </div>
                    <span className="rounded-full bg-lavender px-3 py-1 text-xs font-semibold text-purple">{room.level}</span>
                  </div>
                  <p className="mt-2 text-ink/80">{room.topic}</p>
                  <p className="mt-2 text-sm text-ink/70">{room.description}</p>
                  <p className="mt-3 text-sm text-violet">
                    {room.participantCount + (rsvped ? 1 : 0)} / {room.capacity} going · Host {room.hostName}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      className={`rounded-full px-4 py-2 text-sm font-semibold ${rsvped ? 'bg-magenta text-white' : 'bg-purple text-white'}`}
                      onClick={() => handleRsvp(room.id)}
                    >
                      {rsvped ? 'RSVP’d — tap to cancel' : 'RSVP'}
                    </button>
                    <Link
                      to={`/guide/${room.id}`}
                      className="rounded-full border border-purple px-4 py-2 text-sm font-semibold text-purple"
                    >
                      Open In-Call Guide
                    </Link>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {(['zoom', 'meet', 'whereby'] as VideoProvider[]).map((provider) => (
                      <a
                        key={provider}
                        href={joinLink(room.id, room.defaultLinks[provider])}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full bg-lavender px-3 py-1 text-xs font-semibold uppercase tracking-wide text-purple"
                      >
                        Join {provider}
                      </a>
                    ))}
                  </div>
                  {notice && !rsvped ? (
                    <p className="mt-3 text-sm font-medium text-magenta">{notice}</p>
                  ) : null}
                  <label className="mt-4 block text-sm">
                    Editable meeting link
                    <input
                      className="mt-1 w-full rounded-2xl border border-lavender-deep bg-cream px-3 py-2"
                      placeholder="Paste a Zoom, Meet, or Whereby URL"
                      value={customLink}
                      onChange={(event) => app.setMeetingLink(room.id, event.target.value)}
                    />
                  </label>
                </article>
              )
            })}
          </div>
          )}
        </section>
      ) : (
        <section className="mt-8">
          {!canAccessMatching(app.plan) ? (
            <UpgradePrompt
              title="1-on-1 matching is part of Premium"
              body="Free learners can still join scheduled drop-in rooms. Upgrade in the demo switcher to preview peer matches, reasons, and session requests."
            />
          ) : (
            <div className="space-y-5">
              {!app.profile ? (
                <p className="rounded-2xl bg-lavender px-4 py-3 text-sm">
                  Complete your profile for tighter matches.{' '}
                  <Link to="/onboarding" className="font-semibold text-magenta">
                    Start onboarding
                  </Link>
                </p>
              ) : null}
              <label className="block text-sm font-medium">
                Session request note
                <input
                  className="mt-1 w-full rounded-2xl border border-lavender-deep bg-warm px-3 py-2"
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                />
              </label>
              {matches.map((match) => {
                const requested = app.matchRequests.some(
                  (request) => request.peerId === match.peer.id && request.status === 'pending',
                )
                return (
                <article key={match.peer.id} className="rounded-3xl border border-lavender-deep bg-warm p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="font-display text-2xl text-purple">{match.peer.name}</h2>
                      <p className="text-sm text-violet">
                        {match.peer.proficiency} · {match.peer.country} · {match.peer.ageRange}
                      </p>
                    </div>
                    <span className="rounded-full bg-lavender px-3 py-1 text-sm font-semibold text-purple">
                      Match {match.score}
                    </span>
                  </div>
                  <p className="mt-3 text-ink/80">{match.peer.bio}</p>
                  <ul className="mt-3 space-y-1 text-sm text-ink/70">
                    {match.reasons.map((reason) => (
                      <li key={reason}>• {reason}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="mt-4 rounded-full bg-magenta px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
                    disabled={requested}
                    onClick={() => app.requestMatch(match.peer.id, match.peer.name, note)}
                  >
                    {requested ? 'Session requested' : 'Request a session'}
                  </button>
                </article>
                )
              })}
              {app.matchRequests.length > 0 ? (
                <div className="rounded-3xl bg-lavender p-5">
                  <h3 className="font-display text-xl text-purple">Your session requests</h3>
                  <ul className="mt-3 space-y-2 text-sm">
                    {app.matchRequests.map((request) => (
                      <li key={request.id}>
                        {request.peerName} · {request.status} · {request.note}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          )}
        </section>
      )}
    </div>
  )
}
