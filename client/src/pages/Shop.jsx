import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import api from '../api/axios.js'
import ProductCard from '../components/ProductCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import Pagination from '../components/Pagination.jsx'
import Loader from '../components/Loader.jsx'

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [data, setData] = useState({ products: [], categories: [], page: 1, pages: 1 })
  const [loading, setLoading] = useState(true)

  const search = searchParams.get('search') || ''
  const category = searchParams.get('category') || ''
  const page = Number(searchParams.get('page')) || 1

  useEffect(() => {
    setLoading(true)
    api
      .get('/products', { params: { search, category, page, limit: 12 } })
      .then(({ data }) => setData(data))
      .finally(() => setLoading(false))
  }, [search, category, page])

  function updateParams(next) {
    const params = { search, category, page, ...next }
    const cleaned = Object.fromEntries(
      Object.entries(params).filter(([, v]) => v !== '' && v !== undefined && v !== 1)
    )
    setSearchParams(cleaned)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-display text-3xl text-sage-900">Shop all soaps</h1>
        <SearchBar initialValue={search} onSearch={(val) => updateParams({ search: val, page: 1 })} />
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        <button
          onClick={() => updateParams({ category: '', page: 1 })}
          className={`rounded-full px-4 py-1.5 text-sm ${
            !category ? 'bg-sage-600 text-white' : 'border border-sage-200 text-sage-700'
          }`}
        >
          All
        </button>
        {data.categories.map((cat) => (
          <button
            key={cat}
            onClick={() => updateParams({ category: cat, page: 1 })}
            className={`rounded-full px-4 py-1.5 text-sm ${
              category === cat ? 'bg-sage-600 text-white' : 'border border-sage-200 text-sage-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <Loader />
      ) : data.products.length === 0 ? (
        <p className="text-sage-500">No products found.</p>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4">
            {data.products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
          <Pagination page={data.page} pages={data.pages} onChange={(p) => updateParams({ page: p })} />
        </>
      )}
    </div>
  )
}
