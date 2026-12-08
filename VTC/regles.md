# APPLICATION VTC
## Règles du projet, fonctionnalités et architecture

Version : 1.0  
Document de référence pour l'équipe de développement et l'agent IA de codage.

---

# 1. Objectif du document

Ce document définit le périmètre fonctionnel de l'application VTC, les responsabilités de chaque espace, les règles de développement et l'organisation générale du projet.

Il doit être consulté avant toute création ou modification de fonctionnalité.

L'application comprend trois espaces principaux :

1. Espace client
2. Espace chauffeur
3. Espace administration

Le système doit permettre au client de demander une course, au chauffeur de recevoir et gérer les courses qui lui sont proposées, et à l'administration de superviser le fonctionnement de la plateforme.

# 2. Règles générales du projet

## 2.1 Respect du périmètre

Les fonctionnalités décrites dans ce document constituent le périmètre autorisé.

L'agent de codage doit respecter les règles suivantes :

- Ne pas ajouter de fonctionnalité qui n'est pas décrite dans ce document.
- Ne pas créer de nouveaux rôles, espaces, menus ou modules sans validation.
- Ne pas modifier le fonctionnement d'une fonctionnalité existante sans demande explicite.
- Ne pas supprimer une fonctionnalité existante sans autorisation.
- Ne pas inventer de règles métier, de tarifs, de commissions, de pénalités ou de conditions.
- Ne pas ajouter de services externes sans validation.
- Ne pas créer de boutons qui ne réalisent aucune action.
- Ne pas présenter une opération comme réussie avant d'avoir reçu une confirmation réelle du système.
- Ne pas ajouter de données fictives dans l'environnement de production.

Lorsqu'une information est absente ou imprécise, l'agent doit demander une clarification avant de prendre une décision qui pourrait modifier le fonctionnement du produit.

## 2.2 Respect des rôles

Chaque utilisateur doit accéder uniquement aux fonctionnalités autorisées pour son rôle.

### Client
Le client gère son compte, ses réservations, ses courses, ses paiements et ses informations personnelles.

### Chauffeur
Le chauffeur gère son profil, sa disponibilité, les demandes qui lui sont proposées et les courses qui lui sont attribuées.

### Administrateur
L'administrateur supervise les utilisateurs, les chauffeurs, les courses et les autres éléments de la plateforme selon les droits qui lui sont accordés.

Aucun rôle supplémentaire ne doit être créé sans validation.

## 2.3 Qualité du code

- Examiner le projet existant avant toute modification.
- Respecter les technologies et l'organisation déjà adoptées.
- Réutiliser les composants et fonctions existants lorsqu'ils sont adaptés.
- Éviter les fichiers, composants et fonctions inutiles.
- Ne pas dupliquer du code déjà présent.
- Garder les responsabilités de chaque module clairement séparées.
- Utiliser des noms simples, cohérents et compréhensibles.
- Écrire des commentaires courts et naturels, uniquement lorsqu'ils apportent une information utile.
- Les commentaires doivent ressembler à ceux d'un développeur de l'équipe. Ne pas écrire de commentaires artificiels, de longs résumés du code ou de mentions telles que « généré par IA ».
- Ne pas ajouter de commentaires qui répètent simplement le nom d'une fonction.
- Ne pas laisser de code mort, de fonctions inutilisées ou de blocs temporaires après une modification.
- Ne pas introduire de dépendance supplémentaire sans nécessité et validation.
- Ne pas exposer de mots de passe, clés privées ou jetons dans le code.

## 2.4 Interface et expérience utilisateur

L'interface doit être minimaliste, claire et professionnelle.

Principes à respecter :

- Utiliser une présentation sobre et cohérente.
- Privilégier les espaces bien organisés et une hiérarchie visuelle claire.
- Utiliser des tailles de texte cohérentes entre les titres, sous-titres, contenus et informations secondaires.
- Éviter les dégradés, ombres fortes, effets lumineux, animations décoratives et effets visuels excessifs.
- Ne pas multiplier les cartes, encadrés ou couleurs sans utilité.
- Utiliser les couleurs de manière cohérente pour les actions et les statuts.
- Garder des boutons, champs, tableaux et fenêtres de dialogue homogènes.
- Adapter les écrans aux tailles d'appareils prévues.
- Prévoir des contrastes suffisants et des textes lisibles.
- Ne pas ajouter d'éléments décoratifs qui gênent l'utilisation.

