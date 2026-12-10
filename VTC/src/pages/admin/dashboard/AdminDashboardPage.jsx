import { useMemo, useState } from 'react'
import { navigateTo } from '../../../routes.jsx'
import AdminSortableHeader from '../components/AdminSortableHeader.jsx'
import AdminStateMessage from '../components/AdminStateMessage.jsx'
import AdminStatusBadge from '../components/AdminStatusBadge.jsx'
import { formatDate, formatNumber } from '../components/adminFormat.js'
import { getNextAdminSort, sortAdminRows, toAdminSortTimestamp } from '../components/adminSortUtils.js'
import { rideStatusLabels } from '../components/statusLabels.js'
import { simulatedDashboardSummary } from './dashboard.mock.js'
import './dashboard.css'

function getRideSortValue(ride, key) {
  if (key === 'reference') return ride.reference
  if (key === 'trajet') return `${ride.adresseDepart} ${ride.adresseDestination}`
  if (key === 'date') return toAdminSortTimestamp(ride.dateCreation)
  if (key === 'statut') return rideStatusLabels[ride.statut] ?? ride.statut
  return null
}

const donutGroups = [
  {
    key: 'pending',
    label: 'En attente',
    statuses: ['EN_ATTENTE'],
    color: '#cfe994',
    dotColor: '#c3e27f',
  },
  {
    key: 'accepted',
    label: 'Acceptées',
    statuses: ['ACCEPTEE'],
    color: '#89d1c3',
    dotColor: '#76c7b7',
  },
  {
    key: 'ongoing',
    label: 'En cours',
    statuses: ['CHAUFFEUR_EN_ROUTE', 'CHAUFFEUR_ARRIVE', 'EN_COURS'],
    color: '#f2a8aa',
    dotColor: '#ec9396',
  },
  {
    key: 'closed',
    label: 'Terminées / annulées',
    statuses: ['TERMINEE', 'ANNULEE'],
    color: '#c9d8dc',
    dotColor: '#b7c9ce',
    hatched: true,
  },
]

const statusBarColumns = [
  {
    key: 'EN_ATTENTE',
    label: 'En attente',
    statuses: ['EN_ATTENTE'],
    color: '#e6be86',
  },
  {
    key: 'ACCEPTEE',
    label: 'Acceptée',
    statuses: ['ACCEPTEE'],
    color: '#d792df',
  },
  {
    key: 'EN_APPROCHE',
    label: 'En approche',
    statuses: ['CHAUFFEUR_EN_ROUTE', 'CHAUFFEUR_ARRIVE'],
    color: '#9ca4e8',
  },
  {
    key: 'EN_COURS',
    label: 'En cours',
    statuses: ['EN_COURS'],
    color: '#77c4b8',
  },
  {
    key: 'TERMINEE',
    label: 'Terminée',
    statuses: ['TERMINEE'],
    color: '#b9df7a',
  },
  {
    key: 'ANNULEE',
    label: 'Annulée',
    statuses: ['ANNULEE'],
    color: '#e39494',
  },
]

const sparkProfiles = {
  lime: [38, 54, 44, 92, 68],
  mint: [44, 64, 48, 96, 72],
  rose: [34, 52, 88, 60, 42],
  lavender: [40, 62, 50, 94, 74],
}

function DashboardIcon({ name, size = 18 }) {
  const commonProps = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.85,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  if (name === 'search') {
    return (
      <svg {...commonProps}>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
    )
  }

  if (name === 'bell') {
    return (
      <svg {...commonProps}>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z" />
        <path d="M10.3 21a1.9 1.9 0 0 0 3.4 0" />
      </svg>
    )
  }

  if (name === 'calendar') {
    return (
      <svg {...commonProps}>
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </svg>
    )
  }

  if (name === 'filter') {
    return (
      <svg {...commonProps}>
        <path d="M4 6h16l-6 7v5l-4 2v-7L4 6Z" />
      </svg>
    )
  }

  if (name === 'sort') {
    return (
      <svg {...commonProps}>
        <path d="M7 4v16m0 0-3-3m3 3 3-3M17 20V4m0 0-3 3m3-3 3 3" />
      </svg>
    )
  }

  if (name === 'dots') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <circle cx="6" cy="12" r="1.7" />
        <circle cx="12" cy="12" r="1.7" />
        <circle cx="18" cy="12" r="1.7" />
      </svg>
    )
  }

  if (name === 'clients') {
    return (
      <svg {...commonProps}>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5" />
      </svg>
    )
  }

  if (name === 'drivers') {
    return (
      <svg {...commonProps}>
        <path d="m4 16 1.5-6a2 2 0 0 1 1.9-1.5h9.2a2 2 0 0 1 1.9 1.5L20 16v3H4v-3Z" />
        <path d="M5 13h14M7 16h.01M17 16h.01" />
      </svg>
    )
  }

  if (name === 'pending') {
    return (
      <svg {...commonProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    )
  }

  return (
    <svg {...commonProps}>
      <path d="M5 19V5m0 14h15M8 15l3-4 3 2 5-7" />
    </svg>
  )
}

