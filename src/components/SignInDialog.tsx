import { X } from 'lucide-react'
import { useCallback, useEffect, useId, useRef, useState, type FormEvent, type MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import { useApp } from '../context/app-context'

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function SignInDialog({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const { profile, signIn } = useApp()
  const [displayName, setDisplayName] = useState(profile?.displayName ?? '')
  const dialogRef = useRef<HTMLDivElement>(null)
  const previouslyFocused = useRef<HTMLElement | null>(null)
  const titleId = useId()
  const descriptionId = useId()

  const closeDialog = useCallback(() => {
    setDisplayName(profile?.displayName ?? '')
    onClose()
  }, [onClose, profile?.displayName])

  useEffect(() => {
    if (!open) return

    previouslyFocused.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const frame = window.requestAnimationFrame(() => {
      const input = dialogRef.current?.querySelector<HTMLInputElement>('input')
      input?.focus()
    })

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeDialog()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (element) => !element.hasAttribute('disabled') && element.tabIndex !== -1,
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey && (active === first || !dialogRef.current.contains(active))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (active === last || !dialogRef.current.contains(active))) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.cancelAnimationFrame(frame)
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused.current?.focus()
    }
  }, [closeDialog, open])

  if (!open) return null

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    signIn(displayName)
    closeDialog()
  }

  function handleBackdropMouseDown(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) closeDialog()
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-4"
      onMouseDown={handleBackdropMouseDown}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="relative w-full max-w-md rounded-3xl border border-lavender-deep bg-warm p-6 shadow-xl"
      >
        <button
          type="button"
          className="absolute right-4 top-4 rounded-full p-1.5 text-purple hover:bg-lavender"
          aria-label="Close"
          onClick={closeDialog}
        >
          <X size={18} aria-hidden="true" />
        </button>
        <p className="pr-10 text-sm font-semibold uppercase tracking-[0.2em] text-magenta">Sign in</p>
        <h2 id={titleId} className="mt-2 font-display text-3xl text-purple">
          Welcome back
        </h2>
        <p id={descriptionId} className="mt-2 text-sm text-ink/75">
          Enter your display name to open rooms, the library, and your progress on this device.
        </p>
        <form className="mt-5" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium">
            Display name
            <input
              className="mt-1 w-full rounded-2xl border border-lavender-deep bg-cream px-3 py-2"
              value={displayName}
              onChange={(event) => setDisplayName(event.target.value)}
              placeholder="Enter your display name"
              autoComplete="nickname"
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
              onClick={closeDialog}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body,
  )
}
