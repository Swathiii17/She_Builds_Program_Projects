import { AlertCircle } from 'lucide-react'

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-state" role="alert">
      <AlertCircle size={28} />
      <h3>Something went wrong</h3>
      <p>{message || 'We could not load movies right now. Please try again.'}</p>
      {onRetry && <button className="secondary-button" onClick={onRetry}>Try again</button>}
    </div>
  )
}