Les messages affichés aux utilisateurs doivent être simples, naturels et compréhensibles. Ils ne doivent pas contenir de termes techniques destinés aux développeurs.

Exemples de messages adaptés :

- « Votre demande a bien été envoyée. »
- « Aucun chauffeur n'est disponible pour le moment. »
- « Une erreur est survenue. Veuillez réessayer. »
- « Vérifiez les informations saisies. »
- « Votre paiement est en attente de confirmation. »

Éviter les messages destinés aux développeurs tels que :

- « Erreur API 500 »
- « Null pointer »
- « Token invalide dans le service »
- « Échec de la requête HTTP »

Les détails techniques doivent être conservés dans les journaux de l'application, pas affichés directement aux utilisateurs.

## 2.5 États des écrans

Lorsqu'une fonctionnalité le nécessite, son interface doit prévoir :

- Un état de chargement.
- Un état normal.
- Un état sans résultat.
- Un état d'erreur.
- Un message de confirmation après une action réussie.

Les états doivent correspondre à la situation réelle. Une erreur ne doit jamais être remplacée par un message de réussite.

## 2.6 Données et sécurité

- Un client ne peut consulter que ses propres informations et courses.
- Un chauffeur ne peut consulter que les informations nécessaires à son activité et les courses qui lui sont proposées ou attribuées.
- Les administrateurs ne peuvent effectuer que les actions autorisées par leurs permissions.
- Les contrôles d'accès doivent être appliqués côté serveur.
- Masquer un bouton dans l'interface ne suffit pas à protéger une action.
- Les données personnelles doivent être limitées à ce qui est nécessaire.
- Les informations sensibles ne doivent pas apparaître dans les journaux ou messages destinés aux utilisateurs.
- Les données de démonstration doivent être séparées des données réelles.

# 3. Architecture générale du projet

L'architecture exacte doit respecter les technologies déjà choisies pour le projet. Les dossiers ci-dessous représentent une organisation fonctionnelle recommandée. Ils ne constituent pas une autorisation de changer la stack ou de reconstruire le projet existant.

## 3.1 Organisation générale

```text
vtc/
|
|-- frontend/
|   |
|   |-- client/
|   |   |-- pages/
|   |   |-- components/
|   |   |-- layouts/
|   |   |-- services/
|   |   |-- hooks/
|   |   |-- styles/
|   |   |-- assets/
|   |   |-- utils/
|   |   |
|   |-- driver/
|   |   |-- pages/
|   |   |-- components/
|   |   |-- layouts/
|   |   |-- services/
|   |   |-- hooks/
|   |   |-- styles/
|   |   |-- assets/
|   |   |-- utils/
|   |   |
|   |-- admin/
|       |-- pages/
|       |-- components/
|       |-- layouts/
|       |-- services/
|       |-- hooks/
|       |-- styles/
|       |-- assets/
|       |-- utils/
|
|-- backend/
|   |-- routes/
|   |-- controllers/
|   |-- services/
|   |-- models/
|   |-- middleware/
|   |-- validators/
|   |-- database/
|   |-- config/
|   |-- utils/
|
|-- docs/
|   |-- specifications/
|   |-- api/
|   |-- architecture/
|
|-- tests/
|
|-- README.md
```

## 3.2 Responsabilités des parties

### Frontend

Le frontend gère :

- L'affichage des pages.
- La navigation entre les écrans.
- Les formulaires et leurs validations visuelles.
- Les interactions avec l'utilisateur.
- L'affichage des données reçues.
- Les états de chargement, d'erreur et de confirmation.
- Les appels aux services prévus pour communiquer avec le backend.

Le frontend ne doit pas être responsable des règles sensibles telles que l'autorisation réelle d'une action, le calcul définitif d'un tarif ou la validation d'un paiement.

### Backend

Le backend gère :

