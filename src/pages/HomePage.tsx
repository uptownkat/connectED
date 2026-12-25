import { ArrowRight, HeartHandshake, MessageCircle, Sparkles, Users } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PricingSection } from '../components/PricingSection'
import { SignInDialog } from '../components/SignInDialog'
import { TodaysRoomsPanel } from '../components/TodaysRoomsPanel'
import { LIBRARY_LESSONS } from '../data/library'
import { getRoomsForDate } from '../data/rooms'
import { formatRoomTime } from '../lib/format'
import { useApp } from '../context/app-context'
import heroPhoto from '../assets/hero-learner.jpg'

export function HomePage() {
  const { profile, signedIn } = useApp()
  const [signInOpen, setSignInOpen] = useState(false)
  const rooms = getRoomsForDate()
  const teasers = LIBRARY_LESSONS.slice(0, 3)

  return (
    <div>
      {signedIn ? (
        <section className="bg-gradient-to-br from-lavender via-cream to-warm">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-magenta">Welcome back</p>
              <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight text-purple sm:text-5xl">
                {profile?.displayName ? `${profile.displayName}, today’s rooms are ready` : 'Today’s rooms are ready'}
              </h1>
              <p className="mt-4 max-w-xl text-lg text-ink/80">
                Join a scheduled conversation, then keep practicing with the library and progress tracker.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/rooms"
                  className="inline-flex items-center gap-2 rounded-full bg-magenta px-5 py-3 text-sm font-semibold text-white hover:bg-purple"
                >
                  Open rooms dashboard <ArrowRight size={16} />
                </Link>
                {!profile?.onboardingComplete ? (
                  <Link
                    to="/onboarding"
                    className="inline-flex items-center gap-2 rounded-full border border-purple px-5 py-3 text-sm font-semibold text-purple hover:bg-white"
                  >
                    Take the proficiency quiz
                  </Link>
                ) : null}
              </div>
            </div>
            <TodaysRoomsPanel />
          </div>
        </section>
      ) : (
        <section className="relative overflow-hidden bg-gradient-to-br from-lavender via-cream to-warm">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-magenta">www.connect-ED.app</p>
              <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight text-purple sm:text-5xl">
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
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-full border border-purple px-5 py-3 text-sm font-semibold text-purple hover:bg-white"
                  onClick={() => setSignInOpen(true)}
                >
                  Sign in
                </button>
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl border border-lavender-deep/80 bg-warm shadow-xl">
              <img
                src={heroPhoto}
                alt="A learner smiling while practicing English on a tablet"
                className="aspect-[4/3] h-full w-full object-cover object-[35%_center]"
              />
            </div>
          </div>
        </section>
      )}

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
      <SignInDialog open={signInOpen} onClose={() => setSignInOpen(false)} />
    </div>
  )
}
