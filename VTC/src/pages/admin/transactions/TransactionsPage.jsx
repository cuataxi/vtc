import { useState } from 'react'
import { navigateTo } from '../../../routes.jsx'
import formatAdminDate from '../utils/formatAdminDate.js'
import AdminFilterBuilder from '../components/AdminFilterBuilder.jsx'
import { applyAdminFilters } from '../components/adminFilterUtils.js'
import '../components/adminListControls.css'
import { simulatedTransactions } from './transactions.mock.js'
import './transactions.css'

const transactionStatusLabels = {
  EN_ATTENTE: 'En attente',
  CONFIRMEE: 'Confirmée',
  ECHOUEE: 'Échouée',
}

const paymentStatusLabels = {
  EN_ATTENTE: 'En attente',
  CONFIRME: 'Confirmé',
  ECHOUE: 'Échoué',
  REMBOURSE: 'Remboursé',
  PARTIELLEMENT_REMBOURSE: 'Partiellement remboursé',
}

const paymentModeLabels = {
  ESPECES: 'Espèces',
  MOBILE_MONEY: 'Mobile Money',
  CARTE: 'Carte',
  AUTRE: 'Autre',
}

const transactionTypeLabels = {
  PAIEMENT: 'Paiement',
  REMBOURSEMENT: 'Remboursement',
  AJUSTEMENT: 'Ajustement',
}

const pageSizes = [2, 5, 10, 25]

function formatAmount(amount, currency) {
  if (
    amount === null ||
    amount === undefined ||
    amount === '' ||
    !Number.isFinite(Number(amount)) ||
    typeof currency !== 'string'
  ) {
    return 'Montant non disponible'
  }

  try {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: currency.toUpperCase(),
      maximumFractionDigits: 0,
    }).format(Number(amount))
  } catch (error) {
    if (error instanceof RangeError) return 'Montant non disponible'
    throw error
  }
}

function getLabel(value, labels) {
  if (!value) return 'Non disponible'
  return labels[value] ?? value
}

function StatusBadge({ status, labels }) {
  const statusClass = String(status ?? 'unknown')
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '')

  return (
    <span className={`transaction-status transaction-status--${statusClass}`}>
      {getLabel(status, labels)}
    </span>
  )
}

function PageMessage({ children, variant = 'empty' }) {
  const role = variant === 'error' ? 'alert' : 'status'
  return <p className={`transaction-message transaction-message--${variant}`} role={role}>{children}</p>
}

function getSortValue(transaction, key) {
  if (key === 'dateTransaction') {
    const value = new Date(transaction.dateTransaction).getTime()
    return Number.isFinite(value) ? value : null
  }

  if (key === 'amount') {
    if (transaction.amount === null || transaction.amount === undefined || transaction.amount === '') {
      return null
    }
    const value = Number(transaction.amount)
    return Number.isFinite(value) ? value : null
  }

  const value = key === 'paymentMode'
    ? paymentModeLabels[transaction.paymentMode] ?? transaction.paymentMode
    : key === 'typeTransaction'
      ? transactionTypeLabels[transaction.typeTransaction] ?? transaction.typeTransaction
      : key === 'status'
        ? transactionStatusLabels[transaction.status] ?? transaction.status
        : transaction[key]

  return typeof value === 'string' ? value : null
}

function sortTransactions(transactions, sort) {
  return [...transactions].sort((left, right) => {
    const leftValue = getSortValue(left, sort.key)
    const rightValue = getSortValue(right, sort.key)

    if (leftValue === null) return rightValue === null ? 0 : 1
    if (rightValue === null) return -1

    const comparison = typeof leftValue === 'number'
      ? leftValue - rightValue
      : leftValue.localeCompare(rightValue, 'fr', { sensitivity: 'base' })

    return sort.direction === 'ascending' ? comparison : -comparison
  })
}

function SortableHeader({ label, sortKey, sort, onSort }) {
  const active = sort.key === sortKey

  return (
    <th scope="col" aria-sort={active ? sort.direction : 'none'}>
      <button
        type="button"
        className="transactions-sort-button"
        onClick={() => onSort(sortKey)}
      >
        {label}
        <span aria-hidden="true">{active ? (sort.direction === 'ascending' ? '↑' : '↓') : '↕'}</span>
      </button>
    </th>
  )
}

