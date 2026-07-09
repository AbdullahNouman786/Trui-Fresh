import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import api from '../api/axios.js'
import Loader from '../components/Loader.jsx'

const statusStyles = {
  pending: 'bg-clay-100 text-clay-700',
  confirmed: 'bg-sage-100 text-sage-700',
  fulfilled: 'bg-sage-200 text-sage-800',
  cancelled: 'bg-red-100 text-red-700',
}

export default function Profile() {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api
      .get('/orders/myorders')
      .then(({ data }) => setOrders(data))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display mb-2 text-3xl text-sage-900">My account</h1>
      <p className="mb-8 text-sage-500">
        {user.name} &middot; {user.email}
      </p>

      <h2 className="font-display mb-4 text-xl text-sage-900">Order history</h2>

      {loading ? (
        <Loader />
      ) : orders.length === 0 ? (
        <p className="text-sage-500">You haven't placed any orders yet.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="rounded-2xl border border-sage-100 bg-white p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sage-900">
                    Order #{order._id.slice(-6).toUpperCase()}
                  </p>
                  <p className="text-xs text-sage-400">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs capitalize ${statusStyles[order.status]}`}
                >
                  {order.status}
                </span>
              </div>
              <div className="mt-3 space-y-1 text-sm text-sage-600">
                {order.items.map((item) => (
                  <div key={item.product} className="flex justify-between">
                    <span>
                      {item.name} x{item.qty}
                    </span>
                    <span>${(item.price * item.qty).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex justify-between border-t border-sage-100 pt-3 font-semibold text-sage-900">
                <span>Total</span>
                <span>${order.total.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
