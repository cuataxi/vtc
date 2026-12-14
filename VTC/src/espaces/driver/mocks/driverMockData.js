// Données de démonstration : elles n'existent pas dans la base de données.

const MINUTE = 60 * 1000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

function ago(milliseconds) {
  return new Date(Date.now() - milliseconds).toISOString()
}

export const mockDriver = {
  id_utilisateur: 1,
  nom: 'Rakoto',
  prenom: 'Rivo',
  email: 'rivo.rakoto@example.mg',
  telephone: '+261 34 00 000 01',
  photo_profil: null,
  role_principal: 'CHAUFFEUR',
  statut_compte: 'ACTIF',
  telephone_verifie: true,
  email_verifie: true,
  date_creation: ago(2 * 365 * DAY),
  date_modification: ago(DAY),
  date_derniere_connexion: ago(20 * 60 * 1000),
}

export const mockDriverProfile = {
  id_profil: 11,
  id_utilisateur: 1,
  numero_permis: 'PERMIS-TA-2026-001',
  categorie_permis: 'B',
  date_expiration_permis: '2028-12-31',
  date_naissance: '1992-04-18',
  statut_verification: 'VALIDE',
  date_validation: ago(18 * DAY),
  motif_refus: null,
  note_moyenne: '4.82',
  nombre_courses: 247,
}

export const mockDriverVehicles = [
  {
    id_vehicule: 21,
    id_profil: 11,
    marque: 'Toyota',
    modele: 'Yaris',
    immatriculation: '1234 TAA',
    couleur: 'Blanc',
    annee: 2021,
    nombre_places: 4,
    categorie: 'Standard',
    photo: null,
    statut_validation: 'VALIDE',
    date_validation: ago(18 * DAY),
  },
  {
    id_vehicule: 22,
    id_profil: 11,
    marque: 'Suzuki',
    modele: 'Dzire',
    immatriculation: '5678 TBB',
    couleur: 'Gris',
    annee: 2023,
    nombre_places: 4,
    categorie: 'Confort',
    photo: null,
    statut_validation: 'EN_ATTENTE',
    date_validation: null,
  },
]

export const mockDriverDocuments = [
  {
    id_document_chauffeur: 31,
    id_profil: 11,
    type_document: 'Permis de conduire',
    numero_document: 'PERMIS-TA-2026-001',
    fichier: '/demo/permis-conduire.pdf',
    date_emission: '2023-01-15',
    date_expiration: '2028-12-31',
    statut_verification: 'VALIDE',
    motif_refus: null,
    date_depot: ago(22 * DAY),
    date_verification: ago(18 * DAY),
  },
  {
    id_document_chauffeur: 32,
    id_profil: 11,
    type_document: 'Carte nationale d’identité',
    numero_document: '101 221 456 789',
    fichier: '/demo/carte-identite.pdf',
    date_emission: '2020-06-10',
    date_expiration: '2030-06-10',
    statut_verification: 'VALIDE',
    motif_refus: null,
    date_depot: ago(22 * DAY),
    date_verification: ago(18 * DAY),
  },
  {
    id_document_chauffeur: 33,
    id_profil: 11,
    type_document: 'Assurance véhicule',
    numero_document: 'ASS-2026-4451',
    fichier: '/demo/assurance.pdf',
    date_emission: '2026-01-01',
    date_expiration: '2026-12-31',
    statut_verification: 'EXPIRE',
    motif_refus: 'La date d’expiration est dépassée.',
    date_depot: ago(100 * DAY),
    date_verification: ago(95 * DAY),
  },
]

export const mockVehicleDocuments = [
  {
    id_document_vehicule: 41,
    id_vehicule: 21,
    type_document: 'Carte grise',
    numero_document: 'CG-1234-TAA',
    fichier: '/demo/carte-grise.pdf',
    date_emission: '2021-03-10',
    date_expiration: null,
    statut_verification: 'VALIDE',
    motif_refus: null,
    date_depot: ago(22 * DAY),
    date_verification: ago(18 * DAY),
  },
  {
    id_document_vehicule: 42,
    id_vehicule: 21,
    type_document: 'Assurance',
    numero_document: 'ASS-VEH-2026-001',
    fichier: '/demo/assurance-vehicule.pdf',
    date_emission: '2026-01-01',
    date_expiration: '2026-12-31',
    statut_verification: 'EXPIRE',
    motif_refus: 'Le justificatif d’assurance doit être renouvelé.',
    date_depot: ago(120 * DAY),
    date_verification: ago(118 * DAY),
  },
  {
    id_document_vehicule: 43,
    id_vehicule: 22,
    type_document: 'Visite technique',
    numero_document: 'VT-5678-TBB',
    fichier: '/demo/visite-technique.pdf',
    date_emission: '2026-02-01',
    date_expiration: '2027-02-01',
    statut_verification: 'EN_ATTENTE',
    motif_refus: null,
    date_depot: ago(3 * DAY),
    date_verification: null,
  },
]