export function TransactionsPage({
  transactions = simulatedTransactions,
  loading = false,
  error = false,
  isSimulated = true,
}) {
  const [filters, setFilters] = useState([])
  const [sort, setSort] = useState({ key: 'dateTransaction', direction: 'descending' })
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const statuses = [...new Set(transactions.map(({ status }) => status).filter(Boolean))]
  const modes = [...new Set(transactions.map(({ paymentMode }) => paymentMode).filter(Boolean))]
  const types = [...new Set(transactions.map(({ typeTransaction }) => typeTransaction).filter(Boolean))]
  const filterFields = [
    {
      key: 'referenceTransaction',
      label: 'Référence de transaction',
      type: 'text',
      getValue: (transaction) => transaction.referenceTransaction,
    },
    {
      key: 'paymentReference',
      label: 'Référence de paiement',
      type: 'text',
      getValue: (transaction) => transaction.paymentReference,
    },
    {
      key: 'typeTransaction',
      label: 'Type',
      type: 'select',
      options: types.map((type) => ({
        value: type,
        label: getLabel(type, transactionTypeLabels),
      })),
      getValue: (transaction) => transaction.typeTransaction,
    },
    {
      key: 'status',
      label: 'Statut',
      type: 'select',
      options: statuses.map((status) => ({
        value: status,
        label: getLabel(status, transactionStatusLabels),
      })),
      getValue: (transaction) => transaction.status,
    },
    {
      key: 'paymentMode',
      label: 'Moyen de paiement',
      type: 'select',
      options: modes.map((mode) => ({
        value: mode,
        label: getLabel(mode, paymentModeLabels),
      })),
      getValue: (transaction) => transaction.paymentMode,
    },
    {
      key: 'dateTransaction',
      label: 'Date de transaction',
      type: 'date',
      getValue: (transaction) => transaction.dateTransaction,
    },
  ]
  const startDates = filters
    .filter((filter) => filter.field === 'dateTransaction' && filter.operator === 'from')
    .map(({ value }) => value)
  const endDates = filters
    .filter((filter) => filter.field === 'dateTransaction' && filter.operator === 'through')
    .map(({ value }) => value)
  const dateRangeError = startDates.some((startDate) =>
    endDates.some((endDate) => startDate > endDate),
  )

  const filteredTransactions = dateRangeError
    ? []
    : applyAdminFilters(transactions, filters, filterFields)

  const sortedTransactions = sortTransactions(filteredTransactions, sort)
  const pageCount = Math.max(1, Math.ceil(sortedTransactions.length / pageSize))
  const currentPage = Math.min(page, pageCount)
  const visibleTransactions = sortedTransactions.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )
  const firstVisible = sortedTransactions.length ? (currentPage - 1) * pageSize + 1 : 0
  const lastVisible = Math.min(currentPage * pageSize, sortedTransactions.length)
  function changeSort(key) {
    setSort((current) => ({
      key,
      direction: current.key === key && current.direction === 'ascending'
        ? 'descending'
        : 'ascending',
    }))
  }

  return (
    <main className="admin-transactions">
      <header className="transactions-header">
        <div>
          <p className="transactions-eyebrow">Administration</p>
          <h1>Paiements et transactions</h1>
          <p className="transactions-intro">
            Consultez les transactions et les informations de paiement disponibles.
          </p>
        </div>
        {isSimulated && <span className="simulation-label">Données simulées</span>}
      </header>

      <section className="transactions-panel" aria-label="Liste des transactions">
        <AdminFilterBuilder
          fields={filterFields}
          filters={filters}
          onChange={(nextFilters) => {
            setFilters(nextFilters)
            setPage(1)
          }}
        />

        {dateRangeError && (
          <p className="admin-list-validation" role="alert">
            La date de début doit être antérieure ou égale à la date de fin.
          </p>
        )}

        {!loading && !error && (
          <p className="admin-list-count" aria-live="polite">
            {sortedTransactions.length} résultat{sortedTransactions.length > 1 ? 's' : ''}
          </p>
        )}

        {loading ? (
          <PageMessage variant="loading">Chargement des transactions…</PageMessage>
        ) : error ? (
          <PageMessage variant="error">Une erreur est survenue. Veuillez réessayer.</PageMessage>
        ) : sortedTransactions.length === 0 ? (
          <PageMessage>
            {transactions.length === 0
              ? 'Aucune transaction à afficher.'
              : 'Aucune transaction ne correspond aux filtres.'}
          </PageMessage>
        ) : (
          <>
            <div className="transactions-table-scroll">
              <table className="transactions-table">
                <caption className="visually-hidden">Transactions et paiements</caption>
                <thead>
                  <tr>
                    <SortableHeader label="Référence" sortKey="referenceTransaction" sort={sort} onSort={changeSort} />
                    <SortableHeader label="Type" sortKey="typeTransaction" sort={sort} onSort={changeSort} />
                    <SortableHeader label="Date" sortKey="dateTransaction" sort={sort} onSort={changeSort} />
                    <SortableHeader label="Moyen" sortKey="paymentMode" sort={sort} onSort={changeSort} />
                    <SortableHeader label="Montant" sortKey="amount" sort={sort} onSort={changeSort} />
                    <SortableHeader label="Statut" sortKey="status" sort={sort} onSort={changeSort} />
                    <th scope="col"><span className="visually-hidden">Détail</span></th>
                  </tr>
                </thead>
                <tbody>
                  {visibleTransactions.map((transaction) => (
                    <tr key={transaction.id}>
                      <td>
                        <span className="transaction-reference">
                          {transaction.referenceTransaction || 'Non disponible'}
                        </span>
                        {transaction.paymentReference && (
                          <span className="transaction-subreference">
                            {transaction.paymentReference}
                          </span>
                        )}
                      </td>
                      <td>{getLabel(transaction.typeTransaction, transactionTypeLabels)}</td>
                      <td>{formatAdminDate(transaction.dateTransaction)}</td>
                      <td>{getLabel(transaction.paymentMode, paymentModeLabels)}</td>
                      <td className="transaction-amount">
                        {formatAmount(transaction.amount, transaction.currency)}
                      </td>
                      <td>
                        <StatusBadge status={transaction.status} labels={transactionStatusLabels} />
                      </td>
                      <td>
                        <button
                          type="button"
                          className="transaction-link"
                          onClick={() => navigateTo(`/admin/transactions/${transaction.id}`)}
                        >
                          Voir le détail
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="transactions-pagination">
              <p className="admin-list-count">
                Affichage de {firstVisible} à {lastVisible} sur {sortedTransactions.length}
              </p>
              <div className="transactions-pagination__actions">
                <label className="admin-list-control transactions-pagination__size">
                  <span>Par page</span>
                  <select
                    value={pageSize}
                    onChange={(event) => {
                      setPageSize(Number(event.target.value))
                      setPage(1)
                    }}
                  >
                    {pageSizes.map((size) => (
                      <option key={size} value={size}>{size}</option>
                    ))}
                  </select>
                </label>
                <button
                  type="button"
                  className="admin-list-control__reset"
                  onClick={() => setPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  aria-label="Page précédente"
                >
                  Précédent
                </button>
                <span aria-live="polite">Page {currentPage} sur {pageCount}</span>
                <button
                  type="button"
                  className="admin-list-control__reset"
                  onClick={() => setPage(Math.min(pageCount, currentPage + 1))}
                  disabled={currentPage >= pageCount}
                  aria-label="Page suivante"
                >
                  Suivant
                </button>
              </div>
            </div>
          </>
        )}
      </section>
    </main>
  )
}

export function TransactionDetailsPage({
  id,
  transactions = simulatedTransactions,
  loading = false,
  error = false,
  isSimulated = true,
}) {
  const transaction = transactions.find((item) => String(item.id) === String(id))

  return (
    <main className="admin-transactions">
      <button
        type="button"
        className="transaction-back"
        onClick={() => navigateTo('/admin/transactions')}
      >
        Retour aux transactions
      </button>

      {loading ? (
        <PageMessage variant="loading">Chargement du détail…</PageMessage>
      ) : error ? (
        <PageMessage variant="error">Une erreur est survenue. Veuillez réessayer.</PageMessage>
      ) : !transaction ? (
        <PageMessage>Transaction introuvable.</PageMessage>
      ) : (
        <>
          <header className="transactions-header">
            <div>
              <p className="transactions-eyebrow">Détail d'une transaction</p>
              <h1>{transaction.referenceTransaction || 'Référence non disponible'}</h1>
              <p className="transactions-intro">
                Informations disponibles sur la transaction et son paiement.
              </p>
            </div>
            {isSimulated && <span className="simulation-label">Données simulées</span>}
          </header>

          <section className="transaction-detail-panel" aria-label="Détail de la transaction">
            <div className="transaction-detail-heading">
              <div>
                <p className="transactions-eyebrow">Montant de la transaction</p>
                <p className="transaction-detail-amount">
                  {formatAmount(transaction.amount, transaction.currency)}
                </p>
              </div>
              <StatusBadge status={transaction.status} labels={transactionStatusLabels} />
            </div>

            <dl className="transaction-details">
              <div>
                <dt>Type</dt>
                <dd>{getLabel(transaction.typeTransaction, transactionTypeLabels)}</dd>
              </div>
              <div>
                <dt>Date</dt>
                <dd>{formatAdminDate(transaction.dateTransaction)}</dd>
              </div>
              <div>
                <dt>Référence du paiement</dt>
                <dd>{transaction.paymentReference || 'Non disponible'}</dd>
              </div>
              <div>
                <dt>Moyen de paiement</dt>
                <dd>{getLabel(transaction.paymentMode, paymentModeLabels)}</dd>
              </div>
              <div>
                <dt>Statut du paiement</dt>
                <dd>{getLabel(transaction.paymentStatus, paymentStatusLabels)}</dd>
              </div>
              <div>
                <dt>Devise</dt>
                <dd>{transaction.currency || 'Non disponible'}</dd>
              </div>
            </dl>
          </section>
        </>
      )}
    </main>
  )
}
