# Conception Merise complète - Application VTC

Version 1.0 — 8 décembre 2026

## 1. Présentation et périmètre

L'application permet à un client de demander un trajet, à un chauffeur validé de prendre en charge la demande, puis aux deux parties de suivre et clôturer la course. L'administration contrôle les comptes, les chauffeurs, les véhicules, les tarifs, les paiements et les réclamations.

Acteurs :
- Client : inscription, demande de trajet, suivi, paiement, historique et évaluation.
- Chauffeur : inscription, documents, véhicules, disponibilité, acceptation et réalisation des courses.
- Administrateur : validation des dossiers, supervision des courses, gestion des tarifs, paiements et réclamations.
- Super administrateur : gestion des comptes administratifs, rôles et permissions.
- Services externes : cartographie, notifications et paiement, selon les fournisseurs retenus.

Hypothèses de travail :
1. Un compte possède un rôle principal.
2. Un chauffeur peut posséder plusieurs véhicules.
3. Une course concerne un client, au plus un chauffeur et au plus un véhicule.
4. Une demande peut recevoir plusieurs propositions, mais ne peut produire qu'une seule course.
5. Une course possède un paiement principal ; plusieurs tentatives de transaction sont possibles.
6. Les montants sont exprimés en Ariary (MGA) et stockés en nombres entiers.
7. Les données historiques ne sont pas supprimées lors de la désactivation d'un compte.
8. Les règles commerciales encore inconnues sont signalées à la fin du document.

## 2. Règles de gestion

| Code | Règle |
|---|---|
| RG01 | Chaque utilisateur possède un identifiant unique. |
| RG02 | Le téléphone est unique ; l'e-mail est unique lorsqu'il est renseigné. |
| RG03 | Un chauffeur doit être validé avant de recevoir une course. |
| RG04 | Un véhicule doit être validé et adapté à la catégorie demandée. |
| RG05 | Un chauffeur ne peut pas réaliser deux courses simultanément. |
| RG06 | Un véhicule ne peut pas être utilisé sur deux courses simultanées. |
| RG07 | Une demande contient un départ, une destination et une catégorie. |
| RG08 | Le prix estimé est calculé avec un tarif applicable à la date de la demande. |
| RG09 | Le tarif et les éléments de calcul sont conservés pour assurer la traçabilité. |
| RG10 | Une demande peut recevoir plusieurs propositions de chauffeurs. |
| RG11 | Une seule proposition peut être retenue pour une demande. |
| RG12 | Une proposition possède une date d'expiration. |
| RG13 | Les transitions de statut sont contrôlées par le serveur. |
| RG14 | Une annulation conserve son auteur, sa date et son motif. |
| RG15 | Une course terminée ou annulée ne revient pas à un état antérieur. |
| RG16 | Le prix final et la commission appliquée sont conservés dans la course. |
| RG17 | Une confirmation de paiement doit être vérifiée avant validation. |
| RG18 | Une même notification de paiement ne doit pas être traitée deux fois. |
| RG19 | Une course terminée peut recevoir une évaluation de chaque partie. |
| RG20 | Un utilisateur ne peut pas déposer deux fois la même évaluation pour une course et une cible. |
| RG21 | Une réclamation est liée à une course et à son auteur. |
| RG22 | Les actions administratives sensibles sont enregistrées dans un journal. |
| RG23 | Les mots de passe ne sont jamais stockés en clair. |
| RG24 | Les montants sont toujours associés à une devise. |
| RG25 | Une position géographique doit contenir une latitude, une longitude et une date. |

## 3. Dictionnaire de données

| Donnée | Description | Type indicatif | Règle |
|---|---|---|---|
| id | Identifiant | BIGINT | Clé primaire |
| nom, prenom | Identité | VARCHAR(100) | Selon le profil |
| email | Adresse électronique | VARCHAR(190) | Unique, nullable |
| telephone | Téléphone | VARCHAR(25) | Unique |
| mot_de_passe_hash | Empreinte du mot de passe | VARCHAR(255) | Jamais en clair |
| statut | État d'un objet | VARCHAR(30) | Valeurs contrôlées |
| latitude | Latitude | DECIMAL(10,7) | -90 à 90 |
| longitude | Longitude | DECIMAL(10,7) | -180 à 180 |
| montant | Montant en Ariary | BIGINT UNSIGNED | Positif ou nul |
| devise | Devise | CHAR(3) | MGA par défaut |
| distance_km | Distance | DECIMAL(8,2) | Positive ou nulle |
| duree_minutes | Durée | INT UNSIGNED | Positive ou nulle |
| date_creation | Date de création | DATETIME | Obligatoire |
| date_modification | Date de modification | DATETIME | Facultative |
| reference | Référence fonctionnelle | VARCHAR(100) | Unique selon le contexte |
| commentaire | Texte libre | TEXT | Facultatif |

## 4. MCD - Modèle conceptuel des données

### 4.1 Entités et identifiants

