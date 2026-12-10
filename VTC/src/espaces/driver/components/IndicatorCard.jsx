import { icons } from '../icons.js'

export default function IndicatorCard({ icon, label, value }) {
  const Icon = icons[icon]

  return (
    <div className="panel indicator-card">
      <div className="trip-icon">
        <Icon size={22} />
      </div>
      <div>
        <span className="indicator-label">{label}</span>
        <strong className="indicator-value">{value}</strong>
      </div>
    </div>
  )
}
