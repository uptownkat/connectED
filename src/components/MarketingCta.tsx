import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function MarketingCta({
  title,
  subtitle,
  primary,
  secondary,
  trust,
}: {
  title: string
  subtitle?: string
  primary: { to: string; label: string }
  secondary: { to: string; label: string }
  trust?: string
}) {
  return (
    <section className="bg-[#FDE047] py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <h2 className="font-display text-3xl text-[#2B0A4E] sm:text-4xl">{title}</h2>
        {subtitle ? <p className="mt-4 text-lg text-ink/80">{subtitle}</p> : null}
        <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-3 rounded-full bg-white p-2 shadow-md">
          <Link
            to={primary.to}
            className="inline-flex items-center gap-2 rounded-full bg-purple px-5 py-3 text-sm font-semibold text-white hover:bg-magenta"
          >
            {primary.label} <ArrowRight size={16} />
          </Link>
          <Link
            to={secondary.to}
            className="inline-flex items-center rounded-full px-5 py-3 text-sm font-semibold text-purple hover:bg-[#F5F8FC]"
          >
            {secondary.label}
          </Link>
        </div>
        {trust ? <p className="mt-5 text-sm font-medium text-[#2B0A4E]/80">{trust}</p> : null}
      </div>
    </section>
  )
}
