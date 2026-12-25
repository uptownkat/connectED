import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/app-context'

export function SignInDialog({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const { profile, signIn } = useApp()
  const navigate = useNavigate()
  const [displayName, setDisplayName] = useState(profile?.displayName ?? '')

  if (!open) return null

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    signIn(displayName)
    onClose()
    navigate('/')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sign-in-title"
        className="w-full max-w-md rounded-3xl border border-lavender-deep bg-warm p-6 shadow-xl"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">Demo sign-in</p>
        <h2 id="sign-in-title" className="mt-2 font-display text-3xl text-purple">
          Welcome back
        </h2>
        <p className="mt-2 text-sm text-ink/75">
          Sign in on this device to see today’s rooms. No password is required for this demo.
        </p>
        <form className="mt-5" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium">
            Display name
            <input
              className="mt-1 w-full rounded-2xl border border-lavender-deep bg-cream px-3 py-2"
              value={displayName}
              onChange={(event) => setDisplayName(event.target.value)}
              placeholder="Demo learner"
              autoFocus
            />
          </label>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-full bg-magenta px-4 py-2 text-sm font-semibold text-white hover:bg-purple"
            >
              Sign in
            </button>
            <button
              type="button"
              className="rounded-full border border-purple px-4 py-2 text-sm font-semibold text-purple"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
