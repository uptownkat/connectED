import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const RULES = [
  {
    title: 'Encourage every voice',
    body: 'Mistakes are how fluency grows. Never mock accents, pacing, or grammar.',
    icon: <VoiceIcon />,
  },
  {
    title: 'Share the floor',
    body: 'Follow the in-call guide so everyone gets comfortable speaking time.',
    icon: <FloorIcon />,
  },
  {
    title: 'Keep it respectful',
    body: 'Zero harassment, hate speech, spam, or unwanted personal messages.',
    icon: <RespectIcon />,
  },
  {
    title: 'Protect everyone’s privacy',
    body: 'Never record sessions without everyone’s consent or share another member’s details.',
    icon: <PrivacyIcon />,
  },
  {
    title: 'Show up ready to talk',
    body: 'Test your mic, pick a quiet spot when you can, and step out early if plans change.',
    icon: <ReadyIcon />,
  },
]

function IconBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F4F2FA]">
      <svg viewBox="0 0 52 52" className="h-11 w-11" fill="none" aria-hidden="true">
        {children}
      </svg>
    </span>
  )
}

function VoiceIcon() {
  return (
    <IconBadge>
      <path
        d="M12 18h18a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4h-6l-5 4v-4h-7a4 4 0 0 1-4-4V22a4 4 0 0 1 4-4Z"
        stroke="#33015D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M34 16h6a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-2" stroke="#F5C518" strokeWidth="2" strokeLinecap="round" />
      <path d="M17 25h10M17 30h7" stroke="#417FCF" strokeWidth="2" strokeLinecap="round" />
    </IconBadge>
  )
}

function FloorIcon() {
  return (
    <IconBadge>
      <circle cx="18" cy="20" r="4" stroke="#33015D" strokeWidth="2" />
      <circle cx="34" cy="20" r="4" stroke="#417FCF" strokeWidth="2" />
      <path d="M10 36c1.4-4.2 4-6.2 8-6.2s6.6 2 8 6.2" stroke="#33015D" strokeWidth="2" strokeLinecap="round" />
      <path d="M26 36c1.4-4.2 4-6.2 8-6.2s6.6 2 8 6.2" stroke="#417FCF" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 14h4" stroke="#F5C518" strokeWidth="2" strokeLinecap="round" />
    </IconBadge>
  )
}

function RespectIcon() {
  return (
    <IconBadge>
      <path
        d="M26 40s-12-7.2-12-16.2A7.2 7.2 0 0 1 26 18a7.2 7.2 0 0 1 12 5.8C38 32.8 26 40 26 40Z"
        stroke="#33015D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M22 26.5 25 29.5 31 23" stroke="#F5C518" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </IconBadge>
  )
}

function PrivacyIcon() {
  return (
    <IconBadge>
      <rect x="14" y="22" width="24" height="18" rx="3" stroke="#33015D" strokeWidth="2" />
      <path d="M19 22v-4a7 7 0 0 1 14 0v4" stroke="#417FCF" strokeWidth="2" />
      <circle cx="26" cy="31" r="2.2" fill="#F5C518" />
    </IconBadge>
  )
}

function ReadyIcon() {
  return (
    <IconBadge>
      <rect x="20" y="10" width="12" height="20" rx="6" stroke="#33015D" strokeWidth="2" />
      <path d="M16 26a10 10 0 0 0 20 0" stroke="#417FCF" strokeWidth="2" strokeLinecap="round" />
      <path d="M26 36v6M21 42h10" stroke="#F5C518" strokeWidth="2" strokeLinecap="round" />
    </IconBadge>
  )
}

export function GuidelinesPage() {
  return (
    <div>
      <section className="bg-[#EEF3F8] py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">Community guidelines</p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-purple sm:text-5xl">
            A welcoming space to practice out loud.
          </h1>
          <p className="mt-5 text-lg text-ink/80">
            These simple agreements keep every room kind, balanced, and easy to join—whether it is your first
            conversation or your fiftieth.
          </p>
        </div>
      </section>

      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto grid max-w-6xl gap-5 px-4 md:grid-cols-2">
          {RULES.map((rule) => (
            <article key={rule.title} className="rounded-3xl border border-[#E6E1F0] bg-white p-6 shadow-sm">
              {rule.icon}
              <h2 className="mt-5 font-display text-2xl text-purple">{rule.title}</h2>
              <p className="mt-3 text-ink/80">{rule.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#FAF1F6] py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-4">
          <article className="rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="font-display text-3xl text-purple">Need to report an issue?</h2>
            <p className="mt-4 text-ink/80">
              If a conversation feels uncomfortable or someone breaks these guidelines, tell us. Email{' '}
              <a href="mailto:contact@connect-ED.app" className="font-semibold text-magenta hover:text-purple">
                contact@connect-ED.app
              </a>{' '}
              or use the{' '}
              <Link to="/contact" className="font-semibold text-magenta hover:text-purple">
                contact page
              </Link>
              . We review every report and follow up as quickly as we can.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-[#EAE6FA] py-24 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-display text-3xl text-purple sm:text-4xl">Ready to join a practice room?</h2>
          <p className="mt-4 text-lg text-ink/80">
            Start free with the 2-minute English quiz. No credit card is required.
          </p>
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-3 rounded-full bg-white p-2 shadow-md">
            <Link
              to="/onboarding"
              className="inline-flex items-center gap-2 rounded-full bg-purple px-5 py-3 text-sm font-semibold text-white hover:bg-magenta"
            >
              Take the English quiz <ArrowRight size={16} />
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
