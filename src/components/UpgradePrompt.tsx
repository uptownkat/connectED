import { Link } from 'react-router-dom'

export function UpgradePrompt({
  title,
  body,
}: {
  title: string
  body: string
}) {
  return (
    <div className="rounded-3xl border border-lavender-deep bg-lavender p-6">
      <p className="font-display text-2xl text-purple">{title}</p>
      <p className="mt-2 max-w-2xl text-ink/80">{body}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link
          to="/profile"
          className="rounded-full bg-magenta px-4 py-2 text-sm font-semibold text-white hover:bg-purple"
        >
          Preview a paid plan
        </Link>
        <Link
          to="/#pricing"
          className="rounded-full border border-purple px-4 py-2 text-sm font-semibold text-purple hover:bg-white"
        >
          See pricing
        </Link>
      </div>
    </div>
  )
}
