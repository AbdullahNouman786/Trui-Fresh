import { useEffect, useState } from 'react'
import api from '../../api/axios.js'
import Loader from '../../components/Loader.jsx'

const statuses = ['pending', 'confirmed', 'fulfilled', 'cancelled']

export default function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState(null)

  function load() {
    setLoading(true)
    api
      .get('/orders')
      .then(({ data }) => setOrders(data))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  async function handleStatusChange(id, status) {
    await api.put(`/orders/${id}/status`, { status })
    setOrders((prev) => prev.map((o) => (o._id === id ? { ...o, status } : o)))
  }

  if (loading) return <Loader />

  return (
    <div className="space-y-3">
      {orders.map((order) => (
        <div key={order._id} className="rounded-2xl border border-sage-100 bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              onClick={() => setExpanded(expanded === order._id ? null : order._id)}
              className="text-left"
            >
              <p className="font-medium text-sage-900">#{order._id.slice(-6).toUpperCase()}</p>
              <p className="text-xs text-sage-400">
                {order.shipping.name} &middot; {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </button>
            <div className="flex items-center gap-3">
              <span className="font-semibold text-sage-900">${order.total.toFixed(2)}</span>
              <select
                value={order.status}
                onChange={(e) => handleStatusChange(order._id, e.target.value)}
                className="rounded-lg border border-sage-200 px-2 py-1 text-sm capitalize"
              >
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {expanded === order._id && (
            <div className="mt-4 space-y-3 border-t border-sage-100 pt-4 text-sm">
              <div className="grid gap-1 text-sage-600">
                <p>
                  <span className="font-medium text-sage-800">Email:</span> {order.shipping.email}
                </p>
                <p>
                  <span className="font-medium text-sage-800">Phone:</span> {order.shipping.phone}
                </p>
                <p>
                  <span className="font-medium text-sage-800">Address:</span> {order.shipping.address}
                </p>
                {order.shipping.message && (
                  <p>
                    <span className="font-medium text-sage-800">Message:</span> {order.shipping.message}
                  </p>
                )}
              </div>
              <div className="space-y-1">
                {order.items.map((item) => (
                  <div key={item.product} className="flex justify-between text-sage-600">
                    <span>
                      {item.name} x{item.qty}
                    </span>
                    <span>${(item.price * item.qty).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
      {orders.length === 0 && <p className="text-sage-500">No orders yet.</p>}
    </div>
  )
}
