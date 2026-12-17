# Intégration complète de la navbar flottante chauffeur

Cette archive regroupe l'intégration de la navbar flottante, ses panneaux contextuels et les pages/routes de notifications et de messagerie utilisées par le projet.

## Contenu de l'archive

### Composants et styles

- `src/driver/components/DriverFloatingNav.jsx` — navbar flottante, popovers Notifications/Messages, compteurs, fermeture au clic extérieur et à `Escape`.
- `src/driver/components/DriverTopbar.jsx` — Topbar sans accès profil en doublon; conserve titre, sous-titre, disponibilité et menu mobile.
- `src/driver/components/Icon.jsx` — icônes nécessaires aux accès et aux panneaux.
- `src/driver/layouts/DriverLayout.jsx` — intégration de la navbar dans le layout chauffeur et import de sa feuille CSS.
- `src/driver/styles/driver-floating-nav.css` — styles de la navbar, des popovers, des pages associées et des états responsive/animations.

### Navigation, pages et services de démonstration

- `src/driver/navigation.js` — chemins frontend notifications et messages.
- `src/driver/driverRoutes.jsx` — routes frontend pour la liste de notifications, la liste des conversations et le détail d'une conversation.
- `src/pages/driver/NotificationsPage.jsx`
- `src/pages/driver/MessagesPage.jsx`
- `src/pages/driver/MessageConversationPage.jsx`
- `src/driver/services/driverService.js` — exports des opérations de notifications et de messagerie.
- `src/driver/mocks/mockDriverApi.js` — adaptateur de démonstration utilisé par le service.
- `src/driver/mocks/driverInboxMockData.js` — données de démonstration de notifications/conversations.

Les autres composants, hooks, styles globaux et utilitaires importés par ces fichiers sont déjà présents dans l'architecture du projet VTC et ne sont pas dupliqués dans l'archive.

## Étapes d'intégration

1. Vérifiez que le projet cible contient déjà l'application chauffeur et les modules utilisés par `DriverLayout`, `DriverLink`, `Icon`, `useAsync`, `driverService` et `formatDateTime`.
2. À la racine du projet, extrayez le contenu de l'archive en conservant exactement l'arborescence `src/`.
3. Pour chaque fichier remplacé, fusionnez les changements locaux spécifiques au projet avant de conserver la version incluse.
4. Lancez `npm run lint`, puis `npm run build`.
5. Ouvrez `/driver` et vérifiez les deux icônes flottantes, les panneaux et le lien vers la messagerie complète.

Aucune dépendance npm supplémentaire n'est nécessaire.

## Routes et backend

Les chemins frontend inclus sont `/driver/notifications`, `/driver/messages` et `/driver/messages/:conversationId`. Le lien « Voir tous les messages » utilise `/driver/messages`; le profil conserve `/driver/profile`. Ces routes sont des routes frontend, pas des endpoints backend.

Dans le code actuel, `driverService.js` est relié à l'adaptateur mock local. Les opérations de lecture/marquage et l'état des messages sont donc ceux de la démonstration et ne sont pas persistés au rechargement. Aucun backend distant n'est fourni par cette archive. Pour la production, remplacez les appels de l'adaptateur dans `driverService.js` par les endpoints réels et émettez `driver-inbox-updated` après confirmation des mutations, afin de garder les popovers et les badges synchronisés.
