import { Link } from 'react-router-dom'

export function Wordmark({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const text = size === 'lg' ? 'text-4xl sm:text-5xl' : size === 'sm' ? 'text-xl' : 'text-2xl'
  return (
    <Link to="/" className={`font-display font-semibold tracking-tight ${text}`} aria-label="connectED home">
      <span className="text-purple">connect</span>
      <span className="text-magenta">ED</span>
    </Link>
  )
}
