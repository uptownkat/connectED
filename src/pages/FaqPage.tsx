import { ChevronDown } from 'lucide-react'
import { useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { MarketingCta } from '../components/MarketingCta'

const CATEGORIES = ['All', 'Getting Started', 'Rooms & Matching', 'Plans & Billing', 'Safety & Privacy'] as const

type Category = (typeof CATEGORIES)[number]

const FAQS: { category: Exclude<Category, 'All'>; question: string; answer: ReactNode }[] = [
  {
    category: 'Getting Started',
    question: 'Do I need to be fluent to join?',
    answer:
      'No. connect-ED is built for A2–C1+ learners. The 2-minute onboarding quiz matches you with people at your level, so conversations stay comfortable from the first hello.',
  },
  {
    category: 'Getting Started',
    question: 'How long is the proficiency quiz?',
    answer:
      'About two minutes. You answer a short set of speaking-level questions, then add a few profile details so we can match you well.',
  },
  {
    category: 'Getting Started',
    question: 'How do I get started?',
    answer: (
      <>
        Take the{' '}
        <Link to="/onboarding" className="font-semibold text-magenta hover:text-purple">
          proficiency quiz
        </Link>
        , pick a plan, and join a drop-in room that fits your day. You can start on the Free plan with no credit card.
      </>
    ),
  },
  {
    category: 'Rooms & Matching',
    question: 'How do drop-in rooms work?',
    answer:
      'Rooms run every day on scheduled topics with small peer groups. Structured in-call talking points and everyday idioms keep the conversation moving, so nobody runs out of things to say.',
  },
  {
    category: 'Rooms & Matching',
    question: 'How does smart matching work?',
    answer:
      'We look at proficiency level, interests, age range, country, and time zone, then pair you with compatible practice partners for a balanced, natural conversation.',
  },
  {
    category: 'Rooms & Matching',
    question: 'What do I need to join a session?',
    answer:
      'A laptop or phone with a microphone and camera, plus a current browser. Rooms run through simple video links, so you can join from wherever you practice.',
  },
  {
    category: 'Rooms & Matching',
    question: 'What happens after I finish a room?',
    answer:
      'You can keep the topic going with people you meet, review talking points, and use the practice library to lock in the phrases you just used.',
  },
  {
    category: 'Plans & Billing',
    question: 'What plans are available?',
    answer:
      'Free is $0 and includes 1 drop-in room per month. Basic is $12/mo, or $9/mo billed annually, with 3 rooms per week. Premium is $24/mo, or $18/mo billed annually, with unlimited rooms, a weekly 1-on-1 smart peer match, the full library, and exams. VIP is $49/mo, or $39/mo billed annually, and is coming soon with a weekly coached group session with a native speaker.',
  },
  {
    category: 'Plans & Billing',
    question: 'Can I switch or cancel my plan anytime?',
    answer: 'Yes. You can upgrade, switch, or cancel whenever you like. There is no long-term lock-in.',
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
        . If something feels off, contact support and we will help.
      </>
    ),
  },
  {
    category: 'Safety & Privacy',
    question: 'Do you record practice sessions?',
    answer:
      'No. Sessions are live conversations. Please never record a room unless everyone in it agrees, and never share another member’s details.',
  },
  {
    category: 'Safety & Privacy',
    question: 'How is my profile information used?',
    answer: (
      <>
        We use your quiz results and matching preferences to pair you with compatible peers. Read the{' '}
        <Link to="/privacy" className="font-semibold text-magenta hover:text-purple">
          Privacy Policy
        </Link>{' '}
        for the full picture.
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
      <section className="bg-[#EEF3F8] py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">FAQ</p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-purple sm:text-5xl">Questions, answered simply.</h1>
          <p className="mt-5 text-lg text-ink/80">
            Straight answers about rooms, matching, plans, and how to start speaking with more confidence.
          </p>
        </div>
      </section>

      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-4">
          <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="FAQ categories">
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={category === item}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  category === item ? 'bg-purple text-white' : 'border border-[#E6E1F0] bg-[#F7F5FC] text-purple hover:bg-white'
                }`}
                onClick={() => {
                  setCategory(item)
                  setOpenQuestion(null)
                }}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-10 divide-y divide-[#E6E1F0] rounded-3xl border border-[#E6E1F0] bg-white">
            {items.map((item) => {
              const open = openQuestion === item.question
              const panelId = `faq-${item.question.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
              return (
                <article key={item.question}>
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

      <MarketingCta
        title="Still have a question?"
        subtitle="Send us a note, or start with the short proficiency quiz and try a room for yourself."
        primary={{ to: '/contact', label: 'Contact us' }}
        secondary={{ to: '/onboarding', label: 'Take the proficiency quiz →' }}
      />
    </div>
  )
}
