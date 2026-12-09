import './profile.css'

export default function AdminProfilePage({ isFloatingPanel = false }) {
  const PageContainer = isFloatingPanel ? 'div' : 'main'

  return (
    <PageContainer className="admin-empty-page admin-profile-page">
      <header className="admin-empty-page__header">
        <p className="admin-empty-page__eyebrow">Administration</p>
        <h1>Profil</h1>
        <p className="admin-empty-page__description">
          Consultez les informations de votre compte administrateur.
        </p>
      </header>

      <section
        className="admin-empty-page__message admin-profile-empty"
        role="status"
        aria-labelledby="admin-profile-empty-title"
      >
        <span className="admin-profile-empty__icon" aria-hidden="true">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="8" r="3.5" />
            <path d="M5 20a7 7 0 0 1 14 0" />
          </svg>
        </span>
        <h2 id="admin-profile-empty-title">Aucune information de profil à afficher</h2>
        <p>
          Les informations du compte administrateur apparaîtront ici lorsqu’elles seront disponibles.
        </p>
      </section>
    </PageContainer>
  )
}
