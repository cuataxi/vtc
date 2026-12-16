import { useState } from 'react'
import appPackage from '../../../../package.json'
import Modal from '../components/Modal.jsx'
import { icons } from '../icons.js'
import {
  DEFAULT_THEME_COLOR,
  LANGUAGES,
  THEME_COLORS,
} from '../../../preferences/preferences.js'
import { usePreferences } from '../../../preferences/usePreferences.js'
import './SettingsPage.css'

const DISTANCE_UNIT_STORAGE_KEY = 'vtc.driver-distance-unit'
const DISTANCE_UNITS = [
  { value: 'km', label: 'Kilomètres (km)' },
  { value: 'm', label: 'Mètres (m)' },
]

function readDistanceUnit() {
  try {
    const savedUnit = window.localStorage.getItem(DISTANCE_UNIT_STORAGE_KEY)
    return DISTANCE_UNITS.some(({ value }) => value === savedUnit) ? savedUnit : 'km'
  } catch (error) {
    console.error('Impossible de lire l’unité de distance enregistrée', error)
    return 'km'
  }
}

export default function SettingsPage() {
  const {
    color,
    colorMode,
    customColor,
    language,
    mode,
    setColor,
    setCustomColor,
    setLanguage,
    setMode,
    text,
  } = usePreferences()
  const [distanceUnit, setDistanceUnit] = useState(readDistanceUnit)
  const [distanceFeedback, setDistanceFeedback] = useState('')
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [deleteFeedback, setDeleteFeedback] = useState('')

  function handleDistanceChange(event) {
    const nextUnit = event.currentTarget.value
    setDistanceUnit(nextUnit)
    setDistanceFeedback('')

    try {
      window.localStorage.setItem(DISTANCE_UNIT_STORAGE_KEY, nextUnit)
      setDistanceFeedback('Votre préférence a été enregistrée sur cet appareil.')
    } catch (error) {
      console.error('Impossible d’enregistrer l’unité de distance', error)
      setDistanceFeedback('Ce choix reste actif pour cette session, mais n’a pas pu être enregistré.')
    }
  }

  function handleDeleteRequest() {
    setDeleteDialogOpen(false)
    setDeleteFeedback(
      'Aucune suppression n’a été effectuée. Le service de suppression n’est pas connecté à cette démonstration.',
    )
  }

  return (
    <div className="page-stack settings-page">
      <section className="panel settings-panel" aria-labelledby="settings-appearance-title">
        <div className="settings-panel-heading">
          <span className="settings-panel-icon"><icons.sliders size={22} /></span>
          <div>
            <h2 className="panel-title" id="settings-appearance-title">{text.appearance}</h2>
            <p>Choisissez les couleurs et le mode d’affichage de votre espace.</p>
          </div>
        </div>

        <h3 className="driver-preferences__label">{text.themeColor}</h3>
        <div className="driver-theme-colors settings-theme-colors">
          {THEME_COLORS.map((themeColor) => {
            const isSelected = colorMode === 'preset' && color === themeColor.value
            const isDefault = themeColor.value === DEFAULT_THEME_COLOR
            return (
              <button
                key={themeColor.value}
                type="button"
                className={`driver-theme-colors__option${isSelected ? ' is-selected' : ''}`}
                style={{ '--swatch-color': themeColor.value }}
                aria-label={[
                  themeColor.label,
                  isDefault ? text.defaultColor : null,
                  isSelected ? text.selected : null,
                ].filter(Boolean).join(', ')}
                aria-pressed={isSelected}
                title={themeColor.label}
                onClick={() => setColor(themeColor.value)}
              >
                {isSelected && <icons.check size={18} />}
                {isDefault && (
                  <span className="driver-theme-colors__default">{text.defaultColor}</span>
                )}
              </button>
            )
          })}
          <div
            className={`driver-theme-custom${colorMode === 'custom' ? ' is-selected' : ''}`}
            style={{ '--custom-color': customColor ?? 'transparent' }}
          >
            <span className="driver-theme-custom__content" aria-hidden="true">
              <span className="driver-theme-custom__preview">
                <icons.droplet size={15} />
              </span>
              <span className="driver-theme-custom__label">{text.customizeColor}</span>
            </span>
            {colorMode === 'custom' && (
              <span className="driver-theme-custom__selected" aria-hidden="true">
                <icons.check size={11} />
              </span>
            )}
            <input
              type="color"
              className="driver-theme-custom__input"
              aria-label={text.customizeColor}
              title={text.customizeColor}
              value={customColor ?? color}
              onChange={(event) => setCustomColor(event.currentTarget.value)}
            />
          </div>
        </div>

        <h3 className="driver-preferences__label driver-preferences__mode-label">{text.displayMode}</h3>
        <div className="driver-theme-modes" role="group" aria-label={text.displayMode}>
          <button
            type="button"
            className={`driver-theme-modes__option${mode === 'light' ? ' is-selected' : ''}`}
            aria-pressed={mode === 'light'}
            onClick={() => setMode('light')}
          >
            <icons.sun size={17} />
            {text.light}
          </button>
          <button
            type="button"
            className={`driver-theme-modes__option${mode === 'dark' ? ' is-selected' : ''}`}
            aria-pressed={mode === 'dark'}
            onClick={() => setMode('dark')}
          >
            <icons.moon size={17} />
            {text.dark}
          </button>
        </div>
      </section>

      <section className="panel settings-panel" aria-labelledby="settings-preferences-title">
        <div className="settings-panel-heading">
          <span className="settings-panel-icon"><icons.globe size={22} /></span>
          <div>
            <h2 className="panel-title" id="settings-preferences-title">Préférences d’affichage</h2>
            <p>Définissez la langue et l’unité utilisées dans votre espace.</p>
          </div>
        </div>

        <div className="settings-preference-fields">
          <label className="settings-field">
            <span>{text.language}</span>
            <select value={language} onChange={(event) => setLanguage(event.currentTarget.value)}>
              {LANGUAGES.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </label>
          <label className="settings-field">
            <span>Unité de distance</span>
            <select value={distanceUnit} onChange={handleDistanceChange}>
              {DISTANCE_UNITS.map((unit) => (
                <option key={unit.value} value={unit.value}>{unit.label}</option>
              ))}
            </select>
          </label>
        </div>
        {distanceFeedback && <p className="settings-feedback" role="status">{distanceFeedback}</p>}
      </section>

      <section className="panel settings-panel" aria-labelledby="settings-app-info-title">
        <div className="settings-panel-heading">
          <span className="settings-panel-icon"><icons.info size={22} /></span>
          <div>
            <h2 className="panel-title" id="settings-app-info-title">Informations sur l’application</h2>
            <p>Consultez la version de votre espace chauffeur.</p>
          </div>
        </div>
        <div className="settings-app-version">
          <span>
            <strong>Version actuelle</strong>
            <small>Espace Chauffeur VTC</small>
          </span>
          <span className="settings-version-badge">v{appPackage.version}</span>
        </div>
      </section>

      <section className="panel settings-panel settings-danger-panel" aria-labelledby="settings-account-title">
        <div className="settings-panel-heading">
          <span className="settings-panel-icon is-danger"><icons.trash size={21} /></span>
          <div>
            <h2 className="panel-title" id="settings-account-title">Gestion du compte</h2>
            <p>La suppression d’un compte est une action irréversible.</p>
          </div>
        </div>
        <div className="settings-delete-row">
          <div>
            <h3>Supprimer mon compte</h3>
            <p>La suppression définitive retire votre compte et les données qui lui sont associées.</p>
          </div>
          <button
            type="button"
            className="button button-danger"
            onClick={() => {
              setDeleteFeedback('')
              setDeleteDialogOpen(true)
            }}
          >
            <icons.trash size={17} />
            Supprimer mon compte
          </button>
        </div>
        {deleteFeedback && <p className="settings-feedback settings-delete-feedback" role="status">{deleteFeedback}</p>}
      </section>

      <Modal
        open={deleteDialogOpen}
        title="Confirmer la demande de suppression"
        onClose={() => setDeleteDialogOpen(false)}
      >
        <div className="settings-confirm-content">
          <p>
            Le service de suppression n’est pas connecté à cette démonstration :
            aucun compte ni aucune donnée ne seront supprimés.
          </p>
          <p>Vous pouvez contacter l’assistance pour demander la suppression de votre compte.</p>
          <div className="settings-confirm-actions">
            <button type="button" className="button button-secondary" onClick={() => setDeleteDialogOpen(false)}>
              Annuler
            </button>
            <button type="button" className="button button-danger" onClick={handleDeleteRequest}>
              Continuer
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