- L'authentification et les sessions.
- Les autorisations selon les rôles.
- Les règles métier.
- Les réservations et les courses.
- L'attribution des chauffeurs.
- Les calculs officiels.
- Les paiements et leurs confirmations.
- L'enregistrement et la récupération des données.
- La validation des informations reçues.
- Les échanges avec les services externes autorisés.

### Base de données

La base de données conserve les informations nécessaires au fonctionnement de l'application, selon le modèle de données validé.

Aucune table, relation ou propriété ne doit être ajoutée uniquement par supposition. Les changements de structure doivent être cohérents avec les fonctionnalités approuvées.

## 3.3 Séparation des espaces frontend

Les espaces Client, Chauffeur et Administration doivent avoir des routes, layouts et composants adaptés à leurs usages.

Les composants communs peuvent être partagés lorsqu'ils ont réellement le même comportement. Les composants spécifiques à un espace doivent rester dans cet espace.

Un composant partagé ne doit pas introduire des comportements différents difficiles à maintenir.

## 3.4 Communication frontend et backend

- Les échanges doivent passer par les services prévus dans le projet.
- Les URL et paramètres doivent provenir de la configuration.
- Les formats de requête et de réponse doivent respecter les contrats API validés.
- Les erreurs doivent être traitées de manière cohérente.
- Les appels réseau ne doivent pas être dispersés directement dans tous les composants.
- Les données simulées doivent être isolées et facilement remplaçables.
- Ne pas inventer de route API, de champ ou de statut. Demander une validation si le contrat manque.

# 4. Fonctionnalités de l'espace client

## 4.1 Compte client

### Inscription
- Créer un compte avec les champs définis par le projet.
- Vérifier les champs obligatoires.
- Vérifier le format des informations.
- Afficher les erreurs de saisie.
- Afficher le résultat de la création du compte.

Ne pas ajouter de connexion avec un service tiers sans validation.

### Connexion et déconnexion
- Permettre au client de se connecter.
- Afficher un message clair en cas d'échec.
- Maintenir la session selon le fonctionnement prévu.
- Permettre au client de se déconnecter.

Ne pas inventer de mécanisme de récupération de compte.

### Profil
- Consulter ses informations personnelles.
- Modifier les informations autorisées.
- Afficher les modifications enregistrées.
- Afficher les erreurs de sauvegarde.
- Ne jamais donner accès au profil d'un autre client.

## 4.2 Réservation d'une course

### Saisie du trajet
- Saisir le lieu de départ.
- Saisir la destination.
- Sélectionner une adresse proposée par le service de recherche si celui-ci est intégré.
- Modifier le départ ou la destination avant confirmation.
- Afficher clairement les lieux sélectionnés.

### Informations du trajet
- Afficher la distance et la durée si elles sont fournies par le service prévu.
- Afficher l'itinéraire sur une carte si le service cartographique est configuré.
- Signaler clairement l'indisponibilité du service.
- Ne pas inventer de distance, de durée ou d'itinéraire.

### Choix du véhicule
- Afficher les catégories de véhicules configurées.
- Présenter les informations disponibles pour chaque catégorie.
- Permettre de sélectionner une catégorie disponible.
- Ne pas créer de catégorie ou d'option supplémentaire.

### Estimation du prix
- Afficher l'estimation fournie par le système de tarification.
- Afficher les détails du prix uniquement s'ils sont définis.
- Actualiser l'estimation lorsque le trajet ou le véhicule change, selon le fonctionnement prévu.
- Ne pas inventer de formule tarifaire.

### Confirmation
- Présenter un récapitulatif de la demande.
- Permettre de confirmer la réservation.
- Permettre de revenir modifier les informations avant confirmation.
- Afficher le résultat réel de l'envoi.
- Éviter les doubles soumissions.

## 4.3 Recherche et attribution d'un chauffeur

- Afficher l'état de recherche d'un chauffeur.
- Afficher la confirmation lorsqu'un chauffeur est attribué.
- Afficher les informations autorisées du chauffeur et du véhicule.
- Afficher un message lorsqu'aucun chauffeur n'est disponible.
- Actualiser l'état selon le mécanisme prévu.
- Ne pas attribuer un chauffeur depuis le frontend.

## 4.4 Suivi de la course

