import AdminDetailList from '../components/AdminDetailList.jsx'
import AdminPageHeader from '../components/AdminPageHeader.jsx'
import AdminStateMessage from '../components/AdminStateMessage.jsx'
import AdminStatusBadge from '../components/AdminStatusBadge.jsx'
import { accountStatusLabels } from '../components/statusLabels.js'
import useAdminDemoData from '../hooks/useAdminDemoData.js'
import { simulatedAdminData } from '../mocks/adminDemoData.js'
import './profile.css'

export default function AdminProfilePage({ isFloatingPanel = false }) {
  const PageContainer = isFloatingPanel ? 'div' : 'main'
  const { items, error } = useAdminDemoData('vtc.admin.demo.accounts.v1', simulatedAdminData)
  const account = items.find(({ kind }) => kind === 'account')

  return (
    <PageContainer className="admin-management admin-profile-page">
      <AdminPageHeader
        title="Profil administrateur"
        description="Consultez les informations disponibles sur le compte."
        isSimulated
      />
      {account ? (
        <section className="admin-panel" aria-label="Informations du compte administrateur">
          {error && <AdminStateMessage variant="error">{error}</AdminStateMessage>}
          <div className="admin-detail-heading">
            <h2>{account.name}</h2>
            <AdminStatusBadge status={account.status} labels={accountStatusLabels} />
          </div>
          <AdminDetailList
            items={[
              { label: 'Adresse e-mail', value: account.email },
              { label: 'Rôle', value: account.role },
            ]}
          />
          <p className="admin-profile-demo-note">
            Il s’agit d’un compte d’exemple, pas du compte actuellement connecté.
          </p>
        </section>
      ) : (
        <section className="admin-panel">
          {error && <AdminStateMessage variant="error">{error}</AdminStateMessage>}
          <AdminStateMessage>Aucun exemple de compte administrateur à afficher.</AdminStateMessage>
        </section>
      )}
    </PageContainer>
  )
}
