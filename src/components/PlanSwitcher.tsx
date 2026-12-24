import { useApp } from '../context/app-context'
import type { PlanId } from '../types'

const OPTIONS: { id: PlanId; label: string }[] = [
  { id: 'free', label: 'Free' },
  { id: 'founding', label: 'Founding Member' },
  { id: 'paid', label: 'Paid' },
]

export function PlanSwitcher({ compact = false }: { compact?: boolean }) {
  const { plan, setPlan } = useApp()

  return (
    <label className={`flex items-center gap-2 ${compact ? 'text-xs' : 'text-sm'}`}>
      <span className="whitespace-nowrap font-medium text-purple">Demo Plan Switcher</span>
      <select
        aria-label="Demo Plan Switcher"
        className="rounded-full border border-lavender-deep bg-warm px-3 py-1.5 text-ink shadow-sm outline-none focus:border-violet"
        value={plan}
        onChange={(event) => setPlan(event.target.value as PlanId)}
      >
        {OPTIONS.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
