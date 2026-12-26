import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SignInDialog } from './SignInDialog'

export function MemberGate() {
  const [signInOpen, setSignInOpen] = useState(false)

  return (
    <section className="bg-[linear-gradient(180deg,#E6EEF6_0%,#EEF3F8_55%,#F5F8FC_100%)]">
      <div className="mx-auto flex min-h-[620px] max-w-6xl items-center justify-center px-4 py-20 lg:min-h-[650px] lg:py-24">
        <div className="w-full max-w-xl rounded-[2rem] border border-white bg-white/90 p-8 text-center shadow-lg shadow-purple/10 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">Member app</p>
          <h1 className="mt-3 font-display text-3xl text-purple sm:text-4xl">
            Sign in to continue your practice
          </h1>
          <p className="mt-4 text-ink/75">
            Rooms, conversation guides, the practice library, and progress tracking open after you sign in
            or take the proficiency quiz.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              className="rounded-full bg-purple px-5 py-3 text-sm font-semibold text-white hover:bg-magenta"
              onClick={() => setSignInOpen(true)}
            >
              Sign in
            </button>
            <Link
              to="/onboarding"
              className="rounded-full border border-purple px-5 py-3 text-sm font-semibold text-purple hover:bg-white"
            >
              Take the proficiency quiz
            </Link>
          </div>
        </div>
      </div>
      <SignInDialog open={signInOpen} onClose={() => setSignInOpen(false)} />
    </section>
  )
}
