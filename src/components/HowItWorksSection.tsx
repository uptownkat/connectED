import { ClipboardCheck, MessagesSquare, Users } from 'lucide-react'

const STEPS = [
  {
    step: '01',
    title: 'Quick assessment & profile',
    body: 'Start with a short English proficiency assessment and a profile questionnaire covering your interests, age, and timezone.',
    icon: ClipboardCheck,
  },
  {
    step: '02',
    title: 'Smart global matching',
    body: 'We pair you with compatible peers around the world for real-time conversations that fit your level and schedule.',
    icon: Users,
  },
  {
    step: '03',
    title: 'Guided conversation prompts',
    body: 'In-call talking points and exercises keep every session natural, engaging, and rich in cultural exchange.',
    icon: MessagesSquare,
  },
]

export function HowItWorksSection() {
  return (
    <section className="bg-[linear-gradient(180deg,#F4F8FB_0%,#F7FAFC_62%,#FAF1F6_100%)] py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">How it works</p>
        <h2 className="mt-2 max-w-2xl font-display text-3xl text-purple sm:text-4xl">
          Three steps from first hello to real conversation
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {STEPS.map((item) => (
            <article key={item.step} className="rounded-3xl border border-white bg-white p-6 shadow-sm shadow-purple/5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-purple text-white">
                  <item.icon size={20} aria-hidden="true" />
                </span>
                <p className="text-sm font-semibold tracking-[0.16em] text-magenta">{item.step}</p>
              </div>
              <h3 className="mt-5 font-display text-2xl text-purple">{item.title}</h3>
              <p className="mt-3 text-ink/75">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
