import { Link } from 'react-router-dom'
import logo from '../assets/connect-ed-logo.png'
import logoWhite from '../assets/connect-ed-logo-white.png'

const SIZE_CLASS = {
  sm: 'h-7',
  md: 'h-8 sm:h-9',
  lg: 'h-12 sm:h-14',
} as const

export function Wordmark({
  size = 'md',
  variant = 'default',
}: {
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'inverse'
}) {
  return (
    <Link
      to="/"
      className="inline-flex shrink-0 items-center"
      aria-label="connect-ED home"
    >
      <img
        src={variant === 'inverse' ? logoWhite : logo}
        alt="connect-ED"
        className={`${SIZE_CLASS[size]} w-auto max-w-full object-contain object-left`}
        decoding="async"
      />
    </Link>
  )
}
