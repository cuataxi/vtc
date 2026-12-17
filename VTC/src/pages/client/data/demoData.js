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

export const placeCoordinates = {
  Analakely: [-18.9083, 47.5213],
  "Antananarivo Centre": [-18.9083, 47.5213],
  Ambohijatovo: [-18.9149, 47.5274],
  Ankorondrano: [-18.8798, 47.5258],
  Ivandry: [-18.8783, 47.5445],
  Ambodivona: [-18.8963, 47.5261],
  Soarano: [-18.9064, 47.5211],
  Ambatonakanga: [-18.9104, 47.5248],
  Isoraka: [-18.9165, 47.5218],
  Mahamasina: [-18.9235, 47.5225],
  Anosy: [-18.9187, 47.5153],
  Behoririka: [-18.9001, 47.5265],
  "Tsaralalàna": [-18.9084, 47.5157],
  Andraharo: [-18.8848, 47.5116],
  Tanjombato: [-18.9656, 47.5296],
  "Ivato Aéroport": [-18.7969, 47.4788],
};

export const initialSavedAddresses = [
  { id: "addr-home", type: "home", label: "Domicile", address: "Ivandry, Antananarivo" },
  { id: "addr-work", type: "work", label: "Travail", address: "Ankorondrano, Antananarivo" },
  { id: "addr-1", type: "other", label: "Chez mes parents", address: "Ambohijatovo, Antananarivo" },
];

export const initialNotifications = [
  {
    id: "notif-1",
    title: "Chauffeur en route",
    message: "Votre chauffeur est en route vers Ambodivona.",
    date: "Aujourd’hui à 16:22",
    read: false,
    target: "Historique",
  },
  {
    id: "notif-2",
    title: "Course terminée",
    message: "Votre trajet Antananarivo Centre → Ambohijatovo est terminé.",
    date: "8 déc. 2026 à 14:48",
    read: true,
    target: "Historique",
  },
  {
    id: "notif-3",
    title: "Profil mis à jour",
    message: "Vérifiez vos informations de contact dans votre espace compte.",
    date: "2 déc. 2026 à 10:15",
    read: true,
    target: "Profil",
  },
];

export const driverOffers = [
  {
    id: "offer-1",
    driverName: "Hery Rakoto",
    rating: "4.9",
    tripsCount: 142,
    category: "voiture",
    vehicle: "Toyota Yaris • Grise",
    plate: "4521 TAB",
    eta: "4 min",
    price: "14 000 Ar",
  },
  {
    id: "offer-2",
    driverName: "Mamy Rabe",
    rating: "4.7",
    tripsCount: 89,
    category: "voiture",
    vehicle: "Renault Clio • Blanche",
    plate: "8104 TAA",
    eta: "6 min",
    price: "12 500 Ar",
  },
  {
    id: "offer-3",
    driverName: "Tiana Randria",
    rating: "4.8",
    tripsCount: 215,
    category: "moto",
    vehicle: "Yamaha NMAX • Jaune/Noir",
    plate: "2093 TBB",
    eta: "3 min",
    price: "7 500 Ar",
  },
  {
    id: "offer-4",
    driverName: "Lova Rasoa",
    rating: "4.6",
    tripsCount: 64,
    category: "moto",
    vehicle: "Honda PCX • Noire",
    plate: "5510 TBA",
    eta: "5 min",
    price: "6 500 Ar",
  },
];
