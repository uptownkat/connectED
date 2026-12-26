import { Link } from 'react-router-dom'

export function TermsPage() {
  return (
    <article className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-4">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">Terms of service</p>
        <h1 className="mt-3 font-display text-4xl leading-tight text-purple sm:text-5xl">The agreement for using connect-ED</h1>
        <p className="mt-4 text-ink/70">Effective date: December 2026</p>
        <p className="mt-6 text-lg text-ink/80">
          These terms explain who can use connect-ED, how rooms should feel, and how memberships work. Questions can go
          to{' '}
          <a href="mailto:contact@connect-ED.app" className="font-semibold text-magenta hover:text-purple">
            contact@connect-ED.app
          </a>
          .
        </p>

        <section className="mt-12">
          <h2 className="font-display text-2xl text-purple">Eligibility</h2>
          <p className="mt-3 text-ink/80">
            You need to be able to agree to these terms and use the service lawfully in your country. If you are under
            the age required where you live, a parent or guardian should review connect-ED with you before you join.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl text-purple">Respectful participation</h2>
          <p className="mt-3 text-ink/80">
            Practice rooms are for kind, focused conversation. Follow the{' '}
            <Link to="/guidelines" className="font-semibold text-magenta hover:text-purple">
              Community Guidelines
            </Link>
            , share speaking time, and treat every learner with patience. We may pause or close an account that puts
            other members at risk.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl text-purple">Memberships and billing</h2>
          <p className="mt-3 text-ink/80">
            connect-ED offers Free, Basic, Premium, and VIP plans. Free includes a limited number of rooms. Paid plans
            renew until you cancel. You can cancel anytime, and access continues through the end of the current billing
            period. VIP is coming soon and may open from a waitlist.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl text-purple">Intellectual property</h2>
          <p className="mt-3 text-ink/80">
            The connect-ED name, lessons, talking points, and site design belong to connect-ED. You may use them for
            your own practice. Please do not copy, resell, or republish the materials without permission.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl text-purple">Contact</h2>
          <p className="mt-3 text-ink/80">
            For questions about these terms, email{' '}
            <a href="mailto:contact@connect-ED.app" className="font-semibold text-magenta hover:text-purple">
              contact@connect-ED.app
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  )
}
