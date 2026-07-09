import { Link } from 'react-router-dom'
import { FaTrash, FaMinus, FaPlus } from 'react-icons/fa'

const PLACEHOLDER = 'https://placehold.co/200x200/e4ebdf/536d42?text=Soap+Co.'

export default function CartItemRow({ item, onUpdateQty, onRemove }) {
  const product = item.product
  const image = product.images?.[0] || PLACEHOLDER

  return (
    <div className="flex items-center gap-4 rounded-2xl border border-sage-100 bg-white p-4">
      <Link to={`/products/${product._id}`} className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-sage-50">
        <img src={image} alt={product.name} className="h-full w-full object-cover" />
      </Link>

      <div className="flex-1">
        <Link to={`/products/${product._id}`} className="font-medium text-sage-900 hover:underline">
          {product.name}
        </Link>
        <p className="text-sm text-sage-500">${product.price.toFixed(2)} each</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onUpdateQty(product._id, item.qty - 1)}
          className="rounded-full border border-sage-200 p-2 text-sage-600 hover:bg-sage-50"
          aria-label="Decrease quantity"
        >
          <FaMinus size={10} />
        </button>
        <span className="w-6 text-center text-sm">{item.qty}</span>
        <button
          onClick={() => onUpdateQty(product._id, item.qty + 1)}
          className="rounded-full border border-sage-200 p-2 text-sage-600 hover:bg-sage-50"
          aria-label="Increase quantity"
        >
          <FaPlus size={10} />
        </button>
      </div>

      <p className="w-20 text-right font-semibold text-sage-900">
        ${(product.price * item.qty).toFixed(2)}
      </p>

      <button
        onClick={() => onRemove(product._id)}
        className="text-sage-400 hover:text-clay-600"
        aria-label="Remove item"
      >
        <FaTrash size={16} />
      </button>
    </div>
  )
}
