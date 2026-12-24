# connectED

**comfortably conversational**

connectED is a virtual English conversation platform for non-native learners. v1 focuses on scheduled drop-in rooms, an onboarding proficiency quiz, in-call talking points, a colloquialism library, and a progress tracker. Learner data is stored in `localStorage` so the product can be demoed before backend services are connected.

Mission: Improving English fluency and building global connections through real conversations and cultural exchange.

## Local development

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

Useful scripts:

```bash
npm run typecheck
npm test
npm run build
npm run preview
```

## Demo plan switcher

Use **Demo Plan Switcher** in the top bar or on `/profile` to preview Free, Founding Member, and Paid gating:

- Free: proficiency quiz, 2 drop-in rooms per week, basic talking points, 2 library previews
- Founding Member / Paid: unlimited rooms, 1-on-1 matching, full library and exercises, progress check-ins

The Small-Group Coach tier is marked Coming Soon and has a waitlist toggle.

## Deploy to Vercel

1. Import this repository in Vercel.
2. Framework preset: Vite.
3. Build command: `npm run build`
4. Output directory: `dist`
5. `vercel.json` already rewrites client routes to `index.html`.

## Deploy to Netlify

1. Import this repository in Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. `netlify.toml` already includes the SPA redirect.

## Future Supabase and Stripe wiring

The UI talks to a small service layer (`src/services`) so auth, persistence, and billing can move off `localStorage` later.

### Supabase (auth + Postgres)

Create a project, then add:

```bash
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Suggested next tables: `profiles`, `rooms`, `rsvps`, `match_requests`, `library_progress`, `progress_attempts`.

Replace `src/services/storage.ts` with a Supabase repository that keeps the same load/save shape used by `AppContext`.

### Stripe (subscriptions)

Add:

```bash
VITE_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PRICE_FOUNDING_MONTHLY=
STRIPE_PRICE_PAID_MONTHLY=
STRIPE_PRICE_PAID_ANNUAL=
```

Checkout should start from the pricing CTAs. Webhooks should update the learner plan that `src/services/plan.ts` currently reads from local demo state.

Do not commit real secrets. Use Vercel/Netlify environment variables in production.

## App routes

| Path | Purpose |
| --- | --- |
| `/` | Landing page, rooms preview, library teaser, pricing |
| `/onboarding` | Proficiency quiz and first profile setup |
| `/profile` | Editable learner profile and demo plan switcher |
| `/rooms` | Scheduled rooms, RSVP, video links, smart matching |
| `/guide/:roomId` | In-call talking points and session timer |
| `/library` | Idioms, slang, and colloquialism lessons |
| `/progress` | Score trend, milestones, and periodic check-ins |
