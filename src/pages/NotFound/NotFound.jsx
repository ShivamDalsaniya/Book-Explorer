import { Link } from 'react-router-dom'
import EmptyState from '../../components/EmptyState/EmptyState.jsx'

function NotFound() {
  return (
    <EmptyState
      title="Page not found"
      message="The page you requested does not exist."
      action={<Link className="primary-button inline-button" to="/">Return to search</Link>}
    />
  )
}

export default NotFound