- **UTILISATEUR** : #id_utilisateur, nom, prenom, email, telephone, mot_de_passe_hash, photo_profil, role_principal, statut_compte, telephone_verifie, email_verifie, date_creation, date_modification, date_derniere_connexion.
- **PROFIL_CHAUFFEUR** : #id_profil, numero_permis, categorie_permis, date_expiration_permis, date_naissance, statut_verification, date_validation, motif_refus, note_moyenne, nombre_courses.
- **VEHICULE** : #id_vehicule, marque, modele, immatriculation, couleur, annee, nombre_places, categorie, photo, statut_validation, date_validation.
- **DOCUMENT_CHAUFFEUR** : #id_document_chauffeur, type_document, numero_document, fichier, date_emission, date_expiration, statut_verification, motif_refus, date_depot, date_verification.
- **DOCUMENT_VEHICULE** : #id_document_vehicule, type_document, numero_document, fichier, date_emission, date_expiration, statut_verification, motif_refus, date_depot, date_verification.
- **ADRESSE_FAVORITE** : #id_adresse, nom_adresse, adresse_complete, latitude, longitude, instructions, date_creation.
- **CATEGORIE_COURSE** : #id_categorie, nom, description, nombre_places_min, nombre_places_max, actif.
- **TARIF** : #id_tarif, nom, prix_prise_en_charge, prix_par_km, prix_par_minute, montant_minimum, frais_supplementaires, date_debut_validite, date_fin_validite, actif.
- **DEMANDE_COURSE** : #id_demande, reference, adresse_depart, latitude_depart, longitude_depart, adresse_destination, latitude_destination, longitude_destination, distance_estimee, duree_estimee, prix_estime, devise, commentaire_client, date_demande, date_expiration, statut.
- **PROPOSITION_COURSE** : #id_proposition, prix_propose, distance_estimee, duree_estimee, statut, date_envoi, date_expiration, date_reponse.
- **COURSE** : #id_course, reference, statut, adresse_depart, latitude_depart, longitude_depart, adresse_destination, latitude_destination, longitude_destination, distance_reelle, duree_reelle, prix_estime, prix_final, devise, commission_plateforme, montant_chauffeur, date_acceptation, date_arrivee, date_debut, date_fin, date_annulation, motif_annulation, annule_par, date_creation.
- **POSITION_CHAUFFEUR** : #id_position, latitude, longitude, precision_metres, vitesse, date_position.
- **PAIEMENT** : #id_paiement, reference, montant, devise, mode_paiement, statut, reference_prestataire, date_initiation, date_confirmation, date_remboursement.
- **TRANSACTION_PAIEMENT** : #id_transaction, reference_transaction, type_transaction, montant, statut, reponse_prestataire, date_transaction.
- **EVALUATION** : #id_evaluation, note, commentaire, auteur_type, cible_type, date_evaluation.
- **RECLAMATION** : #id_reclamation, sujet, description, statut, priorite, reponse, date_creation, date_cloture.
- **NOTIFICATION** : #id_notification, titre, message, type, canal, statut_envoi, date_creation, date_envoi, date_lecture.
- **ADMINISTRATION** : #id_administration, fonction, statut, date_activation.
- **ROLE** : #id_role, nom_role, description.
- **PERMISSION** : #id_permission, code_permission, nom_permission, description.
- **JOURNAL_AUDIT** : #id_audit, action, entite_concernee, identifiant_entite, ancienne_valeur, nouvelle_valeur, adresse_ip, date_action.
- **PARAMETRE** : #id_parametre, cle, valeur, description, date_modification.

### 4.2 Associations et cardinalités

| Association | Entité A | Cardinalité A | Entité B | Cardinalité B |
|---|---|---:|---|---:|
| possède_profil | UTILISATEUR | 1,1 | PROFIL_CHAUFFEUR | 0,1 |
| possède_véhicule | PROFIL_CHAUFFEUR | 0,N | VEHICULE | 1,1 |
| dépose_document | PROFIL_CHAUFFEUR | 0,N | DOCUMENT_CHAUFFEUR | 1,1 |
| justifie_véhicule | VEHICULE | 0,N | DOCUMENT_VEHICULE | 1,1 |
| enregistre_adresse | UTILISATEUR | 0,N | ADRESSE_FAVORITE | 1,1 |
| effectue_demande | UTILISATEUR | 0,N | DEMANDE_COURSE | 1,1 |
| choisit_catégorie | CATEGORIE_COURSE | 0,N | DEMANDE_COURSE | 1,1 |
| reçoit_proposition | DEMANDE_COURSE | 0,N | PROPOSITION_COURSE | 1,1 |
| émet_proposition | PROFIL_CHAUFFEUR | 0,N | PROPOSITION_COURSE | 1,1 |
| produit_course | DEMANDE_COURSE | 0,1 | COURSE | 1,1 |
| réalise | PROFIL_CHAUFFEUR | 0,N | COURSE | 0,1 |
| utilise | VEHICULE | 0,N | COURSE | 0,1 |
| applique_tarif | TARIF | 0,N | COURSE | 0,1 |
| enregistre_position | PROFIL_CHAUFFEUR | 0,N | POSITION_CHAUFFEUR | 1,1 |
| possède_paiement | COURSE | 1,1 | PAIEMENT | 1,1 |
| possède_transaction | PAIEMENT | 0,N | TRANSACTION_PAIEMENT | 1,1 |
| reçoit_évaluation | COURSE | 0,2 | EVALUATION | 1,1 |
| dépose_réclamation | UTILISATEUR | 0,N | RECLAMATION | 1,1 |
| concerne | COURSE | 0,N | RECLAMATION | 1,1 |
| reçoit | UTILISATEUR | 0,N | NOTIFICATION | 1,1 |
| possède_profil_admin | UTILISATEUR | 0,1 | ADMINISTRATION | 1,1 |
| reçoit_rôle | ADMINISTRATION | 1,N | ROLE | 0,N |
| définit_permission | ROLE | 0,N | PERMISSION | 0,N |
| effectue_action | UTILISATEUR | 0,N | JOURNAL_AUDIT | 1,1 |
| modifie | UTILISATEUR | 0,N | PARAMETRE | 0,1 |

Note : la cardinalité COURSE-PAIEMENT suppose un paiement principal obligatoire. Si les courses peuvent être gratuites ou réglées après leur clôture, rendre le paiement facultatif côté COURSE.

### 4.3 Vue synthétique

```text
UTILISATEUR (client) 1 --- 0,N DEMANDE_COURSE
DEMANDE_COURSE      1 --- 0,N PROPOSITION_COURSE
PROFIL_CHAUFFEUR    1 --- 0,N PROPOSITION_COURSE
DEMANDE_COURSE      1 --- 0,1 COURSE
PROFIL_CHAUFFEUR    1 --- 0,N COURSE
VEHICULE            1 --- 0,N COURSE
COURSE              1 --- 1   PAIEMENT
PAIEMENT            1 --- 0,N TRANSACTION_PAIEMENT
COURSE              1 --- 0,2 EVALUATION
COURSE              1 --- 0,N RECLAMATION
```

