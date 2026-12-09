import './adminManagement.css'

export default function AdminDetailList({ items }) {
  return (
    <dl className="admin-detail-list">
      {items.map(({ label, value }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value ?? 'Non disponible'}</dd>
        </div>
      ))}
    </dl>
  )
}
