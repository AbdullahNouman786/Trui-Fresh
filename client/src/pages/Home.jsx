import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaLeaf, FaTruck, FaHeart } from 'react-icons/fa'
import api from '../api/axios.js'
import ProductCard from '../components/ProductCard.jsx'
import Loader from '../components/Loader.jsx'

const perks = [
  { icon: FaLeaf, title: 'Natural ingredients', text: 'Plant-based oils and butters, no harsh chemicals.' },
  { icon: FaHeart, title: 'Handmade in small batches', text: 'Every bar is cold-processed and hand-cut with care.' },
  { icon: FaTruck, title: 'Fresh, made-to-order', text: 'We make soap as orders come in, not off a shelf.' },
]

export default function Home() {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api
      .get('/products', { params: { limit: 4 } })
      .then(({ data }) => setFeatured(data.products))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <section className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 py-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-display text-4xl text-sage-900 sm:text-5xl"
        >
          Handcrafted soap, made with real ingredients
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-xl text-sage-600"
        >
          Small-batch bars for every kind of skin — moisturizing, energizing, or just
          plain relaxing. No parabens, no sulfates, no shortcuts.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link
            to="/shop"
            className="rounded-full bg-sage-600 px-8 py-3 text-white shadow-md hover:bg-sage-700"
          >
            Shop all soaps
          </Link>
        </motion.div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-3">
        {perks.map((perk) => (
          <div key={perk.title} className="rounded-2xl border border-sage-100 bg-white p-6 text-center">
            <perk.icon className="mx-auto mb-3 text-sage-500" size={28} />
            <h3 className="font-display text-lg text-sage-900">{perk.title}</h3>
            <p className="mt-1 text-sm text-sage-500">{perk.text}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-2xl text-sage-900">Featured bars</h2>
          <Link to="/shop" className="text-sm text-sage-600 hover:underline">
            View all
          </Link>
        </div>
        {loading ? (
          <Loader />
        ) : (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
