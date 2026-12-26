import { ArrowRight, Play } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const PILLARS = [
  {
    title: 'Peer-to-Peer Practice',
    body: 'Practice live with global peers at your level so speaking English feels social, supportive, and natural.',
  },
  {
    title: 'Conversation Guides',
    body: 'Structured in-call talking points and idiom prompts designed to keep every session flowing smoothly.',
  },
  {
    title: 'Practice Exercises',
    body: 'Bite-sized videos and everyday expressions to reinforce what you learn between live conversations.',
  },
  {
    title: 'Network of Conversation Partners',
    body: 'Smart matching across time zones, interests, and proficiency levels so you build real friendships.',
  },
]

const BENEFITS = [
  {
    title: 'Compatible Speaking Partners',
    body: 'Based on your proficiency assessment, you practice with learners at a similar level—creating a balanced, comfortable flow in every session.',
  },
  {
    title: 'Instructor-Led Sessions (VIP)',
    body: 'Get guidance, constructive feedback, and natural-phrasing corrections from native instructors to level up faster.',
  },
  {
    title: 'Improve Social Skills in English',
    body: 'Gain the confidence to comfortably start and hold conversations in English. The more you participate, the faster your fluency grows.',
  },
  {
    title: 'Structured & Balanced Path',
    body: 'Combining passive listening and active live speaking using English as it’s actually spoken in everyday life.',
  },
]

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
          className="aspect-video w-full bg-white"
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
            aria-label="Play how connect-ED works"
            className="absolute inset-0 flex items-center justify-center bg-white/10"
            onClick={() => {
              void startPlayback()
            }}
          >
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-purple text-white shadow-md shadow-purple/25">
              <Play size={26} className="ml-0.5 fill-current" aria-hidden="true" />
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
      <section className="bg-[linear-gradient(180deg,#E6EEF6_0%,#F5F8FC_100%)] py-24 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">About connect-ED</p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-purple sm:text-5xl">
            A structured and balanced path to fluency
          </h1>
          <p className="mt-5 text-lg text-ink/80">
            Integrating both passive and active practice approaches, using English as spoken in everyday
            life—a natural way to gain fluency through real human connection.
          </p>
        </div>
      </section>

      <section className="bg-white py-24 lg:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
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
          <ExplainerVideo />
        </div>
      </section>

      <section className="bg-[#45397c] py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="max-w-2xl font-display text-3xl text-white sm:text-4xl">
            Everything you need to speak with confidence
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {PILLARS.map((pillar) => (
              <article
                key={pillar.title}
                className="flex h-full flex-col rounded-3xl border border-[#E6E1F0] bg-white p-6 shadow-sm shadow-black/10"
              >
                <h3 className="font-display text-2xl text-purple">{pillar.title}</h3>
                <p className="mt-3 text-ink/80">{pillar.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FAF1F6] py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="max-w-2xl font-display text-3xl text-purple sm:text-4xl">
            Built for real-world confidence
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {BENEFITS.map((benefit) => (
              <article key={benefit.title} className="flex h-full flex-col rounded-3xl bg-white p-6 shadow-sm">
                <h3 className="font-display text-2xl text-purple">{benefit.title}</h3>
                <p className="mt-3 text-ink/75">{benefit.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-display text-3xl text-purple sm:text-4xl">Ready to find your conversation level?</h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/onboarding"
              className="inline-flex items-center gap-2 rounded-full bg-magenta px-5 py-3 text-sm font-semibold text-white hover:bg-purple"
            >
              Take the proficiency quiz <ArrowRight size={16} />
            </Link>
            <Link
              to="/#pricing"
              className="inline-flex items-center gap-2 rounded-full border border-purple px-5 py-3 text-sm font-semibold text-purple hover:bg-[#F5F8FC]"
            >
              View pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
