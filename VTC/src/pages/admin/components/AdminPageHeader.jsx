import './adminManagement.css'

export default function AdminPageHeader({
  eyebrow = 'Administration',
  title,
  description,
  isSimulated = false,
}) {
  return (
    <header className="admin-page-header">
      <div>
        <p className="admin-page-header__eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {description && <p className="admin-page-header__description">{description}</p>}
      </div>
      {isSimulated && <span className="admin-simulation-label">Données simulées</span>}
    </header>
  )
}
