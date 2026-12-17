import { Navigate, Route, Routes } from "react-router-dom";
import { ClientLayout } from "./pages/client/layouts/ClientLayout";
import { HomePage } from "./pages/client/pages/HomePage";
import { OffersPage } from "./pages/client/pages/OffersPage";
import { HistoryPage } from "./pages/client/pages/HistoryPage";
import { ProfilePage } from "./pages/client/pages/ProfilePage";
import { BecomeDriverPage } from "./pages/client/pages/BecomeDriverPage";
import { AssistancePage } from "./pages/client/pages/AssistancePage";
import { AddressesPage } from "./pages/client/pages/AddressesPage";
import { NotificationsPage } from "./pages/client/pages/NotificationsPage";
import { SettingsPage } from "./pages/client/pages/SettingsPage";
import { SecurityPage } from "./pages/client/pages/SecurityPage";
import { ClientNotFoundPage } from "./pages/client/pages/ClientNotFoundPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/client/accueil" replace />} />
      <Route path="/client" element={<ClientLayout />}>
        <Route index element={<Navigate to="/client/accueil" replace />} />
        <Route path="accueil" element={<HomePage />} />
        <Route path="offres" element={<OffersPage />} />
        <Route path="historique" element={<HistoryPage />} />
        <Route path="profil" element={<ProfilePage />} />
        <Route path="devenir-chauffeur" element={<BecomeDriverPage />} />
        <Route path="assistance" element={<AssistancePage />} />

        <Route path="adresses" element={<AddressesPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="parametres" element={<SettingsPage />} />
        <Route path="securite" element={<SecurityPage />} />
        <Route path="*" element={<ClientNotFoundPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/client/accueil" replace />} />
    </Routes>
  );
}

export default App;