### Avant la prise en charge
- Afficher le statut de la course.
- Afficher les informations utiles du chauffeur.
- Afficher sa position uniquement si le service est disponible et autorisé.
- Afficher l'itinéraire si le service cartographique le permet.

### Pendant la course
- Afficher le statut réel de la course.
- Afficher le trajet et la position à partir des données disponibles.
- Actualiser les informations selon le mécanisme prévu.
- Ne pas permettre au client de modifier les étapes de la course.

### Annulation
- Afficher l'annulation uniquement lorsque le système l'autorise.
- Demander confirmation lorsque cela est prévu.
- Envoyer la demande au système.
- Afficher le résultat réel.
- Afficher les frais ou motifs uniquement s'ils sont définis.

Ne pas inventer de pénalité, de délai ou de condition d'annulation.

## 4.5 Paiement et reçu

- Afficher le montant final communiqué par le système.
- Afficher uniquement les moyens de paiement activés.
- Permettre de sélectionner un moyen disponible si le parcours le prévoit.
- Afficher le statut réel du paiement.
- Signaler clairement les paiements en attente ou échoués.
- Afficher le reçu lorsque le système le fournit.
- Ne pas stocker de données bancaires sensibles.

Ne pas ajouter de portefeuille électronique, de recharge, de remboursement automatique ou de paiement fractionné sans validation.

## 4.6 Historique des courses

- Afficher les courses du client connecté.
- Présenter les informations disponibles : date, départ, destination, statut et montant.
- Consulter le détail d'une course.
- Afficher les statuts officiels.
- Afficher un message lorsque l'historique est vide.
- Ne jamais afficher les courses d'un autre client.

## 4.7 Évaluation du chauffeur

- Proposer une évaluation après une course éligible.
- Permettre de sélectionner une note selon l'échelle définie.
- Permettre un commentaire uniquement si cette option est validée.
- Envoyer l'évaluation.
- Afficher le résultat de l'envoi.

Ne pas ajouter de classement public ou de récompense.

## 4.8 Assistance

- Afficher les moyens de contact configurés.
- Consulter les informations d'aide disponibles.
- Envoyer une demande uniquement si le module est prévu.
- Afficher le résultat de l'envoi.

Ne pas inventer de chat en direct ou de centre d'appels.

## 4.9 Notifications

- Afficher les notifications liées au compte et aux courses si le service est intégré.
- Distinguer les notifications lues et non lues si cette fonction existe.
- Ouvrir l'écran concerné lorsque la notification contient une destination valide.

Ne pas ajouter de notifications promotionnelles sans validation.

## 4.10 Fonctionnalités non autorisées sans validation

- Réservation planifiée ou récurrente.
- Courses avec plusieurs arrêts.
- Réservation pour une autre personne.
- Course partagée ou covoiturage.
- Abonnement ou programme de fidélité.
- Parrainage et récompenses.
- Portefeuille électronique.
- Pourboire.
- Chat ou appel intégré.
- Codes promotionnels.
- Partage public de position.
- Fonctionnalités sociales.

## 4.11 Parcours client de référence

1. Le client se connecte.
2. Il saisit le départ et la destination.
3. Il consulte les informations de trajet disponibles.
4. Il choisit une catégorie de véhicule.
5. Il consulte l'estimation officielle.
6. Il confirme sa demande.
7. Il attend l'attribution d'un chauffeur.
8. Il consulte les informations du chauffeur.
9. Il suit le statut de la course.
10. Il consulte le montant final et le statut du paiement.
11. Il consulte le reçu si disponible.
12. Il évalue le chauffeur si le système le permet.

# 5. Fonctionnalités de l'espace chauffeur

## 5.1 Compte chauffeur

### Connexion et déconnexion
- Permettre au chauffeur de se connecter avec le système existant.
- Afficher les erreurs de connexion.
- Permettre la déconnexion.

Ne pas créer un système d'authentification parallèle.

### État du compte
- Afficher le statut du compte retourné par le système.
- Présenter les restrictions uniquement lorsqu'elles sont définies.
- Ne pas permettre au chauffeur de modifier son propre statut de validation.

Les statuts possibles doivent être confirmés par le projet avant leur utilisation.

