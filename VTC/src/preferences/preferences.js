export const STORAGE_KEY = 'vtc.preferences'
export const PREFERENCES_VERSION = 3
export const DEFAULT_THEME_COLOR = '#F5A900'

export const THEME_COLORS = [
  { value: DEFAULT_THEME_COLOR, label: 'Jaune orangé' },
  { value: '#2563EB', label: 'Bleu' },
  { value: '#7C3AED', label: 'Violet' },
  { value: '#DB2777', label: 'Rose' },
  { value: '#DC2626', label: 'Rouge' },
  { value: '#EA580C', label: 'Orange' },
  { value: '#D97706', label: 'Ambre' },
  { value: '#16A34A', label: 'Vert' },
  { value: '#0D9488', label: 'Turquoise' },
  { value: '#4F46E5', label: 'Indigo' },
]

export const LANGUAGES = [
  { value: 'fr', label: 'Français', flag: '🇫🇷' },
  { value: 'mg', label: 'Malagasy', flag: '🇲🇬' },
  { value: 'en', label: 'English', flag: '🇬🇧' },
]

export const PREFERENCE_TEXT = {
  fr: {
    appearance: 'Personnaliser le thème',
    themeColor: 'Couleur du thème',
    defaultColor: 'Par défaut',
    customizeColor: 'Personnaliser',
    displayMode: "Mode d’affichage",
    light: 'Clair',
    dark: 'Sombre',
    language: 'Langue',
    selected: 'Sélectionné',
  },
  mg: {
    appearance: 'Amboary ny lohahevitra',
    themeColor: 'Loko lohahevitra',
    defaultColor: 'Lohany',
    customizeColor: 'Amboary',
    displayMode: 'Fomba fampisehoana',
    light: 'Mazava',
    dark: 'Maizina',
    language: 'Fiteny',
    selected: 'Voafidy',
  },
  en: {
    appearance: 'Customize theme',
    themeColor: 'Theme color',
    defaultColor: 'Default',
    customizeColor: 'Customize',
    displayMode: 'Display mode',
    light: 'Light',
    dark: 'Dark',
    language: 'Language',
    selected: 'Selected',
  },
}
