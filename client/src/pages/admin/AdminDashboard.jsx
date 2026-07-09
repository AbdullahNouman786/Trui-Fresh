import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../api/axios.js'
import Loader from '../../components/Loader.jsx'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([api.get('/products', { params: { limit: 1 } }), api.get('/orders')]).then(
      ([productsRes, ordersRes]) => {
        const orders = ordersRes.data
        const revenue = orders.reduce((sum, o) => sum + o.total, 0)
        setStats({
          totalProducts: productsRes.data.total,
          totalOrders: orders.length,
          revenue,
          recentOrders: orders.slice(0, 5),
        })
        setLoading(false)
      }
    )
  }, [])

  if (loading) return <Loader />

  const cards = [
    { label: 'Products', value: stats.totalProducts },
    { label: 'Orders', value: stats.totalOrders },
    { label: 'Revenue', value: `$${stats.revenue.toFixed(2)}` },
  ]

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <div key={card.label} className="rounded-2xl border border-sage-100 bg-white p-5">
            <p className="text-sm text-sage-500">{card.label}</p>
            <p className="font-display mt-1 text-2xl text-sage-900">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg text-sage-900">Recent orders</h2>
          <Link to="/admin/orders" className="text-sm text-sage-600 hover:underline">
            View all
          </Link>
        </div>
        <div className="space-y-2">
          {stats.recentOrders.map((order) => (
            <div
              key={order._id}
              className="flex items-center justify-between rounded-xl border border-sage-100 bg-white p-3 text-sm"
            >
              <span>#{order._id.slice(-6).toUpperCase()}</span>
              <span className="text-sage-500">{order.shipping.name}</span>
              <span className="font-medium text-sage-900">${order.total.toFixed(2)}</span>
            </div>
          ))}
          {stats.recentOrders.length === 0 && <p className="text-sm text-sage-500">No orders yet.</p>}
        </div>
      </div>
    </div>
  )
}
