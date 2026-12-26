import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Wordmark } from './Wordmark'

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Rooms', to: '/rooms' },
  { label: 'Library', to: '/library' },
  { label: 'Terms', href: '/#terms' },
  { label: 'Privacy', href: '/#privacy' },
  { label: 'Contact', href: 'mailto:contact@connect-ED.app' },
] as const

function SocialIcon({ label, children }: { label: string; children: ReactNode }) {
  return (
    <a
      href="mailto:contact@connect-ED.app"
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/10"
    >
      {children}
    </a>
  )
}

export function Footer() {
  return (
    <footer className="bg-purple text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-12 text-center">
        <Wordmark size="sm" variant="inverse" />
        <p className="mt-4 text-sm text-white/85">New York, New York</p>
        <a href="mailto:contact@connect-ED.app" className="mt-1 text-sm text-white/85 hover:text-white">
          contact@connect-ED.app
        </a>
        <nav aria-label="Footer" className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
          {FOOTER_LINKS.map((link) =>
            'href' in link ? (
              <a key={link.label} href={link.href} className="text-white/85 hover:text-white">
                {link.label}
              </a>
            ) : (
              <Link key={link.label} to={link.to} className="text-white/85 hover:text-white">
                {link.label}
              </Link>
            ),
          )}
        </nav>
        <div className="mt-6 flex items-center gap-3">
          <SocialIcon label="Facebook">
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
              <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1Z" />
            </svg>
          </SocialIcon>
          <SocialIcon label="Instagram">
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" aria-hidden="true">
              <rect x="4" y="4" width="16" height="16" rx="5" strokeWidth="1.8" />
              <circle cx="12" cy="12" r="3.4" strokeWidth="1.8" />
              <circle cx="16.6" cy="7.4" r="0.9" className="fill-current stroke-none" />
            </svg>
          </SocialIcon>
          <SocialIcon label="LinkedIn">
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
              <path d="M6.4 9H3.7v11h2.7V9ZM5 3.8A1.6 1.6 0 1 0 5 7a1.6 1.6 0 0 0 0-3.2ZM20.3 13.3c0-3-1.6-4.4-3.8-4.4-1.7 0-2.5.9-2.9 1.6V9H10.9c0 .8 0 11 0 11h2.7v-6.1c0-.3 0-.7.1-1 .3-.7.9-1.4 2-1.4 1.4 0 2 1.1 2 2.6V20h2.7v-6.7Z" />
            </svg>
          </SocialIcon>
        </div>
        <p id="terms" className="mt-8 max-w-xl text-xs text-white/70">
          Terms: practice rooms are for respectful conversation. Questions about membership can be sent to
          contact@connect-ED.app.
        </p>
        <p id="privacy" className="mt-2 max-w-xl text-xs text-white/70">
          Privacy: profile details are used to match practice partners. Contact us to ask what is stored.
        </p>
        <p className="mt-6 text-sm text-white/75">Copyright © 2026 connect-ED</p>
      </div>
    </footer>
  )
}