## 5. MLD - Modèle logique relationnel

Les clés étrangères sont notées FK. Les clés composées sont précisées.

```text
UTILISATEUR(
 id_utilisateur PK, nom, prenom, email UNIQUE, telephone UNIQUE,
 mot_de_passe_hash, photo_profil, role_principal, statut_compte,
 telephone_verifie, email_verifie, date_creation, date_modification,
 date_derniere_connexion
)

PROFIL_CHAUFFEUR(
 id_profil PK, id_utilisateur FK UNIQUE, numero_permis, categorie_permis,
 date_expiration_permis, date_naissance, statut_verification,
 date_validation, motif_refus, note_moyenne, nombre_courses
)

ADMINISTRATION(
 id_administration PK, id_utilisateur FK UNIQUE, fonction, statut, date_activation
)
ROLE(id_role PK, nom_role UNIQUE, description)
PERMISSION(id_permission PK, code_permission UNIQUE, nom_permission, description)
ADMIN_ROLE(id_administration PK/FK, id_role PK/FK)
ROLE_PERMISSION(id_role PK/FK, id_permission PK/FK)

VEHICULE(
 id_vehicule PK, id_profil FK, marque, modele, immatriculation UNIQUE,
 couleur, annee, nombre_places, categorie, photo, statut_validation,
 date_validation, date_creation, date_modification
)

DOCUMENT_CHAUFFEUR(
 id_document_chauffeur PK, id_profil FK, type_document, numero_document,
 fichier, date_emission, date_expiration, statut_verification, motif_refus,
 date_depot, date_verification
)
DOCUMENT_VEHICULE(
 id_document_vehicule PK, id_vehicule FK, type_document, numero_document,
 fichier, date_emission, date_expiration, statut_verification, motif_refus,
 date_depot, date_verification
)

ADRESSE_FAVORITE(
 id_adresse PK, id_utilisateur FK, nom_adresse, adresse_complete,
 latitude, longitude, instructions, date_creation
)
CATEGORIE_COURSE(
 id_categorie PK, nom UNIQUE, description, nombre_places_min,
 nombre_places_max, actif
)
TARIF(
 id_tarif PK, id_categorie FK, nom, prix_prise_en_charge, prix_par_km,
 prix_par_minute, montant_minimum, frais_supplementaires,
 date_debut_validite, date_fin_validite, actif
)

DEMANDE_COURSE(
 id_demande PK, reference UNIQUE, id_client FK, id_categorie FK,
 adresse_depart, latitude_depart, longitude_depart, adresse_destination,
 latitude_destination, longitude_destination, distance_estimee,
 duree_estimee, prix_estime, devise, commentaire_client,
 date_demande, date_expiration, statut
)
PROPOSITION_COURSE(
 id_proposition PK, id_demande FK, id_profil FK, id_vehicule FK,
 prix_propose, distance_estimee, duree_estimee, statut,
 date_envoi, date_expiration, date_reponse,
 UNIQUE(id_demande, id_profil)
)
COURSE(
 id_course PK, reference UNIQUE, id_demande FK UNIQUE, id_client FK,
 id_profil FK NULL, id_vehicule FK NULL, id_tarif FK NULL, statut,
 adresses_et_coordonnees_depart_destination, distance_reelle, duree_reelle,
 prix_estime, prix_final, devise, commission_plateforme, montant_chauffeur,
 dates_et_motifs_de_suivi
)
POSITION_CHAUFFEUR(
 id_position PK, id_profil FK, id_course FK NULL, latitude, longitude,
 precision_metres, vitesse, date_position
)

PAIEMENT(
 id_paiement PK, id_course FK UNIQUE, reference UNIQUE, montant, devise,
 mode_paiement, statut, reference_prestataire UNIQUE NULL,
 date_initiation, date_confirmation, date_remboursement
)
TRANSACTION_PAIEMENT(
 id_transaction PK, id_paiement FK, reference_transaction UNIQUE NULL,
 type_transaction, montant, statut, reponse_prestataire, date_transaction
)
EVALUATION(
 id_evaluation PK, id_course FK, id_auteur FK, id_cible FK, note,
 commentaire, auteur_type, cible_type, date_evaluation,
 UNIQUE(id_course, id_auteur, id_cible)
)
RECLAMATION(
 id_reclamation PK, id_course FK, id_auteur FK, id_agent_assigne FK NULL,
 sujet, description, statut, priorite, reponse, date_creation, date_cloture
)
NOTIFICATION(
 id_notification PK, id_utilisateur FK, titre, message, type, canal,
 statut_envoi, date_creation, date_envoi, date_lecture
)
JOURNAL_AUDIT(
 id_audit PK, id_utilisateur FK NULL, action, entite_concernee,
 identifiant_entite, ancienne_valeur, nouvelle_valeur, adresse_ip, date_action
)
PARAMETRE(
 id_parametre PK, cle UNIQUE, valeur, description, modifie_par FK NULL,
 date_modification
)
```

## 6. MPD - Modèle physique des données

### 6.1 Conventions

- SGBD proposé : MySQL 8.0 avec InnoDB.
- Encodage : utf8mb4.
- Identifiants : BIGINT UNSIGNED AUTO_INCREMENT.
- Montants : BIGINT UNSIGNED en MGA.
- Coordonnées : DECIMAL(10,7).
- Dates : DATETIME.
- Les suppressions en cascade sont évitées sur les données historiques et financières.
- Les règles impliquant plusieurs enregistrements sont contrôlées dans des transactions côté serveur.

### 6.2 Script SQL de base

