import { navigateTo } from '../../../routes.jsx'
import './adminManagement.css'

export default function AdminBackButton({ href, children }) {
  return (
    <div className="admin-back-row">
      <button
        type="button"
        className="admin-button admin-button--secondary admin-back"
        onClick={() => navigateTo(href)}
      >
        {children}
      </button>
    </div>
  )
}
