import { ArrowRight, Clock, Heart, Lock, MessageCircle, Mic, Shield } from 'lucide-react'
import { Link } from 'react-router-dom'
import guidelinesGlobeVector from '../assets/guidelines-globe-vector.jpg'

const RULES = [
  {
    title: 'Encourage every speaker',
    body: 'Mistakes are how people learn. Never laugh at accents, speed, or grammar.',
    icon: MessageCircle,
  },
  {
    title: 'Give everyone time to talk',
    body: 'Use the room guide so each person has equal time to speak.',
    icon: Clock,
  },
  {
    title: 'Be polite and respectful',
    body: 'No harassment, hate speech, spam, or unwanted private messages.',
    icon: Heart,
  },
  {
    title: "Protect everyone's privacy",
    body: "Never record a session without everyone's permission, and never share another member's personal details.",
    icon: Lock,
  },
  {
    title: 'Join ready to speak',
    body: 'Check your microphone before joining, choose a quiet spot when possible, and leave early if your plans change.',
    icon: Mic,
  },
]

const CARD_SPANS = [
  'md:col-span-2',
  'md:col-span-2',
  'md:col-span-2',
  'md:col-span-2 md:col-start-2',
  'md:col-span-2 md:col-start-4',
]

export function GuidelinesPage() {
  return (
    <div>
      <section className="bg-gradient-to-b from-[#DFF4EE] via-[#ECF8F5] to-[#F7FCFA] py-24 lg:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="font-display text-4xl leading-tight text-purple sm:text-5xl">Community Guidelines</h1>
            <p className="mt-5 max-w-xl text-lg text-ink/80">
              Clear rules that keep every connect-ED practice room safe, polite, and welcoming for learners from every
              country.
            </p>
          </div>
          <img
            src={guidelinesGlobeVector}
            alt="A globe with peer avatars and speech bubbles"
            className="mx-auto w-full max-w-xl object-contain mix-blend-multiply"
          />
        </div>
      </section>

      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-7 px-4 md:grid-cols-6">
          {RULES.map((rule, index) => {
            const Icon = rule.icon
            return (
              <article
                key={rule.title}
                className={`rounded-3xl border border-[#D7EDE6] bg-white p-6 shadow-sm ${CARD_SPANS[index]}`}
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6F5F0] text-[#0D9488]">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-display text-2xl text-purple">{rule.title}</h2>
                <p className="mt-3 text-ink/80">{rule.body}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="bg-[#EBF7F4] py-20 lg:py-24">
        <article className="mx-auto max-w-3xl rounded-3xl bg-white px-6 py-10 text-center shadow-sm sm:px-10">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E6F5F0] text-[#0D9488]">
            <Shield size={26} aria-hidden="true" />
          </span>
          <h2 className="mt-5 font-display text-3xl text-purple">Need to report a problem?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-ink/80">
            If a conversation feels uncomfortable or someone breaks these rules, let us know. Email{' '}
            <a href="mailto:contact@connect-ED.app" className="font-semibold text-[#0F766E] hover:text-purple">
              contact@connect-ED.app
            </a>{' '}
            or use the Contact page. We review every report quickly.
          </p>
          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#115E59]"
          >
            Go to the Contact page <ArrowRight size={16} />
          </Link>
        </article>
      </section>

      <section className="bg-[#0F766E] py-24 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-display text-3xl text-white sm:text-4xl">Ready to join a practice room?</h2>
          <p className="mt-4 text-lg text-[#DFF4EE]">
            Take the 2-minute English quiz and start practicing with respectful peers.
          </p>
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-3 rounded-full bg-white p-2 shadow-md">
            <Link
              to="/onboarding"
              className="inline-flex items-center gap-2 rounded-full bg-[#45397c] px-5 py-3 text-sm font-semibold text-white hover:bg-purple"
            >
              Take the English quiz →
            </Link>
            <Link
              to="/#pricing"
              className="inline-flex items-center rounded-full px-5 py-3 text-sm font-semibold text-purple hover:bg-[#F5F8FC]"
            >
              View pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
