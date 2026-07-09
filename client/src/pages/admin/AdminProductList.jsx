import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa'
import api from '../../api/axios.js'
import Loader from '../../components/Loader.jsx'

export default function AdminProductList() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  function load() {
    setLoading(true)
    api
      .get('/products', { params: { limit: 100 } })
      .then(({ data }) => setProducts(data.products))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  async function handleDelete(id) {
    if (!window.confirm('Delete this product? This cannot be undone.')) return
    await api.delete(`/products/${id}`)
    load()
  }

  if (loading) return <Loader />

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <Link
          to="/admin/products/new"
          className="flex items-center gap-2 rounded-full bg-sage-600 px-4 py-2 text-sm text-white hover:bg-sage-700"
        >
          <FaPlus size={12} /> New product
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-sage-100 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-sage-50 text-left text-sage-600">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id} className="border-t border-sage-100">
                <td className="px-4 py-3 font-medium text-sage-900">{p.name}</td>
                <td className="px-4 py-3 text-sage-600">{p.category}</td>
                <td className="px-4 py-3 text-sage-600">${p.price.toFixed(2)}</td>
                <td className="px-4 py-3 text-sage-600">{p.stock}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-3">
                    <Link to={`/admin/products/${p._id}`} className="text-sage-500 hover:text-sage-800">
                      <FaEdit size={15} />
                    </Link>
                    <button onClick={() => handleDelete(p._id)} className="text-sage-500 hover:text-clay-600">
                      <FaTrash size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {products.length === 0 && <p className="p-6 text-center text-sage-500">No products yet.</p>}
      </div>
    </div>
  )
}
