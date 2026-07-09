import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaShoppingBag } from 'react-icons/fa'
import StarRating from './StarRating.jsx'

const PLACEHOLDER = 'https://placehold.co/400x400/e4ebdf/536d42?text=Soap+Co.'

export default function ProductCard({ product }) {
  const image = product.images?.[0] || PLACEHOLDER

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group overflow-hidden rounded-2xl border border-sage-100 bg-white shadow-sm hover:shadow-lg"
    >
      <Link to={`/products/${product._id}`}>
        <div className="aspect-square overflow-hidden bg-sage-50">
          <img
            src={image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="space-y-1 p-4">
          <p className="text-xs uppercase tracking-wide text-sage-500">{product.category}</p>
          <h3 className="font-display text-lg text-sage-900">{product.name}</h3>
          <div className="flex items-center gap-2">
            <StarRating rating={product.avgRating} size={13} />
            <span className="text-xs text-sage-500">({product.numReviews})</span>
          </div>
          <div className="flex items-center justify-between pt-1">
            <span className="text-lg font-semibold text-clay-600">${product.price.toFixed(2)}</span>
            <span className="flex items-center gap-1 text-sm text-sage-600 opacity-0 transition-opacity group-hover:opacity-100">
              <FaShoppingBag size={13} /> View
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
