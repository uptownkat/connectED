export function PrivacyPage() {
  return (
    <article className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-4">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">Privacy policy</p>
        <h1 className="mt-3 font-display text-4xl leading-tight text-purple sm:text-5xl">How we handle your information</h1>
        <p className="mt-4 text-ink/70">Effective date: December 2026</p>
        <p className="mt-6 text-lg text-ink/80">
          This policy explains what connect-ED collects, why we use it, and how you can ask us to delete it. Questions
          can go to{' '}
          <a href="mailto:contact@connect-ED.app" className="font-semibold text-magenta hover:text-purple">
            contact@connect-ED.app
          </a>
          .
        </p>

        <section className="mt-12">
          <h2 className="font-display text-2xl text-purple">What we collect</h2>
          <p className="mt-3 text-ink/80">
            We collect account details such as your display name and email, proficiency quiz results, and matching
            preferences including interests, time zone, age range, and country. We also keep a record of session
            participation so rooms, streaks, and progress stay accurate.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl text-purple">How we use it</h2>
          <p className="mt-3 text-ink/80">
            We use this information to match you with compatible peers, track speaking progress, and manage billing
            through Stripe. We use only what we need to run practice rooms and your membership.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl text-purple">What we never do</h2>
          <p className="mt-3 text-ink/80">
            We never sell personal data. We do not share your profile with advertisers, and we do not use your
            conversations for unrelated marketing lists.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl text-purple">Security and retention</h2>
          <p className="mt-3 text-ink/80">
            We keep account and practice records while your membership is active, then retain only what we need for
            billing, safety, or legal requirements. We use reasonable technical and organizational measures to protect
            stored information.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl text-purple">Deletion requests</h2>
          <p className="mt-3 text-ink/80">
            You can ask us to delete your account and personal data by emailing{' '}
            <a href="mailto:contact@connect-ED.app" className="font-semibold text-magenta hover:text-purple">
              contact@connect-ED.app
            </a>
            . We will confirm the request and complete it unless we must keep a limited record for billing or safety.
          </p>
        </section>
      </div>
    </article>
  )
}