Le script suivant matérialise les tables principales. Il est volontairement présenté comme une base de migration à compléter et tester avant la production.

```sql
CREATE DATABASE IF NOT EXISTS vtc
 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE vtc;

CREATE TABLE utilisateurs (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 nom VARCHAR(100) NOT NULL,
 prenom VARCHAR(100) NULL,
 email VARCHAR(190) NULL UNIQUE,
 telephone VARCHAR(25) NOT NULL UNIQUE,
 mot_de_passe_hash VARCHAR(255) NOT NULL,
 photo_profil VARCHAR(500) NULL,
 role_principal ENUM('CLIENT','CHAUFFEUR','ADMIN','SUPER_ADMIN') NOT NULL,
 statut_compte ENUM('ACTIF','EN_ATTENTE','SUSPENDU','DESACTIVE') NOT NULL DEFAULT 'EN_ATTENTE',
 telephone_verifie BOOLEAN NOT NULL DEFAULT FALSE,
 email_verifie BOOLEAN NOT NULL DEFAULT FALSE,
 date_creation DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 date_modification DATETIME NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
 date_derniere_connexion DATETIME NULL
) ENGINE=InnoDB;

CREATE TABLE profils_chauffeurs (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 utilisateur_id BIGINT UNSIGNED NOT NULL UNIQUE,
 numero_permis VARCHAR(100) NOT NULL,
 categorie_permis VARCHAR(50) NULL,
 date_expiration_permis DATE NULL,
 date_naissance DATE NULL,
 statut_verification ENUM('EN_ATTENTE','EN_VERIFICATION','VALIDE','REFUSE') NOT NULL DEFAULT 'EN_ATTENTE',
 date_validation DATETIME NULL,
 motif_refus TEXT NULL,
 note_moyenne DECIMAL(3,2) NOT NULL DEFAULT 0,
 nombre_courses INT UNSIGNED NOT NULL DEFAULT 0,
 date_creation DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 date_modification DATETIME NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
 FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id)
) ENGINE=InnoDB;

CREATE TABLE vehicules (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 chauffeur_id BIGINT UNSIGNED NOT NULL,
 marque VARCHAR(80) NOT NULL,
 modele VARCHAR(80) NOT NULL,
 immatriculation VARCHAR(30) NOT NULL UNIQUE,
 couleur VARCHAR(50) NULL,
 annee SMALLINT UNSIGNED NULL,
 nombre_places TINYINT UNSIGNED NOT NULL,
 categorie VARCHAR(50) NOT NULL,
 photo VARCHAR(500) NULL,
 statut_validation ENUM('EN_ATTENTE','VALIDE','REFUSE','INACTIF') NOT NULL DEFAULT 'EN_ATTENTE',
 date_validation DATETIME NULL,
 date_creation DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 date_modification DATETIME NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
 FOREIGN KEY (chauffeur_id) REFERENCES profils_chauffeurs(id),
 INDEX idx_vehicule_chauffeur_statut (chauffeur_id, statut_validation)
) ENGINE=InnoDB;

CREATE TABLE documents_chauffeurs (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 chauffeur_id BIGINT UNSIGNED NOT NULL,
 type_document VARCHAR(60) NOT NULL,
 numero_document VARCHAR(100) NULL,
 fichier VARCHAR(500) NOT NULL,
 date_emission DATE NULL,
 date_expiration DATE NULL,
 statut_verification ENUM('EN_ATTENTE','VALIDE','REFUSE','EXPIRE') NOT NULL DEFAULT 'EN_ATTENTE',
 motif_refus TEXT NULL,
 date_depot DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 date_verification DATETIME NULL,
 FOREIGN KEY (chauffeur_id) REFERENCES profils_chauffeurs(id)
) ENGINE=InnoDB;

CREATE TABLE documents_vehicules (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 vehicule_id BIGINT UNSIGNED NOT NULL,
 type_document VARCHAR(60) NOT NULL,
 numero_document VARCHAR(100) NULL,
 fichier VARCHAR(500) NOT NULL,
 date_emission DATE NULL,
 date_expiration DATE NULL,
 statut_verification ENUM('EN_ATTENTE','VALIDE','REFUSE','EXPIRE') NOT NULL DEFAULT 'EN_ATTENTE',
 motif_refus TEXT NULL,
 date_depot DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 date_verification DATETIME NULL,
 FOREIGN KEY (vehicule_id) REFERENCES vehicules(id)
) ENGINE=InnoDB;

CREATE TABLE categories_courses (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 nom VARCHAR(80) NOT NULL UNIQUE,
 description TEXT NULL,
 nombre_places_min TINYINT UNSIGNED NOT NULL DEFAULT 1,
 nombre_places_max TINYINT UNSIGNED NOT NULL,
 actif BOOLEAN NOT NULL DEFAULT TRUE
) ENGINE=InnoDB;

CREATE TABLE tarifs (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 categorie_id BIGINT UNSIGNED NOT NULL,
 nom VARCHAR(100) NOT NULL,
 prix_prise_en_charge BIGINT UNSIGNED NOT NULL,
 prix_par_km BIGINT UNSIGNED NOT NULL,
 prix_par_minute BIGINT UNSIGNED NOT NULL DEFAULT 0,
 montant_minimum BIGINT UNSIGNED NOT NULL DEFAULT 0,
 frais_supplementaires BIGINT UNSIGNED NOT NULL DEFAULT 0,
 date_debut_validite DATETIME NOT NULL,
 date_fin_validite DATETIME NULL,
 actif BOOLEAN NOT NULL DEFAULT TRUE,
 FOREIGN KEY (categorie_id) REFERENCES categories_courses(id),
 INDEX idx_tarif_validite (categorie_id, actif, date_debut_validite, date_fin_validite)
) ENGINE=InnoDB;

CREATE TABLE demandes_courses (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 reference VARCHAR(50) NOT NULL UNIQUE,
 client_id BIGINT UNSIGNED NOT NULL,
 categorie_id BIGINT UNSIGNED NOT NULL,
 adresse_depart VARCHAR(500) NOT NULL,
 latitude_depart DECIMAL(10,7) NOT NULL,
 longitude_depart DECIMAL(10,7) NOT NULL,
 adresse_destination VARCHAR(500) NOT NULL,
 latitude_destination DECIMAL(10,7) NOT NULL,
 longitude_destination DECIMAL(10,7) NOT NULL,
 distance_estimee_km DECIMAL(8,2) NULL,
 duree_estimee_minutes INT UNSIGNED NULL,
 prix_estime BIGINT UNSIGNED NOT NULL,
 devise CHAR(3) NOT NULL DEFAULT 'MGA',
 commentaire_client TEXT NULL,
 date_demande DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 date_expiration DATETIME NULL,
 statut ENUM('EN_RECHERCHE','CHAUFFEUR_TROUVE','ACCEPTEE','ANNULEE','EXPIREE') NOT NULL DEFAULT 'EN_RECHERCHE',
 FOREIGN KEY (client_id) REFERENCES utilisateurs(id),
 FOREIGN KEY (categorie_id) REFERENCES categories_courses(id),
 INDEX idx_demande_client_date (client_id, date_demande),
 INDEX idx_demande_statut_date (statut, date_demande)
) ENGINE=InnoDB;

CREATE TABLE propositions_courses (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 demande_id BIGINT UNSIGNED NOT NULL,
 chauffeur_id BIGINT UNSIGNED NOT NULL,
 vehicule_id BIGINT UNSIGNED NOT NULL,
 prix_propose BIGINT UNSIGNED NOT NULL,
 distance_estimee_km DECIMAL(8,2) NULL,
 duree_estimee_minutes INT UNSIGNED NULL,
 statut ENUM('EN_ATTENTE','ACCEPTEE','REFUSEE','EXPIREE','ANNULEE') NOT NULL DEFAULT 'EN_ATTENTE',
 date_envoi DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 date_expiration DATETIME NOT NULL,
 date_reponse DATETIME NULL,
 FOREIGN KEY (demande_id) REFERENCES demandes_courses(id),
 FOREIGN KEY (chauffeur_id) REFERENCES profils_chauffeurs(id),
 FOREIGN KEY (vehicule_id) REFERENCES vehicules(id),
 UNIQUE KEY uq_demande_chauffeur (demande_id, chauffeur_id),
 INDEX idx_proposition_chauffeur (chauffeur_id, statut, date_expiration)
) ENGINE=InnoDB;

CREATE TABLE courses (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 reference VARCHAR(50) NOT NULL UNIQUE,
 demande_id BIGINT UNSIGNED NOT NULL UNIQUE,
 client_id BIGINT UNSIGNED NOT NULL,
 chauffeur_id BIGINT UNSIGNED NULL,
 vehicule_id BIGINT UNSIGNED NULL,
 tarif_id BIGINT UNSIGNED NULL,
 statut ENUM('EN_ATTENTE','ACCEPTEE','CHAUFFEUR_EN_ROUTE','CHAUFFEUR_ARRIVE','EN_COURS','TERMINEE','ANNULEE') NOT NULL DEFAULT 'EN_ATTENTE',
 adresse_depart VARCHAR(500) NOT NULL,
 latitude_depart DECIMAL(10,7) NOT NULL,
 longitude_depart DECIMAL(10,7) NOT NULL,
 adresse_destination VARCHAR(500) NOT NULL,
 latitude_destination DECIMAL(10,7) NOT NULL,
 longitude_destination DECIMAL(10,7) NOT NULL,
 distance_reelle_km DECIMAL(8,2) NULL,
 duree_reelle_minutes INT UNSIGNED NULL,
 prix_estime BIGINT UNSIGNED NOT NULL,
 prix_final BIGINT UNSIGNED NULL,
 devise CHAR(3) NOT NULL DEFAULT 'MGA',
 commission_plateforme BIGINT UNSIGNED NULL,
 montant_chauffeur BIGINT UNSIGNED NULL,
 date_acceptation DATETIME NULL,
 date_arrivee_chauffeur DATETIME NULL,
 date_debut_course DATETIME NULL,
 date_fin_course DATETIME NULL,
 date_annulation DATETIME NULL,
 motif_annulation TEXT NULL,
 annule_par ENUM('CLIENT','CHAUFFEUR','ADMIN') NULL,
 date_creation DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (demande_id) REFERENCES demandes_courses(id),
 FOREIGN KEY (client_id) REFERENCES utilisateurs(id),
 FOREIGN KEY (chauffeur_id) REFERENCES profils_chauffeurs(id),
 FOREIGN KEY (vehicule_id) REFERENCES vehicules(id),
 FOREIGN KEY (tarif_id) REFERENCES tarifs(id),
 INDEX idx_course_client_date (client_id, date_creation),
 INDEX idx_course_chauffeur_statut (chauffeur_id, statut),
 INDEX idx_course_statut_date (statut, date_creation)
) ENGINE=InnoDB;

CREATE TABLE positions_chauffeurs (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 chauffeur_id BIGINT UNSIGNED NOT NULL,
 course_id BIGINT UNSIGNED NULL,
 latitude DECIMAL(10,7) NOT NULL,
 longitude DECIMAL(10,7) NOT NULL,
 precision_metres DECIMAL(8,2) NULL,
 vitesse DECIMAL(8,2) NULL,
 date_position DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (chauffeur_id) REFERENCES profils_chauffeurs(id),
 FOREIGN KEY (course_id) REFERENCES courses(id),
 INDEX idx_position_chauffeur_date (chauffeur_id, date_position),
 INDEX idx_position_course_date (course_id, date_position)
) ENGINE=InnoDB;

CREATE TABLE paiements (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 course_id BIGINT UNSIGNED NOT NULL UNIQUE,
 reference VARCHAR(60) NOT NULL UNIQUE,
 montant BIGINT UNSIGNED NOT NULL,
 devise CHAR(3) NOT NULL DEFAULT 'MGA',
 mode_paiement ENUM('ESPECES','MOBILE_MONEY','CARTE','AUTRE') NOT NULL,
 statut ENUM('EN_ATTENTE','CONFIRME','ECHOUE','REMBOURSE','PARTIELLEMENT_REMBOURSE') NOT NULL DEFAULT 'EN_ATTENTE',
 reference_prestataire VARCHAR(150) NULL UNIQUE,
 date_initiation DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 date_confirmation DATETIME NULL,
 date_remboursement DATETIME NULL,
 FOREIGN KEY (course_id) REFERENCES courses(id)
) ENGINE=InnoDB;

CREATE TABLE transactions_paiement (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 paiement_id BIGINT UNSIGNED NOT NULL,
 reference_transaction VARCHAR(150) NULL UNIQUE,
 type_transaction ENUM('PAIEMENT','REMBOURSEMENT','AJUSTEMENT') NOT NULL,
 montant BIGINT UNSIGNED NOT NULL,
 statut ENUM('EN_ATTENTE','CONFIRMEE','ECHOUEE') NOT NULL,
 reponse_prestataire JSON NULL,
 date_transaction DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (paiement_id) REFERENCES paiements(id),
 INDEX idx_transaction_paiement_date (paiement_id, date_transaction)
) ENGINE=InnoDB;

CREATE TABLE adresses_favorites (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 utilisateur_id BIGINT UNSIGNED NOT NULL,
 nom_adresse VARCHAR(80) NOT NULL,
 adresse_complete VARCHAR(500) NOT NULL,
 latitude DECIMAL(10,7) NOT NULL,
 longitude DECIMAL(10,7) NOT NULL,
 instructions VARCHAR(500) NULL,
 date_creation DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id)
) ENGINE=InnoDB;

CREATE TABLE evaluations (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 course_id BIGINT UNSIGNED NOT NULL,
 auteur_id BIGINT UNSIGNED NOT NULL,
 cible_id BIGINT UNSIGNED NOT NULL,
 note TINYINT UNSIGNED NOT NULL,
 commentaire TEXT NULL,
 auteur_type ENUM('CLIENT','CHAUFFEUR') NOT NULL,
 cible_type ENUM('CLIENT','CHAUFFEUR') NOT NULL,
 date_evaluation DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (course_id) REFERENCES courses(id),
 FOREIGN KEY (auteur_id) REFERENCES utilisateurs(id),
 FOREIGN KEY (cible_id) REFERENCES utilisateurs(id),
 CHECK (note BETWEEN 1 AND 5),
 UNIQUE KEY uq_evaluation (course_id, auteur_id, cible_id)
) ENGINE=InnoDB;

CREATE TABLE reclamations (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 course_id BIGINT UNSIGNED NOT NULL,
 auteur_id BIGINT UNSIGNED NOT NULL,
 agent_assigne_id BIGINT UNSIGNED NULL,
 sujet VARCHAR(180) NOT NULL,
 description TEXT NOT NULL,
 statut ENUM('OUVERTE','EN_COURS','EN_ATTENTE_CLIENT','RESOLUE','FERMEE') NOT NULL DEFAULT 'OUVERTE',
 priorite ENUM('BASSE','NORMALE','HAUTE','URGENTE') NOT NULL DEFAULT 'NORMALE',
 reponse TEXT NULL,
 date_creation DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 date_cloture DATETIME NULL,
 FOREIGN KEY (course_id) REFERENCES courses(id),
 FOREIGN KEY (auteur_id) REFERENCES utilisateurs(id),
 FOREIGN KEY (agent_assigne_id) REFERENCES utilisateurs(id),
 INDEX idx_reclamation_statut_date (statut, date_creation)
) ENGINE=InnoDB;

CREATE TABLE notifications (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 utilisateur_id BIGINT UNSIGNED NOT NULL,
 titre VARCHAR(180) NOT NULL,
 message TEXT NOT NULL,
 type_notification VARCHAR(60) NOT NULL,
 canal ENUM('APPLICATION','SMS','EMAIL','PUSH') NOT NULL DEFAULT 'APPLICATION',
 statut_envoi ENUM('A_ENVOYER','ENVOYEE','ECHEC','LUE') NOT NULL DEFAULT 'A_ENVOYER',
 date_creation DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 date_envoi DATETIME NULL,
 date_lecture DATETIME NULL,
 FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id),
 INDEX idx_notification_utilisateur_date (utilisateur_id, date_creation)
) ENGINE=InnoDB;

CREATE TABLE roles (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 nom VARCHAR(80) NOT NULL UNIQUE,
 description TEXT NULL
) ENGINE=InnoDB;

CREATE TABLE permissions (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 code VARCHAR(100) NOT NULL UNIQUE,
 nom VARCHAR(120) NOT NULL,
 description TEXT NULL
) ENGINE=InnoDB;

CREATE TABLE administration_roles (
 administration_id BIGINT UNSIGNED NOT NULL,
 role_id BIGINT UNSIGNED NOT NULL,
 PRIMARY KEY (administration_id, role_id)
) ENGINE=InnoDB;

CREATE TABLE roles_permissions (
 role_id BIGINT UNSIGNED NOT NULL,
 permission_id BIGINT UNSIGNED NOT NULL,
 PRIMARY KEY (role_id, permission_id),
 FOREIGN KEY (role_id) REFERENCES roles(id),
 FOREIGN KEY (permission_id) REFERENCES permissions(id)
) ENGINE=InnoDB;

CREATE TABLE journaux_audit (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 utilisateur_id BIGINT UNSIGNED NULL,
 action VARCHAR(100) NOT NULL,
 entite_concernee VARCHAR(100) NOT NULL,
 identifiant_entite VARCHAR(100) NULL,
 ancienne_valeur JSON NULL,
 nouvelle_valeur JSON NULL,
 adresse_ip VARCHAR(45) NULL,
 date_action DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id),
 INDEX idx_audit_date (date_action),
 INDEX idx_audit_entite (entite_concernee, identifiant_entite)
) ENGINE=InnoDB;

CREATE TABLE parametres (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 cle VARCHAR(120) NOT NULL UNIQUE,
 valeur TEXT NOT NULL,
 description TEXT NULL,
 modifie_par BIGINT UNSIGNED NULL,
 date_modification DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 FOREIGN KEY (modifie_par) REFERENCES utilisateurs(id)
) ENGINE=InnoDB;
```

