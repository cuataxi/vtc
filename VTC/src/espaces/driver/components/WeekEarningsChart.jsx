import { useState } from 'react'
import { formatAmount, formatFullDay, formatWeekday } from '../utils/format.js'

// Revenus des 7 derniers jours : survol, focus ou clic sur une barre pour voir le détail
export default function WeekEarningsChart({ days }) {
  const [activeIndex, setActiveIndex] = useState(null)

  const max = Math.max(...days.map((day) => day.total), 1)
  const weekTotal = days.reduce((sum, day) => sum + day.total, 0)
  const lastIndex = days.length - 1
  const shownIndex = activeIndex ?? lastIndex
  const shown = days[shownIndex]

  return (
    <div className="panel week-chart">
      <div className="week-chart-summary" aria-live="polite">
        <div>
          <span className="indicator-label">{formatFullDay(shown.date)}</span>
          <strong className="week-chart-value">{formatAmount(shown.total)}</strong>
          <span className="week-chart-count">
            {shown.rideCount} {shown.rideCount > 1 ? 'courses' : 'course'}
          </span>
        </div>
        <div className="week-chart-total">
          <span className="indicator-label">Total sur 7 jours</span>
          <strong>{formatAmount(weekTotal)}</strong>
        </div>
      </div>

      <div className="week-chart-plot" onMouseLeave={() => setActiveIndex(null)}>
        {days.map((day, index) => (
          <button
            key={day.date}
            type="button"
            className={`week-bar${index === shownIndex ? ' is-active' : ''}${index === lastIndex ? ' is-today' : ''}`}
            style={{ '--bar-height': `${day.total > 0 ? Math.max((day.total / max) * 100, 6) : 3}%`, '--i': index }}
            onMouseEnter={() => setActiveIndex(index)}
            onFocus={() => setActiveIndex(index)}
            onBlur={() => setActiveIndex(null)}
            onClick={() => setActiveIndex(activeIndex === index ? null : index)}
            aria-label={`${formatFullDay(day.date)} : ${formatAmount(day.total)}, ${day.rideCount} course(s)`}
          >
            <span className="week-bar-track">
              <span className="week-bar-fill" />
            </span>
            <span className="week-bar-label">{formatWeekday(day.date)}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
