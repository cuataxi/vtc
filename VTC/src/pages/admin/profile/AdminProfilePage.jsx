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

      <section className="admin-empty-page__message" role="status">
        <p>Les informations du profil ne sont pas encore disponibles.</p>
      </section>
    </PageContainer>
  )
}