Le script constitue une première version exécutable, mais doit être testé avec la version exacte de MySQL retenue. La relation entre `administration_roles` et les profils administratifs devra être complétée par les clés étrangères correspondant à la table d'administration finale. Les contraintes de disponibilité et de transitions de statut doivent être contrôlées côté serveur.

## 7. MCT - Modèle conceptuel des traitements

### Processus A : inscription client
Événement : formulaire envoyé.
1. Contrôler les champs.
2. Vérifier l'unicité du téléphone et de l'e-mail.
3. Hacher le mot de passe.
4. Créer le compte.
5. Déclencher la vérification du contact.
Résultat : compte créé, ou formulaire à corriger.

### Processus B : inscription chauffeur
Événement : demande pour devenir chauffeur.
1. Enregistrer le profil.
2. Recevoir les documents personnels.
3. Enregistrer le ou les véhicules.
4. Recevoir les justificatifs des véhicules.
5. Placer le dossier en attente.
6. Informer l'administration.
Résultat : dossier soumis, incomplet, validé ou refusé.

### Processus C : demande de course
Événement : le client confirme un trajet.
1. Vérifier l'état du compte.
2. Vérifier le départ, la destination et la catégorie.
3. Obtenir distance et durée estimées.
4. Identifier le tarif actif.
5. Calculer et afficher le prix estimé.
6. Enregistrer la demande.
7. Rechercher des chauffeurs éligibles.
8. Envoyer les propositions.
Résultat : demande en recherche, absence de chauffeur ou demande invalide.

