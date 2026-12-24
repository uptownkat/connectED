import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="font-display text-4xl text-purple">This page is not in the room</h1>
      <p className="mt-3 text-ink/75">Try the home page or today’s drop-in rooms.</p>
      <Link to="/" className="mt-6 inline-block rounded-full bg-magenta px-4 py-2 text-sm font-semibold text-white">
        Back home
      </Link>
    </div>
  )
}
