import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', address: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await register(form)
      const redirectTo = location.state?.from?.pathname || '/'
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="font-display mb-6 text-center text-3xl text-sage-900">Create an account</h1>
      <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-sage-100 bg-white p-6">
        <div>
          <label className="mb-1 block text-sm text-sage-700">Full name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-sage-200 p-2.5 focus:border-sage-400 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-sage-700">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-sage-200 p-2.5 focus:border-sage-400 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-sage-700">Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
            minLength={6}
            className="w-full rounded-xl border border-sage-200 p-2.5 focus:border-sage-400 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-sage-700">Phone (optional)</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="w-full rounded-xl border border-sage-200 p-2.5 focus:border-sage-400 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-sage-700">Address (optional)</label>
          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            className="w-full rounded-xl border border-sage-200 p-2.5 focus:border-sage-400 focus:outline-none"
          />
        </div>
        {error && <p className="text-sm text-clay-600">{error}</p>}
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-full bg-sage-600 py-2.5 text-white hover:bg-sage-700 disabled:opacity-50"
        >
          {submitting ? 'Creating account...' : 'Register'}
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-sage-500">
        Already have an account?{' '}
        <Link to="/login" className="text-sage-700 underline">
          Login
        </Link>
      </p>
    </div>
  )
}