### Processus D : attribution
Événement : un chauffeur accepte une proposition.
1. Vérifier la validité de la proposition.
2. Vérifier le compte, le dossier, le véhicule et les documents.
3. Vérifier la disponibilité réelle du chauffeur et du véhicule.
4. Verrouiller la demande dans une transaction.
5. Attribuer la course.
6. Fermer les propositions concurrentes.
7. Informer les parties.
Résultat : course attribuée ou acceptation refusée si la disponibilité a changé.

### Processus E : réalisation
Événements : chauffeur en route, arrivé, course commencée, course terminée.
1. Vérifier chaque transition de statut.
2. Enregistrer les dates.
3. Actualiser les positions lorsque le suivi est actif.
4. Informer le client.
5. Calculer le montant final à la clôture.
6. Enregistrer commission et montant chauffeur.
Résultat : course terminée et montant dû disponible.

### Processus F : paiement
Événement : demande de paiement ou confirmation d'espèces.
1. Vérifier le montant dû.
2. Créer le paiement et sa tentative.
3. Interroger ou vérifier le prestataire si nécessaire.
4. Vérifier référence, montant et devise.
5. Enregistrer le résultat de manière idempotente.
6. Informer les parties.
Résultat : paiement confirmé, en attente, échoué ou remboursé.

