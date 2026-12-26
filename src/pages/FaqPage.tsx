import {
  ChevronDown,
  CreditCard,
  HelpCircle,
  Rocket,
  Shield,
  Users,
} from 'lucide-react'
import { useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import faqThinkingVector from '../assets/faq-thinking-vector.jpg'

const CATEGORIES = [
  { id: 'All', icon: HelpCircle },
  { id: 'Getting Started', icon: Rocket },
  { id: 'Rooms & Matching', icon: Users },
  { id: 'Plans & Billing', icon: CreditCard },
  { id: 'Safety & Privacy', icon: Shield },
] as const

type Category = (typeof CATEGORIES)[number]['id']

const FAQS: { category: Exclude<Category, 'All'>; question: string; answer: ReactNode }[] = [
  {
    category: 'Getting Started',
    question: 'Do I need to be fluent to join?',
    answer:
      'No. connect-ED is for learners from A2 to C1 and above. The 2-minute quiz places you with people at your English level, so the conversation stays comfortable.',
  },
  {
    category: 'Getting Started',
    question: 'How long is the proficiency quiz?',
    answer:
      'The quiz takes about two minutes. You answer a short set of questions about your speaking level, then add a few profile details so we can match you with suitable partners.',
  },
  {
    category: 'Getting Started',
    question: 'How do I get started?',
    answer: (
      <>
        Take the{' '}
        <Link to="/onboarding" className="font-semibold text-magenta hover:text-purple">
          English quiz
        </Link>
        , choose a plan, and join a drop-in room that matches your schedule. You can start on the Free plan with no credit card.
      </>
    ),
  },
  {
    category: 'Rooms & Matching',
    question: 'How do drop-in rooms work?',
    answer:
      'Rooms meet every day at scheduled times. Each room has a topic and a small group of learners. The in-call guide gives talking points and everyday idioms, so everyone has something to say.',
  },
  {
    category: 'Rooms & Matching',
    question: 'How does smart matching work?',
    answer:
      'We use your English level, interests, age range, country, and time zone. Then we match you with practice partners who are a good fit for a balanced conversation.',
  },
  {
    category: 'Rooms & Matching',
    question: 'What do I need to join a session?',
    answer:
      'You need a laptop or phone with a microphone and camera, and a current web browser. Rooms use simple video links, so you can join from home or another quiet place.',
  },
  {
    category: 'Rooms & Matching',
    question: 'What happens after I finish a room?',
    answer:
      'You can continue the topic with people you met, review the talking points, and use the practice library to study the phrases from the session.',
  },
  {
    category: 'Plans & Billing',
    question: 'What plans are available?',
    answer:
      'Free costs $0 and includes 1 drop-in room per month. Basic costs $12 per month, or $9 per month when billed annually, and includes 3 rooms per week. Premium costs $24 per month, or $18 per month when billed annually, and includes unlimited rooms, a weekly 1-on-1 smart peer match, the full library, and exams. VIP costs $49 per month, or $39 per month when billed annually. VIP is coming soon and includes a weekly coached group session with a native speaker.',
  },
  {
    category: 'Plans & Billing',
    question: 'Can I switch or cancel my plan anytime?',
    answer: 'Yes. You can upgrade, change, or cancel your plan at any time. You do not need to stay on a plan for a fixed period.',
  },
  {
    category: 'Safety & Privacy',
    question: 'How do you keep conversations respectful?',
    answer: (
      <>
        Every room follows our{' '}
        <Link to="/guidelines" className="font-semibold text-magenta hover:text-purple">
          Community Guidelines
        </Link>
        . If a conversation feels uncomfortable, contact support and we will help.
      </>
    ),
  },
  {
    category: 'Safety & Privacy',
    question: 'Do you record practice sessions?',
    answer:
      'No. Sessions are live conversations. Do not record a room unless every person in the room agrees. Do not share another member’s personal details.',
  },
  {
    category: 'Safety & Privacy',
    question: 'How is my profile information used?',
    answer: (
      <>
        We use your quiz results and matching preferences to pair you with compatible partners. Read the{' '}
        <Link to="/privacy" className="font-semibold text-magenta hover:text-purple">
          Privacy Policy
        </Link>{' '}
        for more details.
      </>
    ),
  },
]

export function FaqPage() {
  const [category, setCategory] = useState<Category>('All')
  const [openQuestion, setOpenQuestion] = useState<string | null>(FAQS[0].question)
  const items = useMemo(
    () => (category === 'All' ? FAQS : FAQS.filter((item) => item.category === category)),
    [category],
  )

  return (
    <div>
      <div className="bg-gradient-to-b from-[#D7E9FC] via-[#EAF3FD] to-[#F6FAFF]">
        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h1 className="font-display text-4xl leading-tight text-purple sm:text-5xl">F.A.Q.</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-ink/80">
              Answers to common questions about practice rooms, partner matching, plans, and privacy.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="FAQ categories">
              {CATEGORIES.map((item) => {
                const Icon = item.icon
                const selected = category === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
                      selected ? 'bg-purple text-white' : 'border border-[#D7E4F5] bg-white text-purple hover:bg-[#F7FBFF]'
                    }`}
                    onClick={() => {
                      setCategory(item.id)
                      setOpenQuestion(null)
                    }}
                  >
                    <Icon size={15} aria-hidden="true" />
                    {item.id}
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        <section className="py-24 lg:py-32">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-4 lg:grid-cols-12 lg:gap-16">
            <div className="mix-blend-multiply lg:col-span-4 lg:sticky lg:top-28">
              <img
                src={faqThinkingVector}
                alt="A person thinking beside a question-mark cloud"
                className="mx-auto w-full max-w-sm object-contain mix-blend-multiply"
              />
            </div>
            <div className="grid gap-4 lg:col-span-8">
              {items.map((item) => {
                const open = openQuestion === item.question
                const panelId = `faq-${item.question.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
                return (
                  <article
                    key={item.question}
                    className={`overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm ${
                      open ? 'border-l-4 border-l-[#417FCF]' : ''
                    }`}
                  >
                    <h2>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                        aria-expanded={open}
                        aria-controls={panelId}
                        onClick={() => setOpenQuestion(open ? null : item.question)}
                      >
                        <span className="font-display text-xl text-purple">{item.question}</span>
                        <ChevronDown
                          size={20}
                          aria-hidden="true"
                          className={`shrink-0 text-purple transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </h2>
                    {open ? (
                      <div id={panelId} className="px-5 pb-5 text-ink/80">
                        {item.answer}
                      </div>
                    ) : null}
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      </div>

      <section className="bg-[#417FCF] py-24 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-display text-3xl text-white sm:text-4xl">Still have a question?</h2>
          <p className="mt-4 text-lg text-white/90">
            Send us a message, or take the 2-minute English quiz to get started.
          </p>
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-3 rounded-full bg-white p-2 shadow-md">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#45397c] px-5 py-3 text-sm font-semibold text-white hover:bg-purple"
            >
              Contact us →
            </Link>
            <Link
              to="/onboarding"
              className="inline-flex items-center rounded-full px-5 py-3 text-sm font-semibold text-purple hover:bg-[#F5F8FC]"
            >
              Take the English quiz
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
