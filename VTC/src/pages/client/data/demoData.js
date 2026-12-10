import voitureImage from "../../../assets/img/Voiture jaune en mouvement.png";
import motoImage from "../../../assets/img/Moto moderne jaune et noire en profil.png";

export const vehicleCategories = [
  { id: "voiture", name: "Voiture", description: "Un trajet confortable en voiture", image: voitureImage },
  { id: "moto", name: "Moto", description: "Un trajet rapide à moto", image: motoImage },
];

export const recentTrips = [
  { id: "course-1", from: "Antananarivo Centre", to: "Ambohijatovo", date: "8 déc. 2026 à 14:30", status: "Terminée" },
];

export const tripHistory = [
  { id: "course-1", from: "Antananarivo Centre", to: "Ambohijatovo", date: "8 déc. 2026 à 14:30", status: "Terminée", amount: "Non disponible" },
  { id: "course-2", from: "Ankorondrano", to: "Ivandry", date: "2 déc. 2026 à 09:10", status: "Terminée", amount: "Non disponible" },
  { id: "course-3", from: "Ambatonakanga", to: "Analakely", date: "24 nov. 2026 à 18:45", status: "Annulée", amount: "Non disponible" },
];

export const activeTrips = [
  { id: "course-4", from: "Ambodivona", to: "Soarano", date: "Aujourd’hui à 16:20", status: "Chauffeur en route", category: "Voiture" },
];

export const placeSuggestions = [
  "Analakely",
  "Antananarivo Centre",
  "Ambohijatovo",
  "Ankorondrano",
  "Ivandry",
  "Ambodivona",
  "Soarano",
  "Ambatonakanga",
  "Isoraka",
  "Mahamasina",
  "Anosy",
  "Behoririka",
  "Tsaralalàna",
  "Andraharo",
  "Tanjombato",
  "Ivato Aéroport",
];
