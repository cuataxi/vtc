import './adminEmptyPage.css'

export default function AdminEmptyPage({ title, description, emptyMessage }) {
  return (
    <main className="admin-empty-page">
      <header className="admin-empty-page__header">
        <p className="admin-empty-page__eyebrow">Administration</p>
        <h1>{title}</h1>
        <p className="admin-empty-page__description">{description}</p>
      </header>

      <section className="admin-empty-page__message" aria-live="polite">
        <p>{emptyMessage}</p>
      </section>
    </main>
  )
}