### Processus G : réclamation
Événement : formulaire de réclamation envoyé.
1. Vérifier le lien entre auteur et course.
2. Enregistrer le dossier.
3. Affecter un agent.
4. Suivre les échanges et les changements de statut.
5. Enregistrer la réponse et clôturer.
Résultat : réclamation ouverte, en cours, résolue ou fermée.

## 8. MOT - Modèle organisationnel des traitements

| Traitement | Responsable | Moment | Espace | Contrôle |
|---|---|---|---|---|
| Inscription client | Client et système | Création du compte | Client | Unicité et vérification |
| Dossier chauffeur | Chauffeur | Avant activité | Chauffeur | Pièces obligatoires |
| Validation chauffeur | Administrateur | Après dépôt | Administration | Documents valides |
| Validation véhicule | Administrateur | Après dépôt | Administration | Conformité du véhicule |
| Demande de course | Client et système | À la demande | Client | Coordonnées et estimation |
| Recherche | Système | Après demande | Service métier | Disponibilité |
| Acceptation | Chauffeur et système | Avant expiration | Chauffeur | Attribution atomique |
| Suivi | Chauffeur et système | Pendant la course | Client et chauffeur | Date des positions |
| Clôture | Chauffeur et système | À destination | Chauffeur | Statut et prix final |
| Paiement | Client, prestataire et système | Après clôture | Client et services | Confirmation |
| Réclamation | Agent administratif | Selon besoin | Administration | Historique |
| Gestion tarifaire | Administrateur autorisé | À chaque changement | Administration | Date d'effet et audit |
| Gestion des accès | Super administrateur | Selon besoin | Administration | Permissions |

## 9. Cycle de vie des statuts

Demande :
```text
EN_RECHERCHE -> CHAUFFEUR_TROUVE -> ACCEPTEE
       |                 |
       +-> ANNULEE       +-> EN_RECHERCHE si attribution échouée
       +-> EXPIREE
```

Course :
```text
EN_ATTENTE -> ACCEPTEE -> CHAUFFEUR_EN_ROUTE
           -> CHAUFFEUR_ARRIVE -> EN_COURS -> TERMINEE
           -> ANNULEE (depuis les états où l'annulation est autorisée)
```

Proposition :
```text
EN_ATTENTE -> ACCEPTEE | REFUSEE | EXPIREE | ANNULEE
```

