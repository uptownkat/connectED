import { useMemo, useState, type FormEvent } from 'react'
import contactArmchairVector from '../assets/contact-armchair-vector.jpg'

const INPUT_CLASS =
  'mt-1 w-full rounded-xl border border-transparent bg-[#F1F3F6] px-3 py-2.5 outline-none focus:border-[#45397c] focus:bg-white'

export function ContactPage() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  const fullName = `${firstName.trim()} ${lastName.trim()}`.trim()

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`connect-ED message from ${fullName || 'a visitor'}`)
    const body = encodeURIComponent(`${message}\n\nFrom: ${fullName}\nEmail: ${email}`)
    return `mailto:contact@connect-ED.app?subject=${subject}&body=${body}`
  }, [email, fullName, message])

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (!firstName.trim()) nextErrors.firstName = 'Please enter your first name.'
    if (!email.trim()) nextErrors.email = 'Please enter your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = 'Please enter a valid email.'
    if (!message.trim()) nextErrors.message = 'Please tell us what we can help you with.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    setSubmitted(true)
  }

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <h1 className="font-display text-4xl leading-tight text-purple sm:text-5xl">Contact us</h1>
          <p className="mt-5 max-w-xl text-lg text-ink/80">
            Need to get in touch? Fill out the form or email{' '}
            <a href="mailto:contact@connect-ED.app" className="font-semibold text-purple hover:text-magenta">
              contact@connect-ED.app
            </a>
            .
          </p>
          <p className="mt-3 text-sm text-ink/60">New York, New York · Replies within 1–2 business days</p>
          <img
            src={contactArmchairVector}
            alt="A person sitting in an armchair and writing on a laptop"
            className="mt-8 w-full max-w-md object-contain"
          />
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-[0_20px_50px_rgba(69,57,124,0.10)] lg:col-span-6 lg:p-10">
          {submitted ? (
            <div>
              <h2 className="font-display text-3xl text-purple">Thanks, {firstName.trim()}.</h2>
              <p className="mt-4 text-ink/80">
                Your message is ready. Send it from your email app to contact@connect-ED.app, and we will reply within
                1–2 business days.
              </p>
              <a
                href={mailtoHref}
                className="mt-6 inline-flex rounded-xl bg-[#45397c] px-8 py-3 font-semibold text-white hover:bg-purple"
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
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-ink" htmlFor="contact-first-name">
                    First name *
                  </label>
                  <input
                    id="contact-first-name"
                    className={INPUT_CLASS}
                    value={firstName}
                    onChange={(event) => setFirstName(event.target.value)}
                    autoComplete="given-name"
                  />
                  {errors.firstName ? <span className="mt-1 block text-sm text-magenta">{errors.firstName}</span> : null}
                </div>
                <div>
                  <label className="text-sm font-medium text-ink" htmlFor="contact-last-name">
                    Last name
                  </label>
                  <input
                    id="contact-last-name"
                    className={INPUT_CLASS}
                    value={lastName}
                    onChange={(event) => setLastName(event.target.value)}
                    autoComplete="family-name"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-ink" htmlFor="contact-email">
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className={INPUT_CLASS}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                />
                {errors.email ? <span className="mt-1 block text-sm text-magenta">{errors.email}</span> : null}
              </div>
              <div>
                <label className="text-sm font-medium text-ink" htmlFor="contact-message">
                  What can we help you with? *
                </label>
                <textarea
                  id="contact-message"
                  className={`${INPUT_CLASS} min-h-36`}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                />
                {errors.message ? <span className="mt-1 block text-sm text-magenta">{errors.message}</span> : null}
              </div>
              <button
                type="submit"
                className="mt-2 inline-flex w-fit rounded-xl bg-[#45397c] px-8 py-3 font-semibold text-white hover:bg-purple"
              >
                Submit
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
