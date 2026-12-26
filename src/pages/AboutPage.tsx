import { ArrowRight, Play } from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import aboutBenefitsVector from '../assets/about-benefits-vector.jpg'
import aboutHeroVector from '../assets/about-hero-vector.jpg'

const CITIES = ['Seoul', 'São Paulo', 'Madrid', 'Tokyo', 'Warsaw', 'Mexico City']

const PILLARS = [
  {
    title: 'Peer-to-Peer Practice',
    body: 'Practice live with global peers at your level so speaking English feels social, supportive, and natural.',
    icon: <PeerPracticeIcon />,
  },
  {
    title: 'Conversation Guides',
    body: 'Structured in-call talking points and idiom prompts designed to keep every session flowing smoothly.',
    icon: <GuidesIcon />,
  },
  {
    title: 'Practice Exercises',
    body: 'Bite-sized videos and everyday expressions to reinforce what you learn between live conversations.',
    icon: <ExercisesIcon />,
  },
  {
    title: 'Network of Conversation Partners',
    body: 'Smart matching across time zones, interests, and proficiency levels so you build real friendships.',
    icon: <NetworkIcon />,
  },
]

const STATS = [
  {
    value: '75%',
    body: 'of the world’s 1.5 billion English speakers learned it as a second language',
  },
  {
    value: '80%',
    body: 'of countries rank real-time speaking or listening as their weakest English skill',
  },
  {
    value: '57 pts',
    body: 'average gap by which global speaking scores trail reading scores',
  },
  {
    value: '72%',
    body: 'of global professionals say stronger English would make their job easier',
  },
]

const BENEFITS = [
  {
    title: 'Compatible Speaking Partners',
    body: 'Based on your proficiency assessment, you practice with learners at a similar level—creating a balanced, comfortable flow in every session.',
    icon: <PartnersBadgeIcon />,
  },
  {
    title: 'Instructor-Led Sessions (VIP)',
    body: 'Get guidance, constructive feedback, and natural-phrasing corrections from native instructors to level up faster.',
    icon: <InstructorBadgeIcon />,
  },
  {
    title: 'Improve Social Skills in English',
    body: 'Gain the confidence to comfortably start and hold conversations in English. The more you participate, the faster your fluency grows.',
    icon: <SocialBadgeIcon />,
  },
  {
    title: 'Structured & Balanced Path',
    body: 'Combining passive listening and active live speaking using English as it’s actually spoken in everyday life.',
    icon: <PathBadgeIcon />,
  },
]

function IconFrame({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 52 52" className="h-[46px] w-[46px]" fill="none" aria-hidden="true">
      {children}
    </svg>
  )
}

function PeerPracticeIcon() {
  return (
    <IconFrame>
      <rect x="8" y="12" width="24" height="18" rx="3" stroke="#417FCF" strokeWidth="2" />
      <circle cx="16" cy="21" r="3.2" stroke="#417FCF" strokeWidth="2" />
      <path d="M21.5 24.5c.7-1.6 1.8-2.4 3.2-2.4" stroke="#417FCF" strokeWidth="2" strokeLinecap="round" />
      <rect x="20" y="20" width="24" height="18" rx="3" stroke="#33015D" strokeWidth="2" />
      <circle cx="28.5" cy="29" r="3.2" stroke="#33015D" strokeWidth="2" />
      <path d="M34 32.4c.8-1.7 2-2.5 3.5-2.5s2.7.8 3.5 2.5" stroke="#33015D" strokeWidth="2" strokeLinecap="round" />
    </IconFrame>
  )
}

function GuidesIcon() {
  return (
    <IconFrame>
      <rect x="13" y="8" width="26" height="36" rx="3" stroke="#33015D" strokeWidth="2" />
      <path d="M20 8.5h12v4H20z" stroke="#33015D" strokeWidth="2" strokeLinejoin="round" />
      <path d="M19 20h14M19 26h14M19 32h9" stroke="#417FCF" strokeWidth="2" strokeLinecap="round" />
      <path d="M19 38.5 21.2 40.6 25.5 36" stroke="#33015D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </IconFrame>
  )
}

function ExercisesIcon() {
  return (
    <IconFrame>
      <path d="M12 14h16a3 3 0 0 1 3 3v24H15a3 3 0 0 1-3-3V14Z" stroke="#33015D" strokeWidth="2" strokeLinejoin="round" />
      <path d="M31 17h9a3 3 0 0 1 3 3v21H31" stroke="#417FCF" strokeWidth="2" strokeLinejoin="round" />
      <path d="M18 22h8M18 27h8" stroke="#417FCF" strokeWidth="2" strokeLinecap="round" />
      <circle cx="36.5" cy="33.5" r="6" stroke="#33015D" strokeWidth="2" />
      <path d="M35 31.2v4.6l3.6-2.3-3.6-2.3Z" fill="#417FCF" />
    </IconFrame>
  )
}

