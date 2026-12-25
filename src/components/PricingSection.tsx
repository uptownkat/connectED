import { Link } from 'react-router-dom'
import { PAID_PRICE_NOTE, PRICING_TIERS } from '../data/pricing'
import { useApp } from '../context/app-context'

export function PricingSection() {
  const { billingInterval, setBillingInterval, setPlan, coachWaitlist, setCoachWaitlist } = useApp()
  const paidPrice = billingInterval === 'annual' ? '$119' : '$15'
  const paidCadence = billingInterval === 'annual' ? ' /year' : ' /month'

  return (
    <section id="pricing" className="mx-auto max-w-6xl px-4 py-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">Pricing</p>
          <h2 className="mt-2 font-display text-3xl text-purple sm:text-4xl">A plan for every stage of practice</h2>
          <p className="mt-3 max-w-2xl text-ink/75">{PAID_PRICE_NOTE}</p>
        </div>
        <div className="inline-flex rounded-full border border-lavender-deep bg-warm p-1">
          <button
            type="button"
            className={`rounded-full px-4 py-2 text-sm font-semibold ${billingInterval === 'monthly' ? 'bg-purple text-white' : 'text-purple'}`}
            onClick={() => setBillingInterval('monthly')}
          >
            Monthly
          </button>
          <button
            type="button"
            className={`rounded-full px-4 py-2 text-sm font-semibold ${billingInterval === 'annual' ? 'bg-purple text-white' : 'text-purple'}`}
            onClick={() => setBillingInterval('annual')}
          >
            Annual
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {PRICING_TIERS.map((tier) => {
          const price = tier.id === 'paid' ? paidPrice : tier.priceLabel
          const cadence = tier.id === 'paid' ? paidCadence : tier.cadence
          return (
            <article
              key={tier.id}
              className={`flex flex-col rounded-3xl border p-6 ${
                tier.highlight ? 'border-magenta bg-lavender shadow-lg' : 'border-lavender-deep bg-warm'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="font-display text-2xl text-purple">{tier.name}</h3>
                {tier.comingSoon ? (
                  <span className="whitespace-nowrap rounded-full bg-blue/15 px-2 py-1 text-xs font-semibold text-blue">Coming Soon</span>
                ) : null}
                {tier.highlight ? (
                  <span className="whitespace-nowrap rounded-full bg-magenta px-2 py-1 text-xs font-semibold text-white">Early adopters</span>
                ) : null}
              </div>
              <p className="mt-4 flex flex-wrap items-baseline gap-x-2 text-ink">
                <span
                  className={`font-display tracking-tight ${price.length > 4 ? 'text-3xl' : 'text-4xl'}`}
                >
                  {price}
                </span>
                {cadence ? <span className="text-base text-ink/60">{cadence.trim()}</span> : null}
              </p>
              <ul className="mt-5 flex-1 space-y-2 text-sm text-ink/80">
                {tier.features.map((feature) => (
                  <li key={feature}>• {feature}</li>
                ))}
              </ul>
              {tier.id === 'coach' ? (
                <button
                  type="button"
                  className="mt-6 rounded-full bg-violet px-4 py-2 text-sm font-semibold text-white"
                  onClick={() => setCoachWaitlist(!coachWaitlist)}
                >
                  {coachWaitlist ? 'You are on the waitlist' : 'Join the waitlist'}
                </button>
              ) : (
                <Link
                  to={tier.id === 'free' ? '/onboarding' : '/profile'}
                  onClick={() => {
                    if (tier.id === 'founding' || tier.id === 'paid') setPlan(tier.id)
                  }}
                  className="mt-6 rounded-full bg-purple px-4 py-2 text-center text-sm font-semibold text-white hover:bg-magenta"
                >
                  {tier.cta}
                </Link>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
