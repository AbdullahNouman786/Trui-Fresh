import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="font-display text-4xl text-sage-900">404</h1>
      <p className="mt-2 text-sage-500">We couldn't find that page.</p>
      <Link to="/" className="mt-6 inline-block rounded-full bg-sage-600 px-6 py-2.5 text-white hover:bg-sage-700">
        Back home
      </Link>
    </div>
  )
}