### Profil
- Consulter ses informations personnelles.
- Modifier les champs autorisés.
- Consulter les informations du véhicule associé.
- Afficher les confirmations et erreurs de mise à jour.
- Ne pas consulter le profil d'un autre chauffeur.

## 5.2 Tableau de bord

- Afficher le statut de disponibilité.
- Afficher les indicateurs de courses et de revenus disponibles.
- Afficher les dernières courses si elles existent.
- Donner accès aux fonctionnalités autorisées.
- Afficher un état vide lorsque les données sont absentes.

Ne pas inventer de statistiques, d'objectifs, de classements ou de primes.

## 5.3 Disponibilité

- Afficher le statut en ligne ou hors ligne.
- Permettre le passage en ligne si le compte est autorisé.
- Permettre le passage hors ligne.
- Afficher le statut confirmé par le système.
- Signaler les erreurs et indisponibilités.
- Ne pas forcer un changement local lorsque le serveur le refuse.

Ne pas ajouter de planification automatique des horaires.

## 5.4 Réception des demandes

### Affichage
- Afficher les demandes réellement proposées au chauffeur.
- Afficher les lieux et informations autorisés.
- Afficher la distance, la durée et l'estimation si elles sont disponibles.
- Afficher un délai de réponse uniquement s'il est défini.

### Acceptation et refus
- Permettre d'accepter une demande encore valide.
- Permettre de refuser une demande si cette action est prévue.
- Éviter les doubles actions.
- Afficher le résultat réel.
- Gérer les demandes expirées ou déjà attribuées.
- Ne pas inventer de pénalité ou de limite de refus.

## 5.5 Gestion d'une course

### Détail
- Afficher les informations de la course attribuée.
- Afficher les informations nécessaires sur le client.
- Afficher le lieu de prise en charge et la destination autorisée.
- Ne pas exposer d'informations personnelles inutiles.

### Progression
- Afficher le statut officiel.
- Permettre uniquement les actions autorisées.
- Afficher les actions disponibles selon le statut.
- Afficher le résultat de chaque action.
- Gérer les erreurs de transition.

### Étapes métier à confirmer
Les étapes envisagées sont :

1. Demande reçue.
2. Demande acceptée.
3. Chauffeur en route vers le client.
4. Chauffeur arrivé au point de prise en charge.
5. Course commencée.
6. Course terminée.
7. Course annulée.

Les valeurs exactes et les transitions doivent être définies par le backend. Ne pas ajouter de statut supplémentaire.

### Annulation et incident
- Afficher l'annulation uniquement si elle est autorisée.
- Demander un motif uniquement si le système le prévoit.
- Afficher le résultat retourné.
- Afficher les informations d'assistance configurées.

Ne pas inventer de frais, sanctions ou procédures.

## 5.6 Carte et géolocalisation

- Afficher une carte si un fournisseur est configuré.
- Afficher la position du chauffeur selon les autorisations.
- Afficher les lieux et itinéraires fournis par le service.
- Gérer le refus d'autorisation de géolocalisation.
- Signaler les erreurs du service.
- Ne pas simuler une position réelle.

Ne pas ajouter de navigation vocale ou de suivi en arrière-plan sans validation.

## 5.7 Historique

- Afficher les courses du chauffeur connecté.
- Afficher les dates, trajets, statuts et montants disponibles.
- Consulter le détail d'une course.
- Gérer les listes vides et les erreurs.
- Ne pas modifier une course terminée.

## 5.8 Revenus

- Afficher les montants fournis par le système.
- Afficher les totaux par période si les données existent.
- Afficher les commissions uniquement si elles sont définies.
- Distinguer les montants estimés, en attente et confirmés si ces statuts existent.
- Ne pas inventer de calcul de commission.

Ne pas ajouter de retrait, de transfert ou de portefeuille sans validation.

## 5.9 Documents et véhicule

- Consulter les documents associés au compte.
- Afficher leur statut officiel.
- Permettre le dépôt ou le remplacement d'un document si cette fonction est prévue.
- Afficher les erreurs de format ou d'envoi.
- Consulter les informations du véhicule.
- Ne pas approuver soi-même un document.

## 5.10 Assistance et notifications

