import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios.js'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'

export default function Checkout() {
  const { user } = useAuth()
  const { cart, total, refreshCart } = useCart()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    message: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const { data } = await api.post('/orders', form)
      await refreshCart()
      navigate('/order-success', { state: { order: data } })
    } catch (err) {
      setError(err.response?.data?.message || 'Could not place order')
    } finally {
      setSubmitting(false)
    }
  }

  if (cart.items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <p className="text-sage-500">Your cart is empty.</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="font-display mb-6 text-3xl text-sage-900">Checkout</h1>
      <div className="grid gap-8 md:grid-cols-[3fr_2fr]">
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
            <label className="mb-1 block text-sm text-sage-700">Phone</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-sage-200 p-2.5 focus:border-sage-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-sage-700">Shipping address</label>
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              required
              rows={3}
              className="w-full rounded-xl border border-sage-200 p-2.5 focus:border-sage-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-sage-700">Message (optional)</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={2}
              placeholder="Anything we should know about your order?"
              className="w-full rounded-xl border border-sage-200 p-2.5 focus:border-sage-400 focus:outline-none"
            />
          </div>

          {error && <p className="text-sm text-clay-600">{error}</p>}

          <p className="text-xs text-sage-500">
            No payment is collected online. Your order details will be emailed to us and we'll
            follow up to confirm payment and delivery.
          </p>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-sage-600 py-3 text-white hover:bg-sage-700 disabled:opacity-50"
          >
            {submitting ? 'Placing order...' : 'Place order'}
          </button>
        </form>

        <div className="h-fit rounded-2xl border border-sage-100 bg-white p-6">
          <h2 className="font-display mb-4 text-lg text-sage-900">Order summary</h2>
          <div className="space-y-2 text-sm">
            {cart.items.map((item) => (
              <div key={item.product._id} className="flex justify-between text-sage-600">
                <span>
                  {item.product.name} x{item.qty}
                </span>
                <span>${(item.product.price * item.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-between border-t border-sage-100 pt-4 font-semibold text-sage-900">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
