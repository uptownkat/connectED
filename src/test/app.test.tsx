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

async function signInDemo(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getAllByRole('button', { name: /^sign in$/i })[0])
  const dialog = screen.getByRole('dialog')
  await user.click(within(dialog).getByRole('button', { name: /^sign in$/i }))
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
    const marketingNav = screen.getByRole('navigation', { name: /marketing/i })
    expect(within(marketingNav).getByRole('link', { name: /^how it works$/i })).toHaveAttribute('href', '/#how-it-works')
    expect(within(marketingNav).getByRole('link', { name: /^rooms$/i })).toHaveAttribute('href', '/#rooms')
    expect(within(marketingNav).getByRole('link', { name: /^pricing$/i })).toHaveAttribute('href', '/#pricing')
    expect(within(marketingNav).getByRole('link', { name: /^about$/i })).toHaveAttribute('href', '/about')
    expect(within(marketingNav).getByRole('link', { name: /^faq$/i })).toHaveAttribute('href', '/faq')
    expect(within(marketingNav).queryByRole('link', { name: /^library$/i })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: /start free to join a room/i })).toHaveAttribute('href', '/onboarding')
    expect(screen.getByRole('link', { name: /start free to preview the library/i })).toHaveAttribute('href', '/onboarding')
    expect(screen.queryByRole('link', { name: /open rooms dashboard/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /browse the library/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /^progress$/i })).not.toBeInTheDocument()
    expect(screen.getByRole('img', { name: /learner smiling while practicing english/i })).toBeInTheDocument()
    expect(screen.queryByText(/today’s rooms/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/why connect-ed, not an ai app/i)).not.toBeInTheDocument()
    expect(screen.getByText(/human connection/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /because speaking is a social \(not solo\) activity/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /quick assessment & profile/i })).toBeInTheDocument()
    expect(screen.getByText(/a language is not just words/i)).toBeInTheDocument()
    expect(screen.getByText(/copyright © 2026 connect-ed/i)).toBeInTheDocument()
    const footerNav = screen.getByRole('navigation', { name: /footer/i })
    expect(within(footerNav).getByRole('link', { name: /^about$/i })).toHaveAttribute('href', '/about')
    expect(within(footerNav).getByRole('link', { name: /^faq$/i })).toHaveAttribute('href', '/faq')
    expect(within(footerNav).getByRole('link', { name: /^guidelines$/i })).toHaveAttribute('href', '/guidelines')
    expect(within(footerNav).getByRole('link', { name: /^contact$/i })).toHaveAttribute('href', '/contact')
    expect(within(footerNav).getByRole('link', { name: /^privacy$/i })).toHaveAttribute('href', '/privacy')
    expect(within(footerNav).getByRole('link', { name: /^terms$/i })).toHaveAttribute('href', '/terms')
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

  it('renders the about branding page', () => {
    renderAt('/about')
    expect(screen.getByRole('heading', { name: /a structured and balanced path to fluency/i })).toBeInTheDocument()
    expect(screen.getByText(/integrating both passive and active practice approaches/i)).toBeInTheDocument()
    expect(screen.getByText('Seoul')).toBeInTheDocument()
    expect(screen.getByText('Mexico City')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /waving to each other from laptops/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /transforming language learning to a new level/i })).toBeInTheDocument()
    expect(screen.getByText(/watch how connect-ed works \(1:24\)/i)).toBeInTheDocument()
    const explainer = document.querySelector('video')
    expect(explainer).toHaveAttribute('src', '/videos/connect-ed-explainer.mp4')
    expect(explainer).toHaveAttribute('poster', '/videos/connect-ed-explainer-poster.jpg')
    expect(explainer).toHaveAttribute('preload', 'metadata')
    expect(screen.getByRole('button', { name: /watch explainer · 1:24/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /everything you need to speak with confidence/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /peer-to-peer practice/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /the numbers behind the speaking gap/i })).toBeInTheDocument()
    expect(screen.getByText('75%')).toBeInTheDocument()
    expect(screen.getByText('80%')).toBeInTheDocument()
    expect(screen.getByText('57 pts')).toBeInTheDocument()
    expect(screen.getByText('72%')).toBeInTheDocument()
    expect(screen.getByText(/ethnologue \(2026\)/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /built for real-world confidence/i })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /surrounded by conversation and language icons/i })).toBeInTheDocument()
    expect(screen.getByText(/what’s a street food from your city everyone should try/i)).toBeInTheDocument()
    expect(screen.getByText(/idiom to try: “hit the spot”/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /compatible speaking partners/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /ready to jump into a real conversation/i })).toBeInTheDocument()
    expect(screen.getByText(/free tier included · cancel anytime · live peer rooms every day/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /take the proficiency quiz/i })).toHaveAttribute('href', '/onboarding')
    expect(screen.getByRole('link', { name: /view pricing/i })).toHaveAttribute('href', '/#pricing')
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
    expect(screen.getAllByRole('link', { name: /open rooms dashboard/i }).every((link) => link.getAttribute('href') === '/rooms')).toBe(true)
    expect(screen.getByRole('link', { name: /browse the library/i })).toHaveAttribute('href', '/library')
  })

  it('renders the public FAQ, guidelines, contact, privacy, and terms pages', async () => {
    const user = userEvent.setup()
    const { unmount } = renderAt('/faq')
    expect(screen.getByRole('heading', { name: /^f\.a\.q\.$/i })).toBeInTheDocument()
    expect(screen.getByText(/answers to common questions about practice rooms, partner matching, plans, and privacy/i)).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /question-mark cloud/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /do i need to be fluent to join/i })).toHaveAttribute('aria-expanded', 'true')
    await user.click(screen.getByRole('tab', { name: /plans & billing/i }))
    expect(screen.getByRole('button', { name: /what plans are available/i })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /do i need to be fluent to join/i })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /what plans are available/i }))
    expect(screen.getByText(/free costs \$0 and includes 1 drop-in room per month/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /still have a question/i })).toBeInTheDocument()
    unmount()

    const guidelines = renderAt('/guidelines')
    expect(screen.getByRole('heading', { name: /^community guidelines$/i })).toBeInTheDocument()
    expect(
      screen.getByText(
        /clear rules that keep every connect-ed practice room safe, polite, and welcoming for learners from every country/i,
      ),
    ).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /globe with peer avatars/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /encourage every speaker/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /give everyone time to talk/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /be polite and respectful/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /protect everyone's privacy/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /join ready to speak/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /report any problem/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /need to reach our team/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /contact us/i })).toHaveAttribute('href', '/contact')
    guidelines.unmount()

    const contact = renderAt('/contact')
    expect(screen.getByRole('heading', { name: /^contact us$/i })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /armchair and writing on a laptop/i })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /^submit$/i }))
    expect(screen.getByText(/please enter your first name/i)).toBeInTheDocument()
    await user.type(screen.getByLabelText(/first name/i), 'Amina')
    await user.type(screen.getByLabelText(/^email/i), 'amina@example.com')
    await user.type(screen.getByLabelText(/what can we help you with/i), 'I have a billing question.')
    await user.click(screen.getByRole('button', { name: /^submit$/i }))
    expect(screen.getByRole('heading', { name: /thanks, amina/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /send from your email app/i })).toHaveAttribute(
      'href',
      expect.stringContaining('mailto:contact@connect-ED.app'),
    )
    contact.unmount()

    const privacy = renderAt('/privacy')
    expect(screen.getByRole('heading', { name: /how we handle your information/i })).toBeInTheDocument()
    expect(screen.getByText(/effective date: december 2026/i)).toBeInTheDocument()
    expect(screen.getByText(/we never sell personal data/i)).toBeInTheDocument()
    privacy.unmount()

    renderAt('/terms')
    expect(screen.getByRole('heading', { name: /the agreement for using connect-ed/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /community guidelines/i })).toHaveAttribute('href', '/guidelines')
  })

  it('opens onboarding and keeps member routes behind the sign-up wall', () => {
    const { unmount } = renderAt('/onboarding')
    expect(screen.getByRole('heading', { name: /find your conversation level/i })).toBeInTheDocument()
    unmount()

    renderAt('/rooms')
    expect(screen.getByRole('heading', { name: /sign in to continue your practice/i })).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /^sign in$/i }).length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: /take the proficiency quiz/i })).toHaveAttribute('href', '/onboarding')
    expect(screen.queryByRole('heading', { name: /drop-in rooms and smart matching/i })).not.toBeInTheDocument()
  })

  it('lets a signed-out visitor open member pages after signing in from the wall', async () => {
    const user = userEvent.setup()
    renderAt('/rooms')
    await signInDemo(user)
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
    await signInDemo(user)
    await user.click(screen.getByRole('button', { name: /1-on-1 smart matching/i }))
    expect(screen.getByText(/1-on-1 matching is part of premium/i)).toBeInTheDocument()

    await user.selectOptions(screen.getAllByLabelText(/demo plan switcher/i)[0], 'paid')
    expect(screen.getByText(/hana suzuki/i)).toBeInTheDocument()
  })

  it('opens a free library preview and keeps paid lessons locked', async () => {
    const user = userEvent.setup()
    renderAt('/library')
    expect(screen.getByRole('heading', { name: /sign in to continue your practice/i })).toBeInTheDocument()
    await signInDemo(user)
    expect(screen.getByRole('heading', { name: /idioms, slang, and colloquialisms/i })).toBeInTheDocument()
    const openButtons = screen.getAllByRole('button', { name: /open lesson/i })
    await user.click(openButtons[0])
    expect(screen.getByText(/video lesson preview/i)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /close/i }))
    expect(screen.getAllByRole('button', { name: /locked on free/i }).length).toBeGreaterThan(0)
  })

  it('shows the in-call guide for a scheduled room', async () => {
    const user = userEvent.setup()
    const room = getRoomsForDate()[0]
    renderAt(`/guide/${room.id}`)
    expect(screen.getByRole('heading', { name: /sign in to continue your practice/i })).toBeInTheDocument()
    await signInDemo(user)
    expect(screen.getByRole('heading', { name: room.title })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /^start$/i })).toBeInTheDocument()
    expect(screen.getAllByText(/warm-up icebreakers/i).length).toBeGreaterThan(0)
  })

  it('shows a notice when the free weekly room limit is reached', async () => {
    const user = userEvent.setup()
    renderAt('/rooms')
    await signInDemo(user)
    const rsvpButtons = screen.getAllByRole('button', { name: /^rsvp$/i })
    await user.click(rsvpButtons[0])
    await user.click(screen.getAllByRole('button', { name: /^rsvp$/i })[0])
    expect(screen.getAllByText(/free plan includes 1 drop-in room per month/i).length).toBeGreaterThan(0)
  })

  it('shows an empty state when library search has no matches', async () => {
    const user = userEvent.setup()
    renderAt('/library')
    await signInDemo(user)
    await user.type(screen.getByLabelText(/search library/i), 'zzzz')
    expect(screen.getByText(/no lessons match this search/i)).toBeInTheDocument()
  })

  it('shows the progress tracker and gates the paid check-in', async () => {
    const user = userEvent.setup()
    renderAt('/progress')
    expect(screen.getByRole('heading', { name: /sign in to continue your practice/i })).toBeInTheDocument()
    await signInDemo(user)
    expect(screen.getByRole('heading', { name: /see your speaking practice add up/i })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /score trend chart/i })).toBeInTheDocument()
    expect(screen.getByText(/periodic progress quizzes are a paid feature/i)).toBeInTheDocument()
  })

  it('renders the profile editor and demo plan switcher', async () => {
    const user = userEvent.setup()
    renderAt('/profile')
    expect(screen.getByRole('heading', { name: /sign in to continue your practice/i })).toBeInTheDocument()
    await signInDemo(user)
    expect(screen.getByRole('heading', { name: /your practice identity/i })).toBeInTheDocument()
    expect(screen.getAllByLabelText(/demo plan switcher/i).length).toBeGreaterThan(0)
  })
})
