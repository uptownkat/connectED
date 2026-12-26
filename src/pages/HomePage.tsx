import { ArrowRight, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChomskyQuote } from '../components/ChomskyQuote'
import { HowItWorksSection } from '../components/HowItWorksSection'
import { PricingSection } from '../components/PricingSection'
import { SignInDialog } from '../components/SignInDialog'
import { SocialActivitySection } from '../components/SocialActivitySection'
import { TodaysRoomsPanel } from '../components/TodaysRoomsPanel'
import { LIBRARY_LESSONS } from '../data/library'
import { getRoomsForDate } from '../data/rooms'
import { formatRoomTime } from '../lib/format'
import { useApp } from '../context/app-context'
import heroCutout from '../assets/hero-learner-cutout.png'
import dropInCall from '../assets/drop-in-call.jpg'

export function HomePage() {
  const { profile, signedIn } = useApp()
  const [signInOpen, setSignInOpen] = useState(false)
  const rooms = getRoomsForDate()
  const teasers = LIBRARY_LESSONS.slice(0, 3)

  return (
    <div>
      <div className="bg-[linear-gradient(180deg,#E6EEF6_0%,#EEF3F8_55%,#F5F8FC_100%)]">
      {signedIn ? (
        <section>
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-magenta">Welcome back</p>
              <h1 className="mt-3 font-display text-4xl leading-tight text-purple sm:text-5xl">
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
        <section className="relative flex min-h-[620px] items-center overflow-hidden lg:min-h-[650px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(65,127,207,0.16)_0%,rgba(230,238,246,0.55)_42%,transparent_72%)] blur-2xl sm:h-[34rem] sm:w-[34rem]"
          />
          <div className="relative mx-auto grid w-full max-w-6xl gap-8 px-4 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:py-12">
            <div className="lg:py-8">
              <h1 className="font-display text-4xl leading-tight text-purple sm:text-5xl">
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
            <div className="relative flex items-center justify-center lg:justify-end">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-8 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(245,248,252,0.98)_0%,rgba(230,238,246,0.7)_46%,transparent_72%)] blur-xl lg:h-72 lg:w-72"
              />
              <img
                src={heroCutout}
                alt="A learner smiling while practicing English on a tablet"
                className="relative z-10 h-auto w-full max-w-[22rem] object-contain sm:max-w-[26rem] lg:max-h-[520px] lg:w-auto lg:max-w-[28rem]"
              />
            </div>
          </div>
        </section>
      )}

      </div>

      <SocialActivitySection />
      <HowItWorksSection />

      <section id="rooms" className="scroll-mt-24 bg-[#FAF1F6] py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">Drop-in rooms</p>
              <h2 className="mt-2 font-display text-3xl text-purple">Two or three topics, every day, at fixed times</h2>
              <p className="mt-3 max-w-xl text-ink/75">
                Join a scheduled conversation with peers, then keep the same topic going with the people you meet.
              </p>
              {signedIn ? (
                <Link to="/rooms" className="mt-5 inline-flex text-sm font-semibold text-magenta">
                  Open rooms dashboard
                </Link>
              ) : (
                <Link to="/onboarding" className="mt-5 inline-flex text-sm font-semibold text-magenta">
                  Start free to join a room →
                </Link>
              )}
            </div>
            <img
              src={dropInCall}
              alt="A learner joining a four-person video call on a laptop"
              className="aspect-[2.2/1] w-full rounded-3xl object-cover object-center shadow-md shadow-purple/10"
            />
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {rooms.map((room) => (
              <article key={room.id} className="rounded-3xl bg-white p-6 shadow-sm">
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

      <section id="library" className="scroll-mt-24 bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-4">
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
            <article key={lesson.id} className="rounded-3xl border border-[#E6EEF6] bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-violet">{lesson.kind}</p>
              <h3 className="mt-2 font-display text-2xl text-purple">{lesson.title}</h3>
              <p className="mt-2 text-sm text-ink/75">{lesson.summary}</p>
            </article>
          ))}
        </div>
        {signedIn ? (
          <Link to="/library" className="mt-6 flex w-fit text-sm font-semibold text-magenta">
            Browse the library →
          </Link>
        ) : (
          <Link to="/onboarding" className="mt-6 flex w-fit text-sm font-semibold text-magenta">
            Start free to preview the library →
          </Link>
        )}
        </div>
      </section>

      <PricingSection />
      <ChomskyQuote />
      <SignInDialog open={signInOpen} onClose={() => setSignInOpen(false)} />
    </div>
  )
}