function IndicatorCard({ label, value, linkLabel, href, icon, tone, detail }) {
  const bars = sparkProfiles[tone] ?? sparkProfiles.lime
  const peakIndex = bars.indexOf(Math.max(...bars))

  return (
    <article className={`dashboard-card dashboard-card--${tone}`}>
      <div className="dashboard-card__top">
        <span className="dashboard-card__icon">
          <DashboardIcon name={icon} size={17} />
        </span>
        {href && (
          <button
            type="button"
            className="dashboard-card__menu"
            aria-label={linkLabel}
            title={linkLabel}
            onClick={() => navigateTo(href)}
          >
            <DashboardIcon name="dots" size={16} />
          </button>
        )}
      </div>

      <div className="dashboard-card__body">
        <div className="dashboard-card__info">
          <p className="dashboard-card__label">{label}</p>
          <p className="dashboard-card__value">{formatNumber(value)}</p>
          {href ? (
            <button
              type="button"
              className="dashboard-card__link"
              onClick={() => navigateTo(href)}
            >
              <span>{detail}</span>
              <span aria-hidden="true">→</span>
            </button>
          ) : (
            <p className="dashboard-card__detail">{detail}</p>
          )}
        </div>

        <div className="dashboard-card__spark" aria-hidden="true">
          {bars.map((height, index) => (
            <span
              key={index}
              className={`dashboard-card__spark-bar${index === peakIndex ? ' is-peak' : ''}`}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    </article>
  )
}

function computeDonutPillPositions(statuses) {
  const nonZero = []
  let cumulative = 0

  statuses.forEach((item) => {
    const fraction = item.percentage / 100
    if (item.count > 0 && fraction > 0) {
      nonZero.push({
        ...item,
        midAngle: (cumulative + fraction / 2) * 360,
      })
    }
    cumulative += fraction
  })

  // Évite tout chevauchement de pastilles pour deux petites tranches adjacentes
  for (let i = 1; i < nonZero.length; i += 1) {
    if (nonZero[i].midAngle - nonZero[i - 1].midAngle < 28) {
      nonZero[i].midAngle = nonZero[i - 1].midAngle + 28
    }
  }

  return nonZero.map((item) => {
    const rad = ((item.midAngle - 90) * Math.PI) / 180
    const radiusPct = 34.5
    return {
      ...item,
      xPct: 50 + radiusPct * Math.cos(rad),
      yPct: 50 + radiusPct * Math.sin(rad),
    }
  })
}

function StatusDonut({ statuses, total, hoveredKey, onHover }) {
  const pills = useMemo(() => computeDonutPillPositions(statuses), [statuses])
  const hoveredSegment = statuses.find((item) => item.key === hoveredKey)
  const radius = 74
  const circumference = 2 * Math.PI * radius

  const segments = useMemo(() => {
    const result = []
    let cumulative = 0

    statuses.forEach((item, index) => {
      const startOffset = -(cumulative / 100) * circumference
      cumulative += item.percentage
      if (item.count > 0) {
        result.push({
          ...item,
          index,
          startOffset,
          segmentLength: (item.percentage / 100) * circumference,
        })
      }
    })

    return result
  }, [statuses, circumference])

  return (
    <div className="dashboard-donut">
      <svg viewBox="0 0 240 240" role="img" aria-label={`Répartition de ${total} courses`}>
        <defs>
          <pattern
            id="dashboard-donut-hatch"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(42)"
          >
            <rect width="8" height="8" fill="#e2ebee" />
            <line x1="0" y1="0" x2="0" y2="8" stroke="#9db6be" strokeWidth="2.8" />
          </pattern>
        </defs>

        <circle className="dashboard-donut__track" cx="120" cy="120" r={radius} />

        <g transform="rotate(-90 120 120)">
          {segments.map(({ key, color, hatched, index, startOffset, segmentLength }) => {
            const isDimmed = hoveredKey && hoveredKey !== key

            return (
              <circle
                key={key}
                className={`dashboard-donut__segment${isDimmed ? ' is-dimmed' : ''}`}
                cx="120"
                cy="120"
                r={radius}
                stroke={hatched ? 'url(#dashboard-donut-hatch)' : color}
                strokeDasharray={`${segmentLength} ${circumference}`}
                strokeDashoffset={startOffset}
                strokeLinecap="round"
                style={{ animationDelay: `${index * 70}ms` }}
                onMouseEnter={() => onHover(key)}
                onMouseLeave={() => onHover(null)}
              />
            )
          })}
        </g>
      </svg>

      {pills.map(({ key, percentage, xPct, yPct }) => (
        <span
          key={key}
          className={`dashboard-donut__pill${hoveredKey === key ? ' is-active' : ''}`}
          style={{ left: `${xPct}%`, top: `${yPct}%` }}
        >
          {Math.round(percentage)}%
        </span>
      ))}

      <div className="dashboard-donut__total">
        <span>{hoveredSegment ? hoveredSegment.label : 'Total'}</span>
        <strong>{formatNumber(hoveredSegment ? hoveredSegment.count : total)}</strong>
      </div>
    </div>
  )
}

function buildYAxisTicks(maxCount) {
  const safeMax = Math.max(maxCount, 4)
  const step = Math.max(1, Math.ceil(safeMax / 4))
  const niceMax = step * 4
  return {
    niceMax,
    ticks: [niceMax, step * 3, step * 2, step, 0],
  }
}

export default function AdminDashboardPage({
  summary = simulatedDashboardSummary,
  loading = false,
  error = false,
  isSimulated = true,
  isFloatingPanel = false,
}) {
  const PageContainer = isFloatingPanel ? 'div' : 'main'
  const periodMap = summary?.byPeriod
  const periodKeys = periodMap ? Object.keys(periodMap) : []

  const [selectedPeriod, setSelectedPeriod] = useState(periodKeys[0] ?? 'all')
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [hoveredDonutKey, setHoveredDonutKey] = useState(null)
  const [selectedBarKey, setSelectedBarKey] = useState(null)

  const activeSummary = useMemo(() => {
    if (!summary) return null
    if (periodMap && periodMap[selectedPeriod]) {
      return {
        ...summary,
        ...periodMap[selectedPeriod],
      }
    }
    return summary
  }, [summary, periodMap, selectedPeriod])

  const filteredRides = useMemo(() => {
    const rides = activeSummary?.recentRides ?? []
    const query = searchQuery.trim().toLowerCase()

    return rides.filter((ride) => {
      if (statusFilter !== 'ALL' && ride.statut !== statusFilter) {
        return false
      }

      if (!query) return true

      const statusText = (rideStatusLabels[ride.statut] ?? ride.statut).toLowerCase()
      return [
        ride.reference,
        ride.adresseDepart,
        ride.adresseDestination,
        statusText,
      ]
        .filter(Boolean)
        .some((field) => field.toLowerCase().includes(query))
    })
  }, [activeSummary, searchQuery, statusFilter])

  const [sort, setSort] = useState({ key: null, direction: 'ascending' })

  const sortedRides = useMemo(
    () => sortAdminRows(filteredRides, sort, getRideSortValue),
    [filteredRides, sort],
  )

  function onSort(key) {
    setSort((current) => getNextAdminSort(current, key))
  }

  const statusEntries = useMemo(
    () =>
      donutGroups.map((group) => ({
        ...group,
        count: activeSummary
          ? group.statuses.reduce(
              (total, status) => total + (activeSummary.ridesByStatus?.[status] ?? 0),
              0,
            )
          : 0,
      })),
    [activeSummary],
  )

  const totalRides = statusEntries.reduce((total, { count }) => total + count, 0)
  const statusesWithPercentages = statusEntries.map((entry) => ({
    ...entry,
    percentage: totalRides === 0 ? 0 : (entry.count / totalRides) * 100,
  }))

  const barEntries = useMemo(
    () =>
      statusBarColumns.map((column) => ({
        ...column,
        count: activeSummary
          ? column.statuses.reduce(
              (total, status) => total + (activeSummary.ridesByStatus?.[status] ?? 0),
              0,
            )
          : 0,
      })),
    [activeSummary],
  )

  const maxBarCount = Math.max(...barEntries.map((item) => item.count), 0)
  const { niceMax, ticks: yAxisTicks } = buildYAxisTicks(maxBarCount)

  const defaultBarKey = useMemo(() => {
    if (barEntries.length === 0) return null
    return barEntries.reduce((best, item) => (item.count > best.count ? item : best), barEntries[0]).key
  }, [barEntries])

  const activeBarKey = selectedBarKey ?? defaultBarKey

  const sortSelectValue = sort.key ? `${sort.key}:${sort.direction}` : 'default'

  function handleSortSelect(value) {
    if (value === 'default') {
      setSort({ key: null, direction: 'ascending' })
      return
    }
    const [key, direction] = value.split(':')
    setSort({ key, direction })
  }

  return (
    <PageContainer className="admin-management admin-management--dashboard">
      <div className="dashboard-canvas">
        <header className="dashboard-topbar">
          <label className="dashboard-search-pill">
            <span className="dashboard-search-pill__icon" aria-hidden="true">
              <DashboardIcon name="search" size={16} />
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Rechercher une course, un trajet…"
              aria-label="Rechercher dans les courses récentes"
            />
          </label>

          <div className="dashboard-topbar__actions">
            <button
              type="button"
              className="dashboard-utility-pill"
              onClick={() => navigateTo('/admin/notifications')}
              aria-label="Ouvrir les notifications administrateur"
            >
              <span className="dashboard-utility-pill__bell">
                <DashboardIcon name="bell" size={16} />
                <span className="dashboard-utility-pill__dot" aria-hidden="true" />
              </span>
              <span className="dashboard-utility-pill__lang">FR</span>
            </button>

            <button
              type="button"
              className="dashboard-profile-chip"
              onClick={() => navigateTo('/admin/profile')}
            >
              <span className="dashboard-profile-chip__avatar" aria-hidden="true">
                AD
              </span>
              <span className="dashboard-profile-chip__meta">
                <strong>Administrateur</strong>
                <small>{isSimulated ? 'admin.demo@example.test' : 'Espace de gestion'}</small>
              </span>
            </button>
          </div>
        </header>

        <div className="dashboard-hero">
          <div className="dashboard-hero__titles">
            <h1>Tableau de bord</h1>
            <p>Vue d’ensemble de l’activité de la plateforme.</p>
          </div>

          <div className="dashboard-hero__actions">
            {isSimulated && <span className="dashboard-sim-pill">Données simulées</span>}
            <button
              type="button"
              className="dashboard-cta-pill"
              onClick={() => navigateTo('/admin/accounts-permissions')}
            >
              Comptes & accès
            </button>
          </div>
        </div>

        {loading ? (
          <section className="dashboard-surface-card">
            <AdminStateMessage variant="loading">Chargement du tableau de bord…</AdminStateMessage>
          </section>
        ) : error ? (
          <section className="dashboard-surface-card">
            <AdminStateMessage variant="error">
              Une erreur est survenue. Veuillez réessayer.
            </AdminStateMessage>
          </section>
        ) : !activeSummary ? (
          <section className="dashboard-surface-card">
            <AdminStateMessage>Aucune donnée à afficher.</AdminStateMessage>
          </section>
        ) : (
          <>
            <section className="dashboard-stats-panel" aria-label="Indicateurs globaux">
              <div className="dashboard-stats-panel__header">
                <h2>Indicateurs de la plateforme</h2>

                {periodKeys.length > 0 ? (
                  <label className="dashboard-period-select">
                    <DashboardIcon name="calendar" size={15} />
                    <select
                      aria-label="Filtrer les indicateurs par période"
                      value={selectedPeriod}
                      onChange={(event) => setSelectedPeriod(event.target.value)}
                    >
                      {periodKeys.map((key) => (
                        <option key={key} value={key}>
                          {periodMap[key].label}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : (
                  <span className="dashboard-period-badge">
                    <DashboardIcon name="calendar" size={15} />
                    <span>Données disponibles</span>
                  </span>
                )}
              </div>

              <div className="dashboard-indicators">
                <IndicatorCard
                  label="Clients"
                  value={activeSummary.clientsCount}
                  linkLabel="Voir les clients"
                  href="/admin/clients"
                  icon="clients"
                  tone="lime"
                  detail="Comptes enregistrés"
                />
                <IndicatorCard
                  label="Chauffeurs"
                  value={activeSummary.driversCount}
                  linkLabel="Voir les chauffeurs"
                  href="/admin/drivers"
                  icon="drivers"
                  tone="mint"
                  detail="Profils chauffeurs"
                />
                <IndicatorCard
                  label="Dossiers en attente"
                  value={activeSummary.pendingDriverFilesCount}
                  linkLabel="Voir les dossiers"
                  href="/admin/drivers"
                  icon="pending"
                  tone="rose"
                  detail="À examiner"
                />
                <IndicatorCard
                  label="Courses au total"
                  value={totalRides}
                  linkLabel="Voir les transactions"
                  href="/admin/transactions"
                  icon="rides"
                  tone="lavender"
                  detail="Toutes les courses"
                />
              </div>
            </section>

            <div className="dashboard-charts">
              <section className="dashboard-chart-card" aria-label="Répartition des courses">
                <header className="dashboard-chart-card__header">
                  <h2>Répartition des courses</h2>
                  <button
                    type="button"
                    className="dashboard-icon-circle"
                    aria-label="Voir les rapports détaillés"
                    title="Voir les rapports"
                    onClick={() => navigateTo('/admin/reports')}
                  >
                    <DashboardIcon name="dots" size={16} />
                  </button>
                </header>

                <div className="dashboard-donut-layout">
                  <StatusDonut
                    statuses={statusesWithPercentages}
                    total={totalRides}
                    hoveredKey={hoveredDonutKey}
                    onHover={setHoveredDonutKey}
                  />

                  <ul className="dashboard-legend">
                    {statusesWithPercentages.map(({ key, label, count, dotColor }) => (
                      <li key={key}>
                        <button
                          type="button"
                          className={`dashboard-legend__item${hoveredDonutKey === key ? ' is-active' : ''}`}
                          onMouseEnter={() => setHoveredDonutKey(key)}
                          onMouseLeave={() => setHoveredDonutKey(null)}
                          onFocus={() => setHoveredDonutKey(key)}
                          onBlur={() => setHoveredDonutKey(null)}
                        >
                          <span className="dashboard-legend__dot" style={{ backgroundColor: dotColor }} />
                          <span>{label}</span>
                          <span className="dashboard-legend__count">({formatNumber(count)})</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <section className="dashboard-chart-card" aria-label="Courses par statut">
                <header className="dashboard-chart-card__header">
                  <h2>Courses par statut</h2>
                  <span className="dashboard-chart-card__meta">
                    {formatNumber(totalRides)} courses
                  </span>
                </header>

                <div className="dashboard-overview-chart">
                  <div className="dashboard-yaxis" aria-hidden="true">
                    {yAxisTicks.map((tick) => (
                      <span key={tick}>{formatNumber(tick)}</span>
                    ))}
                  </div>

                  <div className="dashboard-pill-bars" role="list" aria-label="Nombre de courses par statut">
                    {barEntries.map(({ key, label, count, color }) => {
                      const heightPct = niceMax === 0 ? 0 : (count / niceMax) * 100
                      const visualHeightPct = count > 0 ? Math.max(heightPct, 12) : 0
                      const isActive = activeBarKey === key
                      const pct = totalRides > 0 ? Math.round((count / totalRides) * 100) : 0

                      return (
                        <div className="dashboard-pill-bars__col" key={key} role="listitem">
                          <button
                            type="button"
                            className={`dashboard-pill-bars__track${isActive ? ' is-active' : ''}`}
                            aria-label={`${label} : ${formatNumber(count)} courses (${pct} %)`}
                            onMouseEnter={() => setSelectedBarKey(key)}
                            onFocus={() => setSelectedBarKey(key)}
                            onClick={() => setSelectedBarKey(key)}
                          >
                            {isActive && (
                              <span
                                className="dashboard-pill-bars__tooltip"
                                style={{ bottom: `calc(${visualHeightPct}% + 14px)` }}
                              >
                                <small>{label}</small>
                                <strong>
                                  {formatNumber(count)} {count > 1 ? 'courses' : 'course'}
                                </strong>
                              </span>
                            )}

                            {count > 0 && (
                              <span
                                className="dashboard-pill-bars__fill"
                                style={{
                                  height: `${visualHeightPct}%`,
                                  backgroundColor: color,
                                }}
                              >
                                <span
                                  className="dashboard-pill-bars__cap"
                                  style={{ backgroundColor: color }}
                                  aria-hidden="true"
                                />
                              </span>
                            )}
                          </button>
                          <span className="dashboard-pill-bars__label">{label}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </section>
            </div>

            <section className="dashboard-recent" aria-label="Dernières courses">
              <header className="dashboard-recent__header">
                <h2>Dernières courses</h2>

                <div className="dashboard-recent__controls">
                  <label className="dashboard-mini-search">
                    <DashboardIcon name="search" size={14} />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(event) => setSearchQuery(event.target.value)}
                      placeholder="Rechercher…"
                      aria-label="Filtrer les dernières courses"
                    />
                  </label>

                  <label className="dashboard-pill-select">
                    <DashboardIcon name="filter" size={14} />
                    <select
                      aria-label="Filtrer par statut"
                      value={statusFilter}
                      onChange={(event) => setStatusFilter(event.target.value)}
                    >
                      <option value="ALL">Filtrer : Tous</option>
                      {Object.entries(rideStatusLabels).map(([statusKey, statusLabel]) => (
                        <option key={statusKey} value={statusKey}>
                          {statusLabel}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="dashboard-pill-select">
                    <DashboardIcon name="sort" size={14} />
                    <select
                      aria-label="Trier les dernières courses"
                      value={sortSelectValue}
                      onChange={(event) => handleSortSelect(event.target.value)}
                    >
                      <option value="default">Trier par</option>
                      <option value="date:descending">Plus récentes</option>
                      <option value="date:ascending">Plus anciennes</option>
                      <option value="reference:ascending">Référence A–Z</option>
                      <option value="statut:ascending">Statut</option>
                    </select>
                  </label>
                </div>
              </header>

              {sortedRides.length === 0 ? (
                <div className="dashboard-recent__empty">
                  <AdminStateMessage>
                    {activeSummary.recentRides.length === 0
                      ? 'Aucune course récente.'
                      : 'Aucune course ne correspond aux filtres sélectionnés.'}
                  </AdminStateMessage>
                  {(searchQuery || statusFilter !== 'ALL') && (
                    <button
                      type="button"
                      className="dashboard-reset-btn"
                      onClick={() => {
                        setSearchQuery('')
                        setStatusFilter('ALL')
                      }}
                    >
                      Réinitialiser les filtres
                    </button>
                  )}
                </div>
              ) : (
                <div
                  className="admin-table-scroll"
                  role="region"
                  aria-label="Tableau des dernières courses"
                  tabIndex={0}
                >
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <AdminSortableHeader
                          label="Référence"
                          sortKey="reference"
                          sort={sort}
                          onSort={onSort}
                        />
                        <AdminSortableHeader
                          label="Trajet"
                          sortKey="trajet"
                          sort={sort}
                          onSort={onSort}
                        />
                        <AdminSortableHeader
                          label="Date"
                          sortKey="date"
                          sort={sort}
                          onSort={onSort}
                        />
                        <AdminSortableHeader
                          label="Statut"
                          sortKey="statut"
                          sort={sort}
                          onSort={onSort}
                        />
                      </tr>
                    </thead>
                    <tbody>
                      {sortedRides.map((ride) => (
                        <tr key={ride.id}>
                          <td>
                            <span className="admin-table__main">{ride.reference}</span>
                          </td>
                          <td>
                            {ride.adresseDepart} → {ride.adresseDestination}
                          </td>
                          <td>{formatDate(ride.dateCreation)}</td>
                          <td>
                            <AdminStatusBadge status={ride.statut} labels={rideStatusLabels} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </PageContainer>
  )
}