- Afficher le canal d'assistance configuré.
- Afficher les notifications relatives aux demandes et aux courses si elles sont intégrées.
- Ouvrir l'élément concerné depuis une notification.

Ne pas ajouter de chat ou d'appel intégré sans validation.

## 5.11 Fonctionnalités non autorisées sans validation

- Attribution manuelle des courses par le chauffeur.
- Modification du tarif ou de la destination pendant une course.
- Gestion avancée de flotte.
- Gestion de plusieurs chauffeurs par un même compte.
- Retraits ou virements.
- Portefeuille électronique.
- Primes, bonus et objectifs.
- Classement des chauffeurs.
- Parrainage.
- Planification des horaires.
- Navigation vocale.
- Chat ou appels intégrés.

## 5.12 Parcours chauffeur de référence

1. Le chauffeur se connecte.
2. Le système vérifie son autorisation à travailler.
3. Il consulte son tableau de bord.
4. Il passe en ligne.
5. Il reçoit une demande qui lui est proposée.
6. Il accepte ou refuse selon les actions disponibles.
7. S'il accepte, il consulte les informations de prise en charge.
8. Il progresse selon les étapes officielles.
9. Il termine la course selon la procédure prévue.
10. Il consulte les montants disponibles.
11. La course apparaît dans son historique.

# 6. Fonctionnalités de l'espace administration

## 6.1 Accès administrateur

- Permettre la connexion avec le système existant.
- Afficher les erreurs de connexion.
- Afficher uniquement les menus autorisés.
- Permettre la déconnexion.
- Afficher un message clair en cas d'accès refusé.
- Respecter les permissions attribuées.

Ne pas créer de niveau d'administration supplémentaire sans validation.

## 6.2 Tableau de bord

- Afficher les indicateurs globaux fournis par le backend.
- Afficher les statistiques de courses selon les statuts disponibles.
- Afficher le nombre de clients et de chauffeurs si les données existent.
- Afficher les montants et revenus selon les définitions validées.
- Afficher les demandes en attente si cette notion existe.
- Afficher les activités récentes disponibles.
- Filtrer par période si cette fonction est prise en charge.

Ne pas inventer de KPI, de prévisions ou d'objectifs.

## 6.3 Gestion des clients

- Afficher la liste des clients.
- Rechercher un client selon les champs disponibles.
- Filtrer et paginer si les services le permettent.
- Consulter la fiche d'un client.
- Afficher les informations utiles du compte.
- Consulter les courses associées si l'accès est autorisé.
- Modifier uniquement les champs autorisés.
- Activer, désactiver ou suspendre un compte uniquement si ces actions existent.
- Afficher le résultat réel de chaque action.

Ne pas exposer de données sensibles sans nécessité.

## 6.4 Gestion des chauffeurs

- Afficher la liste des chauffeurs.
- Rechercher et filtrer les chauffeurs.
- Consulter une fiche chauffeur.
- Consulter les informations du véhicule.
- Afficher le statut du compte et la disponibilité si ces données existent.
- Consulter les documents soumis.
- Modifier le statut uniquement avec une action autorisée.
- Afficher le résultat réel de chaque action.

Ne pas créer de gestion de flotte ou de sous-comptes sans validation.

## 6.5 Validation des chauffeurs et documents

- Afficher les dossiers en attente si ce statut existe.
- Consulter les informations et documents soumis.
- Afficher les statuts officiels.
- Permettre d'approuver ou de refuser selon les permissions.
- Demander un motif uniquement si la règle le prévoit.
- Afficher le résultat retourné par le système.
- Présenter clairement les dossiers déjà traités.

Ne pas approuver automatiquement un document ni inventer des critères de validation.

## 6.6 Supervision des courses

- Afficher les courses accessibles.
- Rechercher et filtrer selon les champs disponibles.
- Consulter le détail d'une course.
- Afficher les lieux, dates, participants, statuts et montants disponibles.
- Afficher les événements d'une course si les données existent.
- Distinguer les courses en cours et terminées selon les statuts officiels.
- Permettre une intervention uniquement si elle est définie et autorisée.

Ne pas modifier une course ou attribuer un chauffeur manuellement sans règle validée.

## 6.7 Paiements et transactions

