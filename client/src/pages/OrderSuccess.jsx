import { Link, useLocation, Navigate } from 'react-router-dom'
import { FaCheckCircle } from 'react-icons/fa'

export default function OrderSuccess() {
  const { state } = useLocation()
  const order = state?.order

  if (!order) return <Navigate to="/" replace />

  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <FaCheckCircle className="mx-auto mb-4 text-sage-500" size={56} />
      <h1 className="font-display text-3xl text-sage-900">Order received!</h1>
      <p className="mt-2 text-sage-500">
        Thanks, {order.shipping.name}. We've received your order #{order._id.slice(-6).toUpperCase()}{' '}
        and sent the details to our team. We'll reach out at {order.shipping.email} or{' '}
        {order.shipping.phone} to confirm.
      </p>
      <p className="mt-6 text-lg font-semibold text-clay-600">Total: ${order.total.toFixed(2)}</p>
      <Link
        to="/shop"
        className="mt-8 inline-block rounded-full bg-sage-600 px-6 py-2.5 text-white hover:bg-sage-700"
      >
        Continue shopping
      </Link>
    </div>
  )
}
