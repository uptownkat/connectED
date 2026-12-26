import type { ReactNode } from 'react'

const STEPS = [
  {
    title: 'Quick assessment & profile',
    body: 'Start with a short English proficiency assessment and a profile questionnaire covering your interests, age, and timezone.',
    icon: <AssessmentIcon />,
  },
  {
    title: 'Smart global matching',
    body: 'We pair you with compatible peers around the world for real-time conversations that fit your level and schedule.',
    icon: <MatchingIcon />,
  },
  {
    title: 'Guided conversation prompts',
    body: 'In-call talking points and exercises keep every session natural, engaging, and rich in cultural exchange.',
    icon: <PromptsIcon />,
  },
]

function IconFrame({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 52 52"
      className="mx-auto h-[50px] w-[50px]"
      fill="none"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

function AssessmentIcon() {
  return (
    <IconFrame>
      <rect x="12" y="8" width="24" height="32" rx="3" stroke="#33015D" strokeWidth="1.6" />
      <path d="M20 8.5h8v4h-8z" stroke="#33015D" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M18 20h12M18 25h12M18 30h8" stroke="#417FCF" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="34.5" cy="35.5" r="6.2" stroke="#33015D" strokeWidth="1.6" />
      <path d="M39 40.2 43.2 44.4" stroke="#417FCF" strokeWidth="1.6" strokeLinecap="round" />
    </IconFrame>
  )
}

function MatchingIcon() {
  return (
    <IconFrame>
      <circle cx="26" cy="26" r="11" stroke="#33015D" strokeWidth="1.6" />
      <path d="M15.5 26h21M26 15.2c3.2 3.2 4.8 6.8 4.8 10.8S29.2 33.6 26 36.8C22.8 33.6 21.2 30 21.2 26S22.8 18.4 26 15.2Z" stroke="#417FCF" strokeWidth="1.6" />
      <circle cx="10" cy="16" r="3.1" stroke="#33015D" strokeWidth="1.6" />
      <path d="M6.4 22.2c.8-1.8 2.1-2.7 3.6-2.7s2.8.9 3.6 2.7" stroke="#33015D" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="42" cy="16" r="3.1" stroke="#33015D" strokeWidth="1.6" />
      <path d="M38.4 22.2c.8-1.8 2.1-2.7 3.6-2.7s2.8.9 3.6 2.7" stroke="#33015D" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="26" cy="43.5" r="3.1" stroke="#33015D" strokeWidth="1.6" />
      <path d="M22.4 49.4c.8-1.7 2.1-2.6 3.6-2.6s2.8.9 3.6 2.6" stroke="#33015D" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M13.2 18.6 18.4 22M38.8 18.6 33.6 22M26 37.2v3.2" stroke="#417FCF" strokeWidth="1.6" strokeLinecap="round" />
    </IconFrame>
  )
}

function PromptsIcon() {
  return (
    <IconFrame>
      <path
        d="M18 12h20a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4h-6l-4 4v-4h-10a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4Z"
        stroke="#417FCF"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M24 19h12M24 24h8" stroke="#417FCF" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M10 20h18a4 4 0 0 1 4 4v11a4 4 0 0 1-4 4h-8l-4.5 4.2V39H10a4 4 0 0 1-4-4V24a4 4 0 0 1 4-4Z"
        stroke="#33015D"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="14.5" cy="29.5" r="1.15" fill="#33015D" />
      <circle cx="19" cy="29.5" r="1.15" fill="#33015D" />
      <circle cx="23.5" cy="29.5" r="1.15" fill="#33015D" />
    </IconFrame>
  )
}

function StepDivider() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-5 top-1/2 hidden h-28 w-4 -translate-y-1/2 md:block lg:-right-6"
    >
      <span className="absolute left-1/2 top-0 h-[calc(50%-7px)] w-px -translate-x-1/2 bg-[#B4B8C5]" />
      <span className="absolute left-1/2 bottom-0 h-[calc(50%-7px)] w-px -translate-x-1/2 bg-[#B4B8C5]" />
      <span className="absolute left-[calc(50%-1px)] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-r border-t border-[#9CA3AF]" />
    </div>
  )
}

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="scroll-mt-24 bg-[linear-gradient(180deg,#F4F8FB_0%,#F7FAFC_62%,#FAF1F6_100%)] py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">How it works</p>
        <h2 className="mt-2 max-w-2xl font-display text-3xl text-purple sm:text-4xl">
          Three steps from first hello to real conversation
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3 md:gap-10 lg:gap-12">
          {STEPS.map((item, index) => (
            <div key={item.title} className="relative">
              <article className="h-full rounded-3xl border border-white bg-white px-6 pb-7 pt-8 shadow-sm shadow-purple/5">
                {item.icon}
                <h3 className="mt-6 font-display text-2xl text-purple">{item.title}</h3>
                <p className="mt-3 text-ink/75">{item.body}</p>
              </article>
              {index < STEPS.length - 1 ? <StepDivider /> : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
