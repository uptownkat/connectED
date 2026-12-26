import { useMemo, useState, type FormEvent } from 'react'

const TOPICS = ['Membership & Billing', 'Safety & Room Support', 'Schools & Partnerships', 'Something else'] as const

const CALLOUTS = [
  {
    title: 'Membership & Billing',
    body: 'Questions about Free, Basic, Premium, VIP, invoices, or canceling a plan.',
  },
  {
    title: 'Safety & Room Support',
    body: 'Report a room issue, a guideline concern, or trouble joining a session.',
  },
  {
    title: 'Schools & Partnerships',
    body: 'Ask about group practice, classroom pilots, or working with connect-ED.',
  },
]

export function ContactPage() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>('Membership & Billing')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`${topic} — ${fullName || 'connect-ED visitor'}`)
    const body = encodeURIComponent(`${message}\n\nFrom: ${fullName}\nEmail: ${email}`)
    return `mailto:contact@connect-ED.app?subject=${subject}&body=${body}`
  }, [email, fullName, message, topic])

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (!fullName.trim()) nextErrors.fullName = 'Please enter your name.'
    if (!email.trim()) nextErrors.email = 'Please enter your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = 'Please enter a valid email.'
    if (!message.trim()) nextErrors.message = 'Please add a short message.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    setSubmitted(true)
  }

  return (
    <div>
      <section className="bg-[#EEF3F8] py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">Contact</p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-purple sm:text-5xl">We’d love to hear from you.</h1>
          <p className="mt-5 text-lg text-ink/80">
            Questions about membership, a room, or a partnership? Send a note and we will get back to you.
          </p>
        </div>
      </section>

      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <h2 className="font-display text-3xl text-purple">Direct details</h2>
            <p className="mt-4 text-ink/80">
              Email{' '}
              <a href="mailto:contact@connect-ED.app" className="font-semibold text-magenta hover:text-purple">
                contact@connect-ED.app
              </a>
            </p>
            <p className="mt-2 text-ink/80">New York, New York</p>
            <p className="mt-2 text-ink/80">We usually reply within 1–2 business days.</p>
            <div className="mt-8 grid gap-4">
              {CALLOUTS.map((item) => (
                <article key={item.title} className="rounded-3xl border border-[#E6E1F0] bg-[#F7F5FC] p-5">
                  <h3 className="font-display text-xl text-purple">{item.title}</h3>
                  <p className="mt-2 text-sm text-ink/75">{item.body}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#E6E1F0] bg-[#F7F5FC] p-6 sm:p-8">
            {submitted ? (
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">Message ready</p>
                <h2 className="mt-3 font-display text-3xl text-purple">Thanks, {fullName.trim()}.</h2>
                <p className="mt-4 text-ink/80">
                  Your note is ready to send. Open your email app to deliver it to contact@connect-ED.app, and we
                  will reply within 1–2 business days.
                </p>
                <a
                  href={mailtoHref}
                  className="mt-6 inline-flex rounded-full bg-purple px-5 py-3 text-sm font-semibold text-white hover:bg-magenta"
                >
                  Send from your email app
                </a>
                <button
                  type="button"
                  className="mt-4 block text-sm font-semibold text-purple hover:text-magenta"
                  onClick={() => setSubmitted(false)}
                >
                  Edit message
                </button>
              </div>
            ) : (
              <form className="grid gap-4" onSubmit={handleSubmit} noValidate>
                <div>
                  <label className="text-sm font-medium text-ink" htmlFor="contact-name">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    className="mt-1 w-full rounded-2xl border border-lavender-deep bg-white px-3 py-2"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    autoComplete="name"
                  />
                  {errors.fullName ? <span className="mt-1 block text-sm text-magenta">{errors.fullName}</span> : null}
                </div>
                <div>
                  <label className="text-sm font-medium text-ink" htmlFor="contact-email">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    className="mt-1 w-full rounded-2xl border border-lavender-deep bg-white px-3 py-2"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                  />
                  {errors.email ? <span className="mt-1 block text-sm text-magenta">{errors.email}</span> : null}
                </div>
                <div>
                  <label className="text-sm font-medium text-ink" htmlFor="contact-topic">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    className="mt-1 w-full rounded-2xl border border-lavender-deep bg-white px-3 py-2"
                    value={topic}
                    onChange={(event) => setTopic(event.target.value as (typeof TOPICS)[number])}
                  >
                    {TOPICS.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-ink" htmlFor="contact-message">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    className="mt-1 min-h-36 w-full rounded-2xl border border-lavender-deep bg-white px-3 py-2"
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                  />
                  {errors.message ? <span className="mt-1 block text-sm text-magenta">{errors.message}</span> : null}
                </div>
                <button
                  type="submit"
                  className="mt-2 inline-flex w-fit rounded-full bg-purple px-5 py-3 text-sm font-semibold text-white hover:bg-magenta"
                >
                  Submit
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
