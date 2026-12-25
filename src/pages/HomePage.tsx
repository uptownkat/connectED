import { ArrowRight, HeartHandshake, MessageCircle, Sparkles, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PricingSection } from '../components/PricingSection'
import { Wordmark } from '../components/Wordmark'
import { LIBRARY_LESSONS } from '../data/library'
import { getRoomsForDate } from '../data/rooms'
import { formatRoomTime } from '../lib/format'
import { useApp } from '../context/app-context'

export function HomePage() {
  const { profile } = useApp()
  const rooms = getRoomsForDate()
  const teasers = LIBRARY_LESSONS.slice(0, 3)

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-lavender via-cream to-warm">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-magenta">www.connect-ED.app</p>
            <div className="mt-4 flex items-center">
              <Wordmark size="lg" />
            </div>
            <h1 className="mt-4 font-display text-4xl leading-tight tracking-tight text-purple sm:text-5xl">
              comfortably conversational
            </h1>
            <p className="mt-4 max-w-xl text-lg text-ink/80">
              Improving English fluency and building global connections through real conversations and
              cultural exchange.
            </p>
            <p className="mt-3 text-sm font-medium text-violet">
              Practice Makes Progress · Improve English Proficiency Through Global Connections
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/onboarding"
                className="inline-flex items-center gap-2 rounded-full bg-magenta px-5 py-3 text-sm font-semibold text-white hover:bg-purple"
              >
                Take the proficiency quiz <ArrowRight size={16} />
              </Link>
              <Link
                to="/rooms"
                className="inline-flex items-center gap-2 rounded-full border border-purple px-5 py-3 text-sm font-semibold text-purple hover:bg-white"
              >
                Browse today’s drop-in rooms
              </Link>
            </div>
          </div>
          <div className="rounded-[2rem] border border-lavender-deep bg-warm p-6 shadow-xl">
            <p className="text-sm font-semibold text-magenta">Today’s rooms</p>
            <div className="mt-4 space-y-3">
              {rooms.map((room) => (
                <div key={room.id} className="rounded-2xl bg-lavender px-4 py-3">
                  <p className="font-semibold text-purple">{room.title}</p>
                  <p className="text-sm text-ink/70">
                    {formatRoomTime(room.startsAt, profile?.timeZone)} · {room.level} · {room.participantCount} joined
                  </p>
                </div>
              ))}
            </div>
            <Link to="/rooms" className="mt-4 inline-block text-sm font-semibold text-magenta">
              See RSVP and join links →
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">Why connect-ED, not an AI app?</p>
        <h2 className="mt-2 max-w-3xl font-display text-3xl text-purple sm:text-4xl">
          Fluency grows in real conversation, with real people.
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Users,
              title: 'Human cultural exchange',
              body: 'Practice with peers from other countries. Hear how people actually greet, joke, and explain daily life.',
            },
            {
              icon: MessageCircle,
              title: 'Real humor and timing',
              body: 'AI can correct a sentence. A person can laugh, pause, and help you find the natural next line.',
            },
            {
              icon: HeartHandshake,
              title: 'Peer connection',
              body: 'Low-pressure rooms and matching help you build a small network of people who want to speak, too.',
            },
          ].map((item) => (
            <article key={item.title} className="rounded-3xl border border-lavender-deep bg-warm p-6">
              <item.icon className="text-magenta" />
              <h3 className="mt-4 font-display text-2xl text-purple">{item.title}</h3>
              <p className="mt-2 text-ink/75">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-lavender/60 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">Drop-in rooms</p>
              <h2 className="mt-2 font-display text-3xl text-purple">Two or three topics, every day, at fixed times</h2>
            </div>
            <Link to="/rooms" className="hidden text-sm font-semibold text-magenta sm:inline">
              Open rooms dashboard
            </Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {rooms.map((room) => (
              <article key={room.id} className="rounded-3xl bg-warm p-6 shadow-sm">
                <p className="text-sm font-semibold text-blue">{formatRoomTime(room.startsAt, profile?.timeZone)}</p>
                <h3 className="mt-2 font-display text-2xl text-purple">{room.topic}</h3>
                <p className="mt-2 text-sm text-ink/75">{room.description}</p>
                <p className="mt-4 text-sm text-violet">
                  {room.level} · Hosted by {room.hostName}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-center gap-2 text-magenta">
          <Sparkles size={18} />
          <p className="text-sm font-semibold uppercase tracking-[0.2em]">Resource library</p>
        </div>
        <h2 className="mt-2 font-display text-3xl text-purple">Idioms, slang, and everyday colloquialisms</h2>
        <p className="mt-3 max-w-2xl text-ink/75">
          Learn the phrases people actually say, then try them in a room. Two preview lessons are free.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {teasers.map((lesson) => (
            <article key={lesson.id} className="rounded-3xl border border-lavender-deep bg-warm p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-violet">{lesson.kind}</p>
              <h3 className="mt-2 font-display text-2xl text-purple">{lesson.title}</h3>
              <p className="mt-2 text-sm text-ink/75">{lesson.summary}</p>
            </article>
          ))}
        </div>
        <Link to="/library" className="mt-6 inline-flex text-sm font-semibold text-magenta">
          Browse the library →
        </Link>
      </section>

      <PricingSection />
    </div>
  )
}
