import { Link } from 'react-router-dom'
import { PRICING_SUBTITLE, PRICING_TIERS } from '../data/pricing'
import { useApp } from '../context/app-context'

const CTA_CLASS =
  'mt-6 inline-flex h-11 w-full items-center justify-center whitespace-nowrap rounded-full px-4 text-sm font-semibold xl:mt-0'

export function PricingSection() {
  const { billingInterval, setBillingInterval, setPlan, coachWaitlist, setCoachWaitlist } = useApp()

  return (
    <section id="pricing" className="scroll-mt-24 bg-[#E5E7EB] py-24 font-sans lg:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">Pricing</p>
          <h2 className="mt-2 font-display text-3xl text-purple sm:text-4xl">A plan for every stage of practice</h2>
          <p className="mt-3 text-ink/75">{PRICING_SUBTITLE}</p>
          <div className="mt-6 inline-flex rounded-full border border-white bg-white p-1 shadow-sm">
            <button
              type="button"
              className={`rounded-full px-4 py-2 text-sm font-semibold ${billingInterval === 'monthly' ? 'bg-purple text-white' : 'text-purple'}`}
              onClick={() => setBillingInterval('monthly')}
            >
              Monthly
            </button>
            <button
              type="button"
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${billingInterval === 'annual' ? 'bg-purple text-white' : 'text-purple'}`}
              onClick={() => setBillingInterval('annual')}
            >
              Annual
              <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${billingInterval === 'annual' ? 'bg-white/20 text-white' : 'bg-magenta/10 text-magenta'}`}>
                Save 25%
              </span>
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4 xl:grid-rows-[auto_auto_auto_1fr_auto] xl:gap-x-5 xl:gap-y-3">
          {PRICING_TIERS.map((tier) => {
            const annual = billingInterval === 'annual' && tier.annualPriceLabel
            const price = annual ? tier.annualPriceLabel : tier.priceLabel
            const cadence = annual ? tier.annualCadence : tier.cadence
            const billed = annual ? tier.annualBilled : null
            const badge = tier.comingSoon ? 'Coming Soon' : tier.highlight ? 'Most popular' : null
            return (
              <article
                key={tier.id}
                className={`flex flex-col rounded-3xl border p-6 xl:grid xl:row-span-5 xl:grid-rows-subgrid ${
                  tier.highlight ? 'border-purple bg-white shadow-lg' : 'border-white bg-white shadow-sm'
                }`}
              >
                <h3 className="text-center font-display text-xl leading-7 text-purple xl:whitespace-nowrap xl:text-[1.35rem]">
                  {tier.name}
                </h3>
                <div className="mt-3 flex h-7 items-center justify-center xl:mt-0">
                  {badge ? (
                    <span
                      className={`whitespace-nowrap rounded-full px-2 py-1 text-xs font-semibold ${
                        tier.comingSoon ? 'bg-blue/15 text-blue' : 'bg-magenta text-white'
                      }`}
                    >
                      {badge}
                    </span>
                  ) : (
                    <span className="invisible whitespace-nowrap rounded-full px-2 py-1 text-xs font-semibold" aria-hidden="true">
                      Most popular
                    </span>
                  )}
                </div>
                <p className="mt-4 flex min-h-[4.75rem] flex-col items-center gap-1 text-center text-ink xl:mt-0">
                  <span className="font-display text-4xl leading-none">{price}</span>
                  <span className="min-h-4 text-sm leading-none text-ink/60">{cadence ? cadence.trim() : '\u00a0'}</span>
                  <span className="min-h-4 text-xs leading-none text-ink/50">{billed ?? '\u00a0'}</span>
                </p>
                <ul className="mt-5 flex-1 space-y-2 text-sm text-ink/80 xl:mt-0">
                  {tier.features.map((feature) => (
                    <li key={feature}>• {feature}</li>
                  ))}
                </ul>
                {tier.id === 'coach' ? (
                  <button
                    type="button"
                    className={`${CTA_CLASS} bg-violet text-white`}
                    onClick={() => setCoachWaitlist(!coachWaitlist)}
                  >
                    {coachWaitlist ? 'On the VIP waitlist' : tier.cta}
                  </button>
                ) : (
                  <Link
                    to={tier.id === 'free' ? '/onboarding' : '/profile'}
                    onClick={() => {
                      if (tier.id === 'founding' || tier.id === 'paid') setPlan(tier.id)
                    }}
                    className={`${CTA_CLASS} bg-purple text-white hover:bg-magenta`}
                  >
                    {tier.cta}
                  </Link>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
