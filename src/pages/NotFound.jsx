import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="not-found">
      <span>404</span>
      <h1>This page wandered off.</h1>
      <p>Let’s get you back to something delicious.</p>
      <Link className="button" to="/">Back to home ↗</Link>
    </section>
  )
}

export default NotFound
