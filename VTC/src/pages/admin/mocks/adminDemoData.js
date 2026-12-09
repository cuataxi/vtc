export const simulatedReports = [
  {
    id: 'report-courses',
    title: 'Courses par statut',
    description: 'Répartition des courses dans les données de démonstration.',
    unitSingular: 'course',
    unitPlural: 'courses',
    rows: [
      { id: 'en-attente', label: 'En attente', value: 6 },
      { id: 'acceptee', label: 'Acceptée', value: 9 },
      { id: 'chauffeur-en-route', label: 'Chauffeur en route', value: 3 },
      { id: 'chauffeur-arrive', label: 'Chauffeur arrivé', value: 2 },
      { id: 'en-cours', label: 'En cours', value: 5 },
      { id: 'terminee', label: 'Terminée', value: 28 },
      { id: 'annulee', label: 'Annulée', value: 4 },
    ],
  },
  {
    id: 'report-payments',
    title: 'Paiements par statut',
    description: 'Nombre de paiements simulés pour chaque statut.',
    unitSingular: 'paiement',
    unitPlural: 'paiements',
    rows: [
      { id: 'payment-waiting', label: 'En attente', value: 3 },
      { id: 'payment-confirmed', label: 'Confirmé', value: 22 },
      { id: 'payment-failed', label: 'Échoué', value: 2 },
      { id: 'payment-refunded', label: 'Remboursé', value: 1 },
      { id: 'payment-partial', label: 'Partiellement remboursé', value: 0 },
    ],
  },
]

export const simulatedSettings = [
  {
    id: 'setting-currency',
    key: 'devise',
    value: 'MGA',
    description: 'Devise utilisée par les montants de démonstration.',
    modifiedAt: '2026-12-07T10:15:00Z',
  },
  {
    id: 'setting-platform-name',
    key: 'nom_plateforme',
    value: 'VTC Démonstration',
    description: 'Valeur de test pour la présentation des paramètres.',
    modifiedAt: '2026-12-06T14:20:00Z',
  },
  {
    id: 'setting-support-email',
    key: 'email_assistance',
    value: 'assistance@example.test',
    description: 'Adresse fictive réservée aux exemples.',
    modifiedAt: '2026-12-05T08:40:00Z',
  },
]

export const simulatedAdminData = [
  {
    kind: 'account',
    id: 'admin-account-1',
    name: 'Administrateur démo',
    email: 'admin.demo@example.test',
    role: 'ADMIN',
    status: 'ACTIF',
  },
  {
    kind: 'account',
    id: 'admin-account-2',
    name: 'Super administrateur démo',
    email: 'super-admin.demo@example.test',
    role: 'SUPER_ADMIN',
    status: 'ACTIF',
  },
  {
    kind: 'permission',
    id: 'permission-transactions',
    code: 'DEMO_TRANSACTIONS_READ',
    name: 'Consulter les transactions',
  },
  {
    kind: 'permission',
    id: 'permission-reports',
    code: 'DEMO_REPORTS_READ',
    name: 'Consulter les rapports',
  },
  {
    kind: 'permission',
    id: 'permission-settings',
    code: 'DEMO_SETTINGS_READ',
    name: 'Consulter les paramètres',
  },
]

export const simulatedNotifications = [
  {
    id: 'notification-1',
    title: 'Course terminée',
    message: 'La course DEMO-104 est terminée dans les données de démonstration.',
    type: 'COURSE',
    channel: 'APPLICATION',
    status: 'ENVOYEE',
    createdAt: '2026-12-07T09:45:00Z',
  },
  {
    id: 'notification-2',
    title: 'Paiement en attente',
    message: 'Le paiement DEMO-PAY-208 est en attente de confirmation.',
    type: 'PAIEMENT',
    channel: 'APPLICATION',
    status: 'A_ENVOYER',
    createdAt: '2026-12-07T08:30:00Z',
  },
  {
    id: 'notification-3',
    title: 'Nouvelle demande de course',
    message: 'Une demande DEMO-RIDE-312 est disponible dans les exemples.',
    type: 'COURSE',
    channel: 'EMAIL',
    status: 'ENVOYEE',
    createdAt: '2026-12-06T16:10:00Z',
    readAt: '2026-12-06T16:20:00Z',
  },
  {
    id: 'notification-4',
    title: 'Envoi non abouti',
    message: 'Exemple de notification avec un statut d’envoi en échec.',
    type: 'SYSTEME',
    channel: 'PUSH',
    status: 'ECHEC',
    createdAt: '2026-12-06T11:25:00Z',
  },
]