- Afficher les transactions fournies par le système.
- Rechercher et filtrer selon les champs disponibles.
- Consulter le détail d'une transaction.
- Afficher le montant, le moyen et le statut retournés.
- Afficher les références autorisées.
- Permettre un remboursement uniquement si la règle, la permission et le service sont validés.
- Ne jamais présenter une opération comme réussie avant confirmation du système.

Ne pas ajouter de comptabilité avancée ou de portefeuille sans validation.

## 6.8 Réclamations et assistance

- Afficher les demandes de support si le module existe.
- Consulter le détail d'une demande.
- Afficher son statut et les informations utiles.
- Modifier le statut uniquement selon les transitions définies.
- Ajouter une réponse uniquement si cette fonction est prévue.
- Afficher les confirmations et erreurs.

Ne pas inventer de système de tickets, de chat ou de délai de traitement.

## 6.9 Rapports et statistiques

- Afficher les rapports fournis par le backend.
- Filtrer par période si cette fonction est disponible.
- Afficher les tableaux et graphiques correspondant aux données réelles.
- Afficher clairement les périodes et unités.
- Permettre un export uniquement si le format est validé.
- Ne pas calculer d'indicateur financier non défini.
- Ne pas ajouter de prévisions automatiques.

## 6.10 Paramètres de la plateforme

Uniquement si une interface de configuration est prévue :

- Consulter les paramètres existants.
- Modifier les paramètres autorisés.
- Gérer les catégories de véhicules configurées.
- Gérer les zones desservies si cette fonction existe.
- Gérer les paramètres tarifaires selon les règles validées.
- Demander confirmation avant les changements sensibles.
- Afficher les valeurs réellement enregistrées.

Ne pas inventer de tarifs, commissions, frais ou zones.

## 6.11 Comptes administrateurs et permissions

- Afficher les comptes administrateurs si cette gestion fait partie du projet.
- Afficher les rôles et permissions définis.
- Permettre uniquement les actions autorisées.
- Ne pas créer de rôle supplémentaire.
- Ne pas permettre à un administrateur de s'accorder des droits non autorisés.
- Maintenir les contrôles côté serveur.

## 6.12 Notifications administratives

- Afficher les alertes fournies par le système.
- Ouvrir l'élément concerné.
- Distinguer les notifications lues et non lues si cette fonction existe.

Ne pas ajouter de campagnes marketing ou d'alertes non prévues.

## 6.13 Fonctionnalités non autorisées sans validation

- Gestion multi-agences ou multi-villes.
- Gestion avancée de flotte.
- Comptabilité complète.
- Facturation fiscale.
- Campagnes marketing.
- Codes promotionnels.
- Fidélité et parrainage.
- Analyse prédictive.
- Outils d'intelligence artificielle métier.
- Chat interne ou centre d'appels.
- Rôles hiérarchiques supplémentaires.

## 6.14 Parcours administrateur de référence

1. L'administrateur se connecte.
2. Le système affiche les menus autorisés.
3. Il consulte le tableau de bord.
4. Il consulte les clients ou les chauffeurs.
5. Il examine un dossier chauffeur si son rôle le permet.
6. Il consulte les courses et leurs détails.
7. Il consulte les transactions et leurs statuts.
8. Il traite une réclamation si le module existe.
9. Il consulte les rapports et paramètres autorisés.
10. Il se déconnecte.

# 7. Règles de présentation des messages

Les textes affichés dans l'application doivent être rédigés pour les utilisateurs finaux.

Ils doivent être courts, précis et naturels.

Exemples :

| Situation | Message |
|---|---|
| Réservation envoyée | Votre demande a bien été envoyée. |
| Recherche en cours | Nous recherchons un chauffeur disponible. |
| Aucun chauffeur | Aucun chauffeur n'est disponible pour le moment. |
| Paiement en attente | Votre paiement est en attente de confirmation. |
| Erreur de formulaire | Vérifiez les informations saisies. |
| Problème temporaire | Une erreur est survenue. Veuillez réessayer. |
| Accès refusé | Vous n'avez pas accès à cette page. |
| Liste vide | Aucun résultat à afficher. |

Ne pas afficher directement les détails techniques d'une erreur. Les informations utiles au diagnostic doivent être enregistrées dans les journaux prévus à cet effet.

