import { useEffect, useState, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaShoppingBag, FaMinus, FaPlus } from 'react-icons/fa'
import api from '../api/axios.js'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'
import StarRating from '../components/StarRating.jsx'
import ReviewForm from '../components/ReviewForm.jsx'
import ReviewList from '../components/ReviewList.jsx'
import RelatedProducts from '../components/RelatedProducts.jsx'
import Loader from '../components/Loader.jsx'

const PLACEHOLDER = 'https://placehold.co/600x600/e4ebdf/536d42?text=Soap+Co.'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { addToCart } = useCart()

  const [product, setProduct] = useState(null)
  const [reviews, setReviews] = useState([])
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeImage, setActiveImage] = useState(0)
  const [qty, setQty] = useState(1)
  const [adding, setAdding] = useState(false)
  const [addedMsg, setAddedMsg] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    const [productRes, reviewsRes, relatedRes] = await Promise.all([
      api.get(`/products/${id}`),
      api.get(`/reviews/${id}`),
      api.get(`/products/${id}/related`),
    ])
    setProduct(productRes.data)
    setReviews(reviewsRes.data)
    setRelated(relatedRes.data)
    setActiveImage(0)
    setQty(1)
    setLoading(false)
  }, [id])

  useEffect(() => {
    load()
  }, [load])

  async function handleAddToCart() {
    if (!user) {
      navigate('/login', { state: { from: { pathname: `/products/${id}` } } })
      return
    }
    setAdding(true)
    try {
      await addToCart(id, qty)
      setAddedMsg('Added to cart!')
      setTimeout(() => setAddedMsg(''), 2000)
    } finally {
      setAdding(false)
    }
  }

  async function handleReviewSubmit(payload) {
    if (!user) {
      navigate('/login', { state: { from: { pathname: `/products/${id}` } } })
      return
    }
    await api.post(`/reviews/${id}`, payload)
    const { data } = await api.get(`/reviews/${id}`)
    setReviews(data)
    const { data: productData } = await api.get(`/products/${id}`)
    setProduct(productData)
  }

  async function handleReviewDelete(reviewId) {
    await api.delete(`/reviews/${reviewId}`)
    const { data } = await api.get(`/reviews/${id}`)
    setReviews(data)
    const { data: productData } = await api.get(`/products/${id}`)
    setProduct(productData)
  }

  if (loading || !product) return <Loader />

  const images = product.images?.length ? product.images : [PLACEHOLDER]
  const hasReviewed = user && reviews.some((r) => r.user === user._id)

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <motion.div
            key={activeImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="aspect-square overflow-hidden rounded-2xl bg-sage-50"
          >
            <img src={images[activeImage]} alt={product.name} className="h-full w-full object-cover" />
          </motion.div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-2">
              {images.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setActiveImage(i)}
                  className={`h-16 w-16 overflow-hidden rounded-xl border-2 ${
                    i === activeImage ? 'border-sage-500' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-sage-500">{product.category}</p>
          <h1 className="font-display mt-1 text-3xl text-sage-900">{product.name}</h1>
          <div className="mt-2 flex items-center gap-2">
            <StarRating rating={product.avgRating} />
            <span className="text-sm text-sage-500">
              {product.avgRating.toFixed(1)} ({product.numReviews} reviews)
            </span>
          </div>
          <p className="mt-4 text-2xl font-semibold text-clay-600">${product.price.toFixed(2)}</p>
          <p className="mt-4 leading-relaxed text-sage-600">{product.description}</p>
          {product.ingredients && (
            <p className="mt-3 text-sm text-sage-500">
              <span className="font-medium text-sage-700">Ingredients: </span>
              {product.ingredients}
            </p>
          )}

          <p className="mt-4 text-sm text-sage-500">
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </p>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-full border border-sage-200 px-3 py-1.5">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="text-sage-600"
              >
                <FaMinus size={11} />
              </button>
              <span className="w-6 text-center">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))}
                aria-label="Increase quantity"
                className="text-sage-600"
              >
                <FaPlus size={11} />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={adding || product.stock === 0}
              className="flex items-center gap-2 rounded-full bg-sage-600 px-6 py-2.5 text-white hover:bg-sage-700 disabled:opacity-50"
            >
              <FaShoppingBag size={15} />
              {adding ? 'Adding...' : 'Add to cart'}
            </button>
          </div>
          {addedMsg && <p className="mt-2 text-sm text-sage-600">{addedMsg}</p>}
        </div>
      </div>

      <section className="mt-14">
        <h2 className="font-display mb-4 text-2xl text-sage-900">Reviews</h2>
        <div className="grid gap-6 md:grid-cols-[2fr_1fr]">
          <ReviewList
            reviews={reviews}
            currentUserId={user?._id}
            isAdmin={user?.isAdmin}
            onDelete={handleReviewDelete}
          />
          {!hasReviewed ? (
            <ReviewForm onSubmit={handleReviewSubmit} />
          ) : (
            <p className="text-sm text-sage-500">You've already reviewed this product.</p>
          )}
        </div>
      </section>

      <RelatedProducts products={related} />
    </div>
  )
}