function NetworkIcon() {
  return (
    <IconFrame>
      <circle cx="26" cy="26" r="11" stroke="#33015D" strokeWidth="2" />
      <path
        d="M15.5 26h21M26 15.2c3.2 3.2 4.8 6.8 4.8 10.8S29.2 33.6 26 36.8C22.8 33.6 21.2 30 21.2 26S22.8 18.4 26 15.2Z"
        stroke="#417FCF"
        strokeWidth="2"
      />
      <circle cx="10" cy="16" r="3.1" stroke="#33015D" strokeWidth="2" />
      <path d="M6.4 22.2c.8-1.8 2.1-2.7 3.6-2.7s2.8.9 3.6 2.7" stroke="#33015D" strokeWidth="2" strokeLinecap="round" />
      <circle cx="42" cy="16" r="3.1" stroke="#33015D" strokeWidth="2" />
      <path d="M38.4 22.2c.8-1.8 2.1-2.7 3.6-2.7s2.8.9 3.6 2.7" stroke="#33015D" strokeWidth="2" strokeLinecap="round" />
      <circle cx="26" cy="43.5" r="3.1" stroke="#33015D" strokeWidth="2" />
      <path d="M22.4 49.4c.8-1.7 2.1-2.6 3.6-2.6s2.8.9 3.6 2.6" stroke="#33015D" strokeWidth="2" strokeLinecap="round" />
      <path d="M13.2 18.6 18.4 22M38.8 18.6 33.6 22M26 37.2v3.2" stroke="#417FCF" strokeWidth="2" strokeLinecap="round" />
    </IconFrame>
  )
}

function BadgeFrame({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-purple text-white">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        {children}
      </svg>
    </span>
  )
}

function PartnersBadgeIcon() {
  return (
    <BadgeFrame>
      <circle cx="9" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="15.5" cy="9.5" r="2.1" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4.8 18c.7-2.4 2.3-3.6 4.2-3.6s3.5 1.2 4.2 3.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M13.2 17.4c.5-1.6 1.6-2.4 3-2.4 1.5 0 2.6.9 3.1 2.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </BadgeFrame>
  )
}

function InstructorBadgeIcon() {
  return (
    <BadgeFrame>
      <circle cx="12" cy="8.2" r="2.6" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6.5 18.2c.8-2.8 2.7-4.2 5.5-4.2s4.7 1.4 5.5 4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M16.8 6.2 19 4.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </BadgeFrame>
  )
}

function SocialBadgeIcon() {
  return (
    <BadgeFrame>
      <path
        d="M6 8.5h8.5A2.5 2.5 0 0 1 17 11v3.2a2.5 2.5 0 0 1-2.5 2.5H11l-2.4 2v-2H6A2.5 2.5 0 0 1 3.5 14.2V11A2.5 2.5 0 0 1 6 8.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M18.2 7.2h.2A2.3 2.3 0 0 1 20.7 9.5v2.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </BadgeFrame>
  )
}

function PathBadgeIcon() {
  return (
    <BadgeFrame>
      <path d="M5 16.5c2.2-4.8 4.4-7.2 7-7.2s4.8 2.4 7 7.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.2 18.5h7.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </BadgeFrame>
  )
}

function ExplainerVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  async function startPlayback() {
    const video = videoRef.current
    if (!video) return
    video.controls = true
    try {
      await video.play()
      setStarted(true)
    } catch {
      video.controls = false
    }
  }

  return (
    <figure>
      <div className="relative overflow-hidden rounded-2xl border border-[#D5DCE6] bg-white shadow-sm">
        <video
          ref={videoRef}
          className="aspect-video w-full bg-white object-cover"
          playsInline
          preload="metadata"
          poster={`${import.meta.env.BASE_URL}videos/connect-ed-explainer-poster.jpg`}
          src={`${import.meta.env.BASE_URL}videos/connect-ed-explainer.mp4`}
          controls={started}
          onPlay={() => setStarted(true)}
        >
          Your browser does not support the explainer video.
        </video>
        {started ? null : (
          <button
            type="button"
            aria-label="Watch explainer · 1:24"
            className="absolute inset-0 bg-[linear-gradient(180deg,transparent_62%,rgba(22,3,38,0.28)_100%)]"
            onClick={() => {
              void startPlayback()
            }}
          >
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-purple px-4 py-2 text-sm font-semibold text-white shadow-md shadow-black/25">
              <Play size={14} className="fill-current" aria-hidden="true" />
              Watch explainer · 1:24
            </span>
          </button>
        )}
      </div>
      <figcaption className="px-2 pb-1 pt-3 text-center text-sm font-semibold text-purple">
        Watch how connect-ED works (1:24)
      </figcaption>
    </figure>
  )
}

