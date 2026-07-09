import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import CartItemRow from '../components/CartItemRow.jsx'

export default function Cart() {
  const { cart, total, updateQty, removeItem } = useCart()
  const navigate = useNavigate()

  if (cart.items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-2xl text-sage-900">Your cart is empty</h1>
        <p className="mt-2 text-sage-500">Add a few bars of soap to get started.</p>
        <Link
          to="/shop"
          className="mt-6 inline-block rounded-full bg-sage-600 px-6 py-2.5 text-white hover:bg-sage-700"
        >
          Browse the shop
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display mb-6 text-3xl text-sage-900">Your cart</h1>
      <div className="space-y-3">
        {cart.items.map((item) => (
          <CartItemRow
            key={item.product._id}
            item={item}
            onUpdateQty={updateQty}
            onRemove={removeItem}
          />
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between rounded-2xl border border-sage-100 bg-white p-5">
        <span className="text-lg font-semibold text-sage-900">Total</span>
        <span className="text-xl font-semibold text-clay-600">${total.toFixed(2)}</span>
      </div>

      <button
        onClick={() => navigate('/checkout')}
        className="mt-6 w-full rounded-full bg-sage-600 py-3 text-white hover:bg-sage-700"
      >
        Proceed to checkout
      </button>
    </div>
  )
}
