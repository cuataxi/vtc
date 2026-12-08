import { useState } from 'react'
import { navigateTo } from '../../../routes.jsx'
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

function formatAmount(amount, currency) {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount)
}

function formatDate(value) {
  return new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}

function StatusBadge({ status, labels }) {
  return (
    <span className={`transaction-status transaction-status--${status.toLowerCase()}`}>
      {labels[status] ?? status}
    </span>
  )
}

function PageMessage({ children, variant = 'empty' }) {
  return <p className={`transaction-message transaction-message--${variant}`}>{children}</p>
}

export function TransactionsPage({
  transactions = simulatedTransactions,
  loading = false,
  error = false,
  isSimulated = true,
}) {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const statuses = [...new Set(transactions.map(({ status }) => status))]
  const normalizedSearch = search.trim().toLocaleLowerCase('fr-FR')
  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch = [
      transaction.referenceTransaction,
      transaction.paymentReference,
      transaction.typeTransaction,
    ]
      .filter(Boolean)
      .some((value) => value.toLocaleLowerCase('fr-FR').includes(normalizedSearch))

    return matchesSearch && (!statusFilter || transaction.status === statusFilter)
  })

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
        <div className="transactions-filters">
          <label className="transactions-field transactions-field--search">
            <span>Rechercher</span>
            <span className="transactions-search-control">
              <svg
                className="transactions-search-icon"
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m16 16 4 4" />
              </svg>
              <input
                className="transactions-search-input"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Référence ou type"
              />
            </span>
          </label>

          <label className="transactions-field transactions-field--status">
            <span>Statut</span>
            <select
              className="transactions-status-select"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="">Tous les statuts</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {transactionStatusLabels[status] ?? status}
                </option>
              ))}
            </select>
          </label>
        </div>

        {loading ? (
          <PageMessage variant="loading">Chargement des transactions…</PageMessage>
        ) : error ? (
          <PageMessage variant="error">Une erreur est survenue. Veuillez réessayer.</PageMessage>
        ) : filteredTransactions.length === 0 ? (
          <PageMessage>Aucun résultat à afficher.</PageMessage>
        ) : (
          <div className="transactions-table-scroll">
            <table className="transactions-table">
              <thead>
                <tr>
                  <th scope="col">Référence</th>
                  <th scope="col">Type</th>
                  <th scope="col">Date</th>
                  <th scope="col">Moyen</th>
                  <th scope="col">Montant</th>
                  <th scope="col">Statut</th>
                  <th scope="col"><span className="visually-hidden">Détail</span></th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((transaction) => (
                  <tr key={transaction.id}>
                    <td>
                      <span className="transaction-reference">
                        {transaction.referenceTransaction}
                      </span>
                      <span className="transaction-subreference">
                        {transaction.paymentReference}
                      </span>
                    </td>
                    <td>{transaction.typeTransaction}</td>
                    <td>{formatDate(transaction.dateTransaction)}</td>
                    <td>{paymentModeLabels[transaction.paymentMode] ?? transaction.paymentMode}</td>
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
              <h1>{transaction.referenceTransaction}</h1>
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
                <dd>{transaction.typeTransaction}</dd>
              </div>
              <div>
                <dt>Date</dt>
                <dd>{formatDate(transaction.dateTransaction)}</dd>
              </div>
              <div>
                <dt>Référence du paiement</dt>
                <dd>{transaction.paymentReference || 'Non disponible'}</dd>
              </div>
              <div>
                <dt>Moyen de paiement</dt>
                <dd>
                  {paymentModeLabels[transaction.paymentMode] ?? transaction.paymentMode ?? 'Non disponible'}
                </dd>
              </div>
              <div>
                <dt>Statut du paiement</dt>
                <dd>
                  {paymentStatusLabels[transaction.paymentStatus] ??
                    transaction.paymentStatus ??
                    'Non disponible'}
                </dd>
              </div>
              <div>
                <dt>Devise</dt>
                <dd>{transaction.currency}</dd>
              </div>
            </dl>
          </section>
        </>
      )}
    </main>
  )
}
