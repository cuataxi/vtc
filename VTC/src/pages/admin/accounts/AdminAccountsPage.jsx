import AdminEmptyPage from '../components/AdminEmptyPage.jsx'

export default function AdminAccountsPage() {
  return (
    <AdminEmptyPage
      title="Comptes administrateurs et permissions"
      description="Consultez les comptes administrateurs, les rôles et les permissions disponibles."
      emptyMessage="Les comptes et permissions configurés s’afficheront ici lorsque les données seront disponibles."
    />
  )
}