export const mockIncomingRequests = [
  {
    id_demande: 'req-001',
    reference: 'DEM-2026-001',
    adresse_depart: 'Analakely, Antananarivo',
    adresse_destination: 'Aéroport d\'Ivato',
    distance_estimee_km: 14.2,
    duree_estimee_minutes: 32,
    prix_estime: 38000,
    devise: 'MGA',
    date_demande: ago(MINUTE),
    date_expiration: ago(-10 * MINUTE),
    statut: 'CHAUFFEUR_TROUVE',
  },
  {
    id_demande: 'req-002',
    reference: 'DEM-2026-002',
    adresse_depart: 'Ankorondrano, Antananarivo',
    adresse_destination: 'Isoraka, Antananarivo',
    distance_estimee_km: 5.1,
    duree_estimee_minutes: 16,
    prix_estime: 12500,
    devise: 'MGA',
    date_demande: ago(3 * MINUTE),
    date_expiration: ago(-8 * MINUTE),
    statut: 'CHAUFFEUR_TROUVE',
  },
  {
    id_demande: 'req-003',
    reference: 'DEM-2026-003',
    adresse_depart: 'Antsakaviro, Antananarivo',
    adresse_destination: null,
    distance_estimee_km: 3.4,
    duree_estimee_minutes: 12,
    prix_estime: 9000,
    devise: 'MGA',
    date_demande: ago(5 * MINUTE),
    date_expiration: ago(-6 * MINUTE),
    statut: 'CHAUFFEUR_TROUVE',
  },
]

// Prénom du passager communiqué après acceptation (informations visibles à valider)
export const mockPassengerNames = {
  'req-001': 'Hery',
  'req-002': 'Lalaina',
  'req-003': 'Miora',
}

export const mockPassengerProfiles = {
  'req-001': {
    nom: 'Randria',
    prenom: 'Hery',
    email: 'hery.randria@example.mg',
    telephone: '+261 34 00 10 01',
    photo_profil: null,
  },
  'req-002': {
    nom: 'Ravelonarivo',
    prenom: 'Lalaina',
    email: 'lalaina.ravelonarivo@example.mg',
    telephone: '+261 34 00 10 02',
    photo_profil: null,
  },
  'req-003': {
    nom: 'Rasoanaivo',
    prenom: 'Miora',
    email: 'miora.rasoanaivo@example.mg',
    telephone: '+261 34 00 10 03',
    photo_profil: null,
  },
}

// Course déjà acceptée, utilisée par le scénario ?demo=course-active
export const mockActiveRide = {
  id_course: 'ride-demo',
  reference: 'COURSE-2026-001',
  statut: 'ACCEPTEE',
  adresse_depart: 'Analakely, Antananarivo',
  adresse_destination: 'Aéroport d\'Ivato',
  latitude_depart: -18.9100,
  longitude_depart: 47.5270,
  latitude_destination: -18.7969,
  longitude_destination: 47.4783,
  distance_estimee_km: 14.2,
  duree_estimee_minutes: 32,
  distance_reelle_km: null,
  duree_reelle_minutes: null,
  prix_estime: 38000,
  prix_final: null,
  devise: 'MGA',
  commission_plateforme: null,
  montant_chauffeur: null,
  date_acceptation: ago(5 * MINUTE),
  date_arrivee_chauffeur: null,
  date_debut_course: null,
  date_fin_course: null,
  date_annulation: null,
  motif_annulation: null,
  annule_par: null,
  date_creation: ago(5 * MINUTE),
  prenom_passager: 'Hery',
  passager: mockPassengerProfiles['req-001'],
}

