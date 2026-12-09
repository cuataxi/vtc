import Icon from './Icon.jsx'

export default function IndicatorCard({ icon, label, value }) {
  return (
    <div className="panel indicator-card">
      <div className="trip-icon">
        <Icon name={icon} />
      </div>
      <div>
        <span className="indicator-label">{label}</span>
        <strong className="indicator-value">{value}</strong>
      </div>
    </div>
  )
}
