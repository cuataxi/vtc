// Types : success, error, warning, info
export default function FeedbackMessage({ type = 'info', children }) {
  return (
    <div className={`feedback-message is-${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {children}
    </div>
  )
}
