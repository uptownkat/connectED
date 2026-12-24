import { Wordmark } from './Wordmark'

export function Footer() {
  return (
    <footer className="mt-16 border-t border-lavender-deep bg-purple text-lavender">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center rounded-2xl bg-cream px-3 py-2">
            <Wordmark size="sm" />
          </div>
          <p className="mt-3 max-w-md text-sm text-lavender/90">
            Improving English fluency and building global connections through real conversations and
            cultural exchange.
          </p>
        </div>
        <p className="text-sm text-lavender/80">comfortably conversational · Practice Makes Progress</p>
      </div>
    </footer>
  )
}
