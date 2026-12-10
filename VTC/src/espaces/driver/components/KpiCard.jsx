import { icons } from '../icons.js'
import { useCountUp } from '../hooks/useCountUp.js'

const defaultFormat = (value) => String(Math.round(value))

// Indicateur du tableau de bord : valeur animée et couleur d'accent
export default function KpiCard({ icon, label, value, format = defaultFormat, tone = 'primary' }) {
  const Icon = icons[icon]
  const animatedValue = useCountUp(value)

  return (
    <div className={`panel kpi-card kpi-${tone}`}>
      <div className="kpi-icon">
        <Icon size={22} />
      </div>
      <div>
        <span className="indicator-label">{label}</span>
        <strong className="indicator-value">{value === null ? '—' : format(animatedValue)}</strong>
      </div>
    </div>
  )
}