Paiement :
```text
EN_ATTENTE -> CONFIRME | ECHOUE
CONFIRME -> REMBOURSE | PARTIELLEMENT_REMBOURSE
```

Une course terminée ou annulée ne doit pas revenir à un état antérieur. Une correction exceptionnelle doit être tracée et autorisée.

## 10. Contrôles et sécurité

Disponibilité chauffeur :
- compte actif ;
- profil validé ;
- statut en ligne ;
- véhicule validé de la catégorie demandée ;
- documents obligatoires valides ;
- aucune course active incompatible ;
- position suffisamment récente.

Intégrité financière :
- montant et devise conservés ;
- commission et part chauffeur calculées selon la règle en vigueur ;
- total réparti cohérent ;
- référence externe unique ;
- notifications de paiement traitées une seule fois.

Géolocalisation :
- coordonnées dans les plages autorisées ;
- position datée ;
- position ancienne identifiée comme telle ;
- durée de conservation définie.

Protection :
- mots de passe hachés avec une méthode adaptée ;
- accès aux documents limités ;
- permissions contrôlées côté serveur ;
- journalisation des actions sensibles ;
- sauvegardes et procédure de restauration ;
- politique de conservation des données définie.

## 11. Transactions critiques

### Attribution d'une course
1. Ouvrir une transaction SQL.
2. Verrouiller la demande.
3. Vérifier qu'elle est toujours disponible.
4. Vérifier le chauffeur et le véhicule.
5. Vérifier l'absence de course active.
6. Attribuer la course et accepter la proposition.
7. Fermer les autres propositions.
8. Mettre à jour la demande.
9. Valider la transaction.
10. Envoyer les notifications après validation.

En cas d'erreur, annuler la transaction. Deux chauffeurs ne doivent jamais recevoir la même course.

### Confirmation d'un paiement
1. Vérifier l'authenticité de la confirmation.
2. Contrôler la référence, le montant et la devise.
3. Vérifier que la transaction n'a pas déjà été traitée.
4. Mettre à jour paiement et transaction dans une seule transaction SQL.
5. Valider.
6. Envoyer la notification.

## 12. Index recommandés

| Table | Index | Utilité |
|---|---|---|
| utilisateurs | téléphone, e-mail uniques | Connexion et unicité |
| profils_chauffeurs | utilisateur_id unique | Profil du chauffeur |
| véhicules | chauffeur_id, statut_validation | Véhicules utilisables |
| demandes_courses | statut, date_demande | Demandes en attente |
| demandes_courses | client_id, date_demande | Historique client |
| propositions_courses | chauffeur_id, statut, expiration | Propositions reçues |
| courses | chauffeur_id, statut | Courses actives |
| courses | client_id, date_creation | Historique client |
| positions_chauffeurs | chauffeur_id, date_position | Dernière position |
| paiements | statut, date_initiation | Suivi financier |
| notifications | utilisateur_id, date_creation | Notifications |
| journaux_audit | entité, identifiant_entité | Historique d'une action |

Pour une recherche géographique importante, prévoir un index spatial ou une stratégie de géohachage. Éviter de parcourir toutes les positions pour chaque recherche.

## 13. Correspondance entre espaces et tables

| Espace | Tables principales |
|---|---|
| Client | utilisateurs, catégories_courses, tarifs, adresses_favorites, demandes_courses, propositions_courses, courses, paiements, évaluations, réclamations, notifications |
| Chauffeur | utilisateurs, profils_chauffeurs, véhicules, documents_chauffeurs, documents_vehicules, propositions_courses, courses, positions_chauffeurs, paiements, notifications |
| Administration | utilisateurs, profils_chauffeurs, véhicules, documents, catégories_courses, tarifs, demandes_courses, courses, paiements, réclamations, journaux_audit |
| Super administration | administrations, rôles, permissions, paramètres, journaux_audit |

## 14. Points métier à confirmer

| Sujet | Décision attendue | Conséquence |
|---|---|---|
| Inscription | Téléphone, e-mail ou les deux | Unicité et vérification |
| Véhicules | Un ou plusieurs par chauffeur | Affectation |
| Catégories | Types et nombre de places | Catégories et véhicules |
| Distribution | Diffusion à plusieurs chauffeurs ou attribution directe | Propositions |
| Acceptation | Premier chauffeur ou choix du client | Processus d'attribution |
| Tarification | Fixe, distance, durée ou combinaison | Calcul du prix |
| Commission | Pourcentage ou montant fixe | Répartition |
| Annulation | Délais, motifs et frais | Traitement et historique |
| Paiement | Espèces, Mobile Money, carte | Paiements et transactions |
| Versement chauffeur | Manuel ou automatique | Éventuelle table de versements |
| Évaluation | Client seul ou réciproque | Évaluations |
| Réservation | Immédiate ou planifiée | Date et créneaux |
| Géolocalisation | Fréquence et conservation | Historique des positions |
| Administration | Rôles et permissions | Gestion des accès |
| Réclamations | Simple dossier ou messagerie | Éventuelle table de messages |

## 15. Étapes de validation avant développement

1. Valider les règles métier du chapitre 14.
2. Dessiner le MCD dans un outil de modélisation et contrôler les cardinalités.
3. Vérifier que le MLD correspond exactement au MCD.
4. Adapter le MPD au SGBD réellement retenu.
5. Créer les migrations et les index.
6. Tester les cas simultanés : deux chauffeurs acceptent, un chauffeur reçoit deux courses, une confirmation de paiement est reçue plusieurs fois.
7. Tester les transitions de statut et les permissions.
8. Préparer les sauvegardes et la restauration.

## 16. Conclusion

Ce document fournit le MCD, le MLD, une proposition de MPD MySQL, le MCT et le MOT de l'application VTC. Il constitue une base de conception et non un schéma de production figé. Les décisions commerciales du chapitre 14 doivent être confirmées avant de verrouiller définitivement la structure.
