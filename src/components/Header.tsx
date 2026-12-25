import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useApp } from '../context/app-context'
import { PlanSwitcher } from './PlanSwitcher'
import { SignInDialog } from './SignInDialog'
import { Wordmark } from './Wordmark'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/rooms', label: 'Rooms' },
  { to: '/library', label: 'Library' },
  { to: '/progress', label: 'Progress' },
  { to: '/profile', label: 'Profile' },
]

export function Header() {
  const { signedIn, profile, signOut } = useApp()
  const [open, setOpen] = useState(false)
  const [signInOpen, setSignInOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-lavender-deep/70 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Wordmark size="md" />
        <nav className="hidden items-center gap-5 md:flex">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium ${isActive ? 'text-magenta' : 'text-ink/70 hover:text-purple'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          {signedIn ? (
            <>
              <PlanSwitcher compact />
              <span className="max-w-32 truncate text-sm font-medium text-purple">
                {profile?.displayName ?? 'Learner'}
              </span>
              <button
                type="button"
                className="rounded-full border border-purple px-3 py-1.5 text-sm font-semibold text-purple hover:bg-white"
                onClick={signOut}
              >
                Sign out
              </button>
            </>
          ) : (
            <button
              type="button"
              className="rounded-full bg-purple px-4 py-2 text-sm font-semibold text-white hover:bg-magenta"
              onClick={() => setSignInOpen(true)}
            >
              Sign in
            </button>
          )}
        </div>
        <button
          type="button"
          className="rounded-full border border-lavender-deep p-2 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      {open ? (
        <div className="border-t border-lavender-deep bg-warm px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-purple"
              >
                {link.label}
              </NavLink>
            ))}
            {signedIn ? (
              <>
                <PlanSwitcher />
                <button
                  type="button"
                  className="self-start rounded-full border border-purple px-3 py-1.5 text-sm font-semibold text-purple"
                  onClick={() => {
                    signOut()
                    setOpen(false)
                  }}
                >
                  Sign out
                </button>
              </>
            ) : (
              <button
                type="button"
                className="self-start rounded-full bg-purple px-4 py-2 text-sm font-semibold text-white"
                onClick={() => {
                  setOpen(false)
                  setSignInOpen(true)
                }}
              >
                Sign in
              </button>
            )}
          </div>
        </div>
      ) : null}
      <SignInDialog open={signInOpen} onClose={() => setSignInOpen(false)} />
    </header>
  )
}
