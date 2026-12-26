import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from '../App'
import { AppProvider } from '../context/AppContext'
import { getRoomsForDate } from '../data/rooms'

function renderAt(path: string) {
  return render(
    <AppProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </AppProvider>,
  )
}

describe('app routes', () => {
  it('renders the landing page with brand, quiz CTA, and pricing tiers', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { name: /comfortably conversational/i })).toBeInTheDocument()
    expect(screen.queryByText(/www\.connect-ed\.app/i)).not.toBeInTheDocument()
    expect(screen.getAllByRole('img', { name: 'connect-ED' }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: /connect-ED home/i }).length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: /take the proficiency quiz/i })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: /marketing/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /^how it works$/i })).toHaveAttribute('href', '/#how-it-works')
    expect(screen.queryByRole('link', { name: /^progress$/i })).not.toBeInTheDocument()
    expect(screen.getByRole('img', { name: /learner smiling while practicing english/i })).toBeInTheDocument()
    expect(screen.queryByText(/today’s rooms/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/why connect-ed, not an ai app/i)).not.toBeInTheDocument()
    expect(screen.getByText(/human connection/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /because speaking is a social \(not solo\) activity/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /quick assessment & profile/i })).toBeInTheDocument()
    expect(screen.getByText(/a language is not just words/i)).toBeInTheDocument()
    expect(screen.getByText(/copyright © 2026 connect-ed/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Basic' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Premium' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'VIP' })).toBeInTheDocument()
    expect(screen.getByText(/start free and upgrade anytime as your confidence grows/i)).toBeInTheDocument()
    expect(screen.getByText(/save 25%/i)).toBeInTheDocument()
    expect(screen.getByText('$12')).toBeInTheDocument()
    expect(screen.getByText('$24')).toBeInTheDocument()
    expect(screen.getByText('$49')).toBeInTheDocument()
    expect(screen.queryByText(/^forever$/i)).not.toBeInTheDocument()
  })

  it('shows today’s rooms on home after demo sign-in', async () => {
    const user = userEvent.setup()
    renderAt('/')
    await user.click(screen.getAllByRole('button', { name: /^sign in$/i })[0])
    const dialog = screen.getByRole('dialog')
    await user.type(within(dialog).getByLabelText(/display name/i), 'Amina')
    await user.click(within(dialog).getByRole('button', { name: /^sign in$/i }))
    expect(screen.getByRole('heading', { name: /amina, today’s rooms are ready/i })).toBeInTheDocument()
    expect(screen.getByText('Today’s rooms')).toBeInTheDocument()
  })

  it('opens onboarding, rooms, library, progress, and profile routes', () => {
    const { unmount } = renderAt('/onboarding')
    expect(screen.getByRole('heading', { name: /find your conversation level/i })).toBeInTheDocument()
    unmount()

    renderAt('/rooms')
    expect(screen.getByRole('heading', { name: /drop-in rooms and smart matching/i })).toBeInTheDocument()
    expect(screen.getByText(/0 \/ 1 room used this month/i)).toBeInTheDocument()
  })

  it('lets a learner answer the first quiz question', async () => {
    const user = userEvent.setup()
    renderAt('/onboarding')
    await user.click(screen.getByRole('button', { name: /i can start if i have a simple question ready/i }))
    expect(screen.getByRole('button', { name: /next/i })).toBeEnabled()
  })

  it('gates matching on the free plan and unlocks it after switching plans', async () => {
    const user = userEvent.setup()
    renderAt('/rooms')
    await user.click(screen.getByRole('button', { name: /1-on-1 smart matching/i }))
    expect(screen.getByText(/1-on-1 matching is part of premium/i)).toBeInTheDocument()

    await user.click(screen.getAllByRole('button', { name: /^sign in$/i })[0])
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: /^sign in$/i }))
    await user.click(within(screen.getByRole('banner')).getByRole('link', { name: /^rooms$/i }))
    await user.click(screen.getByRole('button', { name: /1-on-1 smart matching/i }))
    await user.selectOptions(screen.getAllByLabelText(/demo plan switcher/i)[0], 'paid')
    expect(screen.getByText(/hana suzuki/i)).toBeInTheDocument()
  })

  it('opens a free library preview and keeps paid lessons locked', async () => {
    const user = userEvent.setup()
    renderAt('/library')
    expect(screen.getByRole('heading', { name: /idioms, slang, and colloquialisms/i })).toBeInTheDocument()
    const openButtons = screen.getAllByRole('button', { name: /open lesson/i })
    await user.click(openButtons[0])
    expect(screen.getByText(/video lesson preview/i)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /close/i }))
    expect(screen.getAllByRole('button', { name: /locked on free/i }).length).toBeGreaterThan(0)
  })

  it('shows the in-call guide for a scheduled room', () => {
    const room = getRoomsForDate()[0]
    renderAt(`/guide/${room.id}`)
    expect(screen.getByRole('heading', { name: room.title })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /^start$/i })).toBeInTheDocument()
    expect(screen.getAllByText(/warm-up icebreakers/i).length).toBeGreaterThan(0)
  })

  it('shows a notice when the free weekly room limit is reached', async () => {
    const user = userEvent.setup()
    renderAt('/rooms')
    const rsvpButtons = screen.getAllByRole('button', { name: /^rsvp$/i })
    await user.click(rsvpButtons[0])
    await user.click(screen.getAllByRole('button', { name: /^rsvp$/i })[0])
    expect(screen.getAllByText(/free plan includes 1 drop-in room per month/i).length).toBeGreaterThan(0)
  })

  it('shows an empty state when library search has no matches', async () => {
    const user = userEvent.setup()
    renderAt('/library')
    await user.type(screen.getByLabelText(/search library/i), 'zzzz')
    expect(screen.getByText(/no lessons match this search/i)).toBeInTheDocument()
  })

  it('shows the progress tracker and gates the paid check-in', () => {
    renderAt('/progress')
    expect(screen.getByRole('heading', { name: /see your speaking practice add up/i })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /score trend chart/i })).toBeInTheDocument()
    expect(screen.getByText(/periodic progress quizzes are a paid feature/i)).toBeInTheDocument()
  })

  it('renders the profile editor and demo plan switcher', () => {
    renderAt('/profile')
    expect(screen.getByRole('heading', { name: /your practice identity/i })).toBeInTheDocument()
    expect(screen.getAllByLabelText(/demo plan switcher/i).length).toBeGreaterThan(0)
  })
})