export function AboutPage() {
  return (
    <div>
      <section className="bg-[#EEF3F8] py-28 lg:py-36">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">About connect-ED</p>
            <h1 className="mt-3 font-display text-4xl leading-tight text-purple sm:text-5xl">
              A structured and balanced path to fluency
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink/80">
              Integrating both passive and active practice approaches, using English as spoken in everyday
              life—a natural way to gain fluency through real human connection.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {CITIES.map((city) => (
                <li
                  key={city}
                  className="rounded-full border border-white/80 bg-white/70 px-3 py-1.5 text-sm font-medium text-purple"
                >
                  {city}
                </li>
              ))}
            </ul>
          </div>
          <img
            src={aboutHeroVector}
            alt="Two learners waving to each other from laptops during a video conversation"
            className="w-full rounded-3xl object-cover"
          />
        </div>
      </section>

      <section className="bg-white py-28 lg:py-40">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <ExplainerVideo />
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">Our approach</p>
            <h2 className="mt-2 font-display text-3xl text-purple sm:text-4xl">
              Transforming language learning to a new level
            </h2>
            <p className="mt-5 text-ink/75">
              connect-ED brings global English conversations into everyday life. Using your proficiency
              level, interests, and time zone, we match you with compatible practice partners for
              structured, purposeful sessions focused on fluency, collaboration, and cultural understanding.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#45397c] py-28 lg:py-36">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mx-auto max-w-3xl text-center font-display text-3xl text-white sm:text-4xl">
            Everything you need to speak with confidence
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {PILLARS.map((pillar) => (
              <article
                key={pillar.title}
                className="flex h-full flex-col rounded-3xl border border-[#E6E1F0] bg-white p-6 shadow-sm shadow-black/10"
              >
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F4F2FA]">
                  {pillar.icon}
                </div>
                <h3 className="mt-5 font-display text-2xl text-purple">{pillar.title}</h3>
                <p className="mt-3 text-ink/80">{pillar.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#EBF4F6] py-28 lg:py-36">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="max-w-3xl font-display text-3xl text-purple sm:text-4xl">
            The numbers behind the speaking gap
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-ink/75">
            Millions of people can read English—real-time conversation is where learners need human practice.
          </p>
          <div className="mt-12 grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2">
            {STATS.map((stat) => (
              <article key={stat.value} className="flex items-start gap-6 border-t border-purple/20 pt-6">
                <p className="shrink-0 text-4xl font-bold text-purple lg:text-5xl">{stat.value}</p>
                <p className="pt-1 text-ink/80">{stat.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-10 text-sm text-ink/55">
            Sources: Ethnologue (2026), EF English Proficiency Index (2026), Pearson Global Impact of English.
          </p>
        </div>
      </section>

      <section className="bg-[#FAF1F6] py-28 lg:py-36">
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <h2 className="font-display text-3xl text-purple sm:text-4xl">Built for real-world confidence</h2>
            <div className="mt-8 grid gap-4">
              {BENEFITS.map((benefit) => (
                <article key={benefit.title} className="flex gap-4 rounded-3xl bg-white p-5 shadow-sm">
                  {benefit.icon}
                  <div>
                    <h3 className="font-display text-2xl text-purple">{benefit.title}</h3>
                    <p className="mt-2 text-ink/75">{benefit.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div>
            <img
              src={aboutBenefitsVector}
              alt="A learner smiling at a laptop surrounded by conversation and language icons"
              className="w-full rounded-3xl object-cover"
            />
            <article className="mt-5 rounded-3xl bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-magenta">Sample in-call guide</p>
              <p className="mt-3 font-display text-xl text-purple">
                What’s a street food from your city everyone should try?
              </p>
              <p className="mt-4 inline-flex rounded-full bg-[#F4F2FA] px-3 py-1.5 text-sm font-semibold text-purple">
                Idiom to try: “hit the spot”
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-[#FDE047] py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-display text-3xl text-[#2B0A4E] sm:text-4xl">Ready to feel comfortably conversational?</h2>
          <p className="mt-4 text-lg text-ink/80">
            Start free with the 2-minute proficiency quiz—no credit card required.
          </p>
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-3 rounded-full bg-white p-2 shadow-md">
            <Link
              to="/onboarding"
              className="inline-flex items-center gap-2 rounded-full bg-purple px-5 py-3 text-sm font-semibold text-white hover:bg-magenta"
            >
              Take the proficiency quiz <ArrowRight size={16} />
            </Link>
            <Link
              to="/#pricing"
              className="inline-flex items-center rounded-full px-5 py-3 text-sm font-semibold text-purple hover:bg-[#F5F8FC]"
            >
              View pricing
            </Link>
          </div>
          <p className="mt-5 text-sm font-medium text-[#2B0A4E]/80">
            Free tier included · Cancel anytime · Live peer rooms every day
          </p>
        </div>
      </section>
    </div>
  )
}
