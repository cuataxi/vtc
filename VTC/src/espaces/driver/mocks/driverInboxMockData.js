// Données de démonstration locales, sans connexion à un service distant.
const HOUR = 60 * 60 * 1000

function ago(milliseconds) {
  return new Date(Date.now() - milliseconds).toISOString()
}

export const mockNotifications = [
  {
    id: 'notification-001',
    title: 'Document validé',
    body: 'Votre permis de conduire a été vérifié et validé.',
    createdAt: ago(18 * 60 * 1000),
    read: false,
    icon: 'check',
  },
  {
    id: 'notification-002',
    title: 'Nouvelle demande de course',
    body: 'Une demande de course est disponible dans votre espace chauffeur.',
    createdAt: ago(2 * HOUR),
    read: false,
    icon: 'inbox',
  },
  {
    id: 'notification-003',
    title: 'Bienvenue dans votre espace chauffeur',
    body: 'Retrouvez ici les informations utiles à votre activité.',
    createdAt: ago(26 * HOUR),
    read: true,
    icon: 'user',
  },
]

export const mockMessageContacts = [
  {
    id: 'contact-hery',
    contactName: 'Hery R.',
    contactRole: 'Passager',
  },
  {
    id: 'contact-mialy',
    contactName: 'Mialy R.',
    contactRole: 'Passager',
  },
  {
    id: 'contact-support',
    contactName: 'Assistance VTC',
    contactRole: 'Assistance',
  },
]

export const mockConversations = [
  {
    id: 'conversation-hery',
    contactId: 'contact-hery',
    contactName: 'Hery R.',
    contactRole: 'Passager',
    updatedAt: ago(8 * 60 * 1000),
    messages: [
      {
        id: 'message-hery-001',
        sender: 'passenger',
        text: 'Bonjour, je suis près de l’entrée principale.',
        sentAt: ago(15 * 60 * 1000),
        read: true,
        reactions: [],
      },
      {
        id: 'message-hery-002',
        sender: 'driver',
        text: 'Bonjour, j’arrive dans quelques minutes.',
        sentAt: ago(12 * 60 * 1000),
        read: true,
        reactions: [],
      },
      {
        id: 'message-hery-003',
        sender: 'passenger',
        text: 'Je porte une veste bleue.',
        sentAt: ago(8 * 60 * 1000),
        read: false,
        reactions: [],
      },
    ],
  },
  {
    id: 'conversation-support',
    contactId: 'contact-support',
    contactName: 'Assistance VTC',
    contactRole: 'Assistance',
    updatedAt: ago(3 * HOUR),
    messages: [
      {
        id: 'message-support-001',
        sender: 'support',
        text: 'Votre demande a bien été prise en compte.',
        sentAt: ago(3 * HOUR),
        read: true,
        reactions: [],
      },
    ],
  },
]
