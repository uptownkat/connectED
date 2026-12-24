import type { ProgressAttempt } from '../types'
import { formatDate } from '../lib/format'

export function ScoreChart({ attempts }: { attempts: ProgressAttempt[] }) {
  const width = 560
  const height = 220
  const padding = 28
  const points = attempts.slice(-8)

  if (points.length === 0) {
    return <p className="text-sm text-ink/70">Take a check-in to start your score trend.</p>
  }

  const coords = points.map((attempt, index) => {
    const x =
      points.length === 1
        ? width / 2
        : padding + (index * (width - padding * 2)) / (points.length - 1)
    const y = height - padding - (attempt.percent / 100) * (height - padding * 2)
    return { x, y, attempt }
  })

  const path = coords.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ')

  return (
    <div className="overflow-x-auto">
      <svg viewBox={`0 0 ${width} ${height}`} className="h-56 w-full min-w-[320px]" role="img" aria-label="Score trend chart">
        {[0, 25, 50, 75, 100].map((tick) => {
          const y = height - padding - (tick / 100) * (height - padding * 2)
          return (
            <g key={tick}>
              <line x1={padding} x2={width - padding} y1={y} y2={y} stroke="#e6d4f0" />
              <text x={4} y={y + 4} fontSize="10" fill="#713e9b">
                {tick}
              </text>
            </g>
          )
        })}
        <path d={path} fill="none" stroke="#84036e" strokeWidth="3" />
        {coords.map((point) => (
          <g key={point.attempt.id}>
            <circle cx={point.x} cy={point.y} r="5" fill="#33015d" />
            <text x={point.x} y={height - 8} textAnchor="middle" fontSize="10" fill="#160326">
              {formatDate(point.attempt.takenAt)} · {point.attempt.percent}%
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}