# 8. Règles de commentaires dans le code

Les commentaires doivent rester simples et naturels.

Exemples adaptés :

```text
// Récupérer les courses du client
// Vérifier les informations du formulaire
// Mettre à jour le statut de la course
```

Éviter :

- Les commentaires très longs qui expliquent chaque ligne.
- Les commentaires qui répètent exactement le nom de la fonction.
- Les mentions « généré par IA ».
- Les commentaires décoratifs.
- Les commentaires contenant des emojis.
- Les commentaires qui annoncent inutilement une section du code.
- Les commentaires qui ne sont plus vrais après une modification.

Le code doit rester compréhensible par sa structure, ses noms et la séparation de ses responsabilités.

# 9. Règles de travail pour l'agent IA

Avant toute intervention :

1. Lire ce document en entier.
2. Examiner l'architecture actuelle du projet.
3. Identifier l'espace concerné.
4. Identifier la fonctionnalité exacte à traiter.
5. Vérifier les composants, services et fonctions déjà présents.
6. Vérifier les contrats API et les règles métier disponibles.
7. Signaler les informations manquantes avant de prendre une décision importante.

Pendant le développement :

1. Modifier uniquement les éléments nécessaires à la tâche.
2. Réutiliser les composants existants lorsqu'ils conviennent.
3. Ne pas dupliquer les fonctionnalités.
4. Ne pas ajouter de dépendance sans raison valable.
5. Ne pas modifier les autres espaces sans nécessité.
6. Ne pas inventer de données ou de comportements.
7. Conserver le style minimaliste et professionnel du projet.
8. Traiter correctement les erreurs et les états d'interface.

Après le développement :

1. Vérifier le fonctionnement de la fonctionnalité.
2. Vérifier les parcours liés dans les autres espaces.
3. Vérifier qu'aucune fonctionnalité existante n'a été cassée.
4. Exécuter les tests pertinents.
5. Corriger les erreurs introduites par la modification.
6. Indiquer les fichiers modifiés.
7. Résumer simplement ce qui a été réalisé.
8. Signaler les points qui nécessitent une décision.

# 10. Conditions de validation d'une fonctionnalité

Une fonctionnalité peut être considérée comme terminée lorsque :

- Elle correspond à la description de ce document.
- Elle respecte les permissions du rôle concerné.
- Les actions prévues fonctionnent réellement.
- Les données affichées proviennent de la source prévue.
- Les formulaires et validations nécessaires fonctionnent.
- Les états de chargement, d'erreur et d'absence de données sont traités.
- Les messages destinés aux utilisateurs sont clairs.
- L'interface respecte le design général du projet.
- Aucun module non demandé n'a été ajouté.
- Les fonctionnalités existantes liées restent opérationnelles.
- Les tests pertinents ont été exécutés.

# 11. Informations à valider avant leur implémentation

Les éléments suivants ne doivent pas être inventés. Ils doivent être définis par le responsable du projet et documentés lorsqu'une décision est prise.

- Les champs exacts de l'inscription client et chauffeur.
- Les méthodes de vérification des comptes.
- Les statuts définitifs des comptes et des documents.
- Les catégories de véhicules.
- Les règles de calcul des tarifs.
- Les commissions et éventuels frais.
- Les conditions d'annulation.
- Les transitions exactes des courses.
- Les moyens de paiement.
- Le fournisseur cartographique.
- Le fonctionnement de la géolocalisation.
- Le mécanisme de notification.
- Les permissions administratives.
- Les règles de remboursement.
- Les informations visibles par chaque rôle.

Tant qu'une règle n'est pas validée, l'agent doit éviter de l'implémenter et continuer uniquement les tâches qui n'en dépendent pas.

# 12. Instruction finale

Ce document est la référence fonctionnelle et les règles de développement du projet VTC.

L'agent IA doit suivre les fonctionnalités et les limites décrites ici. Il ne doit pas chercher à enrichir le produit de sa propre initiative.

La priorité est de produire une application stable, cohérente, simple à utiliser, maintenable et conforme aux décisions de l'équipe.

En cas de doute, ne pas inventer. Demander une validation.