export const mockRideHistory = [
  { id_course: 'ride-1001', reference: 'COURSE-2026-1001', adresse_depart: 'Antananarivo Centre', adresse_destination: 'Ambohijatovo', date_creation: ago(25 * MINUTE), date_fin_course: ago(25 * MINUTE), statut: 'TERMINEE', prix_final: 24000, distance_reelle_km: 8.4, duree_reelle_minutes: 21, devise: 'MGA' },
  { id_course: 'ride-1000', reference: 'COURSE-2026-1000', adresse_depart: '67 Ha', adresse_destination: 'Ankorondrano', date_creation: ago(75 * MINUTE), date_fin_course: ago(75 * MINUTE), statut: 'TERMINEE', prix_final: 18500, distance_reelle_km: 6.2, duree_reelle_minutes: 18, devise: 'MGA' },
  { id_course: 'ride-0999', reference: 'COURSE-2026-0999', adresse_depart: 'Ambatobe', adresse_destination: 'Analakely', date_creation: ago(26 * HOUR), date_fin_course: null, statut: 'ANNULEE', prix_final: null, distance_reelle_km: 7.9, duree_reelle_minutes: 24, devise: 'MGA' },
  { id_course: 'ride-0998', reference: 'COURSE-2026-0998', adresse_depart: 'Aéroport d\'Ivato', adresse_destination: 'Analakely', date_creation: ago(28 * HOUR), date_fin_course: ago(28 * HOUR), statut: 'TERMINEE', prix_final: 31000, distance_reelle_km: 14.8, duree_reelle_minutes: 35, devise: 'MGA' },
  { id_course: 'ride-0997', reference: 'COURSE-2026-0997', adresse_depart: 'Isoraka', adresse_destination: 'Ankadifotsy', date_creation: ago(2 * DAY), date_fin_course: ago(2 * DAY), statut: 'TERMINEE', prix_final: 9500, distance_reelle_km: 3.1, duree_reelle_minutes: 11, devise: 'MGA' },
  { id_course: 'ride-0996', reference: 'COURSE-2026-0996', adresse_depart: 'Andraharo', adresse_destination: 'Antsakaviro', date_creation: ago(3 * DAY), date_fin_course: ago(3 * DAY), statut: 'TERMINEE', prix_final: 15000, distance_reelle_km: 5.6, duree_reelle_minutes: 17, devise: 'MGA' },
  { id_course: 'ride-0995', reference: 'COURSE-2026-0995', adresse_depart: 'Analamahitsy', adresse_destination: 'Ivandry', date_creation: ago(5 * DAY), date_fin_course: ago(5 * DAY), statut: 'TERMINEE', prix_final: 12000, distance_reelle_km: 4.4, duree_reelle_minutes: 14, devise: 'MGA' },
  { id_course: 'ride-0994', reference: 'COURSE-2026-0994', adresse_depart: 'Behoririka', adresse_destination: 'Ambohimanarina', date_creation: ago(6 * DAY), date_fin_course: null, statut: 'ANNULEE', prix_final: null, distance_reelle_km: 6.8, duree_reelle_minutes: 20, devise: 'MGA' },
  { id_course: 'ride-0993', reference: 'COURSE-2026-0993', adresse_depart: 'Ankorondrano', adresse_destination: 'Aéroport d\'Ivato', date_creation: ago(9 * DAY), date_fin_course: ago(9 * DAY), statut: 'TERMINEE', prix_final: 36000, distance_reelle_km: 13.5, duree_reelle_minutes: 31, devise: 'MGA' },
  { id_course: 'ride-0992', reference: 'COURSE-2026-0992', adresse_depart: 'Tsaralalana', adresse_destination: '67 Ha', date_creation: ago(13 * DAY), date_fin_course: ago(13 * DAY), statut: 'TERMINEE', prix_final: 8500, distance_reelle_km: 2.9, duree_reelle_minutes: 10, devise: 'MGA' },
  { id_course: 'ride-0991', reference: 'COURSE-2026-0991', adresse_depart: 'Ivandry', adresse_destination: 'Analakely', date_creation: ago(18 * DAY), date_fin_course: ago(18 * DAY), statut: 'TERMINEE', prix_final: 14500, distance_reelle_km: 5.2, duree_reelle_minutes: 16, devise: 'MGA' },
  { id_course: 'ride-0990', reference: 'COURSE-2026-0990', adresse_depart: 'Ambohijatovo', adresse_destination: 'Andraharo', date_creation: ago(24 * DAY), date_fin_course: ago(24 * DAY), statut: 'TERMINEE', prix_final: 17000, distance_reelle_km: 6.1, duree_reelle_minutes: 19, devise: 'MGA' },
  { id_course: 'ride-0989', reference: 'COURSE-2026-0989', adresse_depart: 'Ankadifotsy', adresse_destination: 'Isotry', date_creation: ago(29 * DAY), date_fin_course: ago(29 * DAY), statut: 'TERMINEE', prix_final: 10500, distance_reelle_km: 3.8, duree_reelle_minutes: 13, devise: 'MGA' },
  { id_course: 'ride-0988', reference: 'COURSE-2026-0988', adresse_depart: 'Analakely', adresse_destination: 'Ambatobe', date_creation: ago(35 * DAY), date_fin_course: ago(35 * DAY), statut: 'TERMINEE', prix_final: 20000, distance_reelle_km: 7.5, duree_reelle_minutes: 22, devise: 'MGA' },
]
