import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { FaTimes } from 'react-icons/fa'
import api from '../../api/axios.js'
import Loader from '../../components/Loader.jsx'

const emptyForm = { name: '', description: '', price: '', category: '', stock: '', ingredients: '' }

export default function AdminProductForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()

  const [form, setForm] = useState(emptyForm)
  const [existingImages, setExistingImages] = useState([])
  const [newFiles, setNewFiles] = useState([])
  const [loading, setLoading] = useState(isEdit)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isEdit) return
    api.get(`/products/${id}`).then(({ data }) => {
      setForm({
        name: data.name,
        description: data.description,
        price: data.price,
        category: data.category,
        stock: data.stock,
        ingredients: data.ingredients || '',
      })
      setExistingImages(data.images || [])
      setLoading(false)
    })
  }, [id, isEdit])

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  function removeExistingImage(img) {
    setExistingImages((imgs) => imgs.filter((i) => i !== img))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)

    const formData = new FormData()
    Object.entries(form).forEach(([key, value]) => formData.append(key, value))
    existingImages.forEach((img) => formData.append('existingImages', img))
    newFiles.forEach((file) => formData.append('images', file))

    try {
      if (isEdit) {
        await api.put(`/products/${id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
      } else {
        await api.post('/products', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
      }
      navigate('/admin/products')
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save product')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <Loader />

  return (
    <div className="max-w-2xl">
      <h2 className="font-display mb-4 text-xl text-sage-900">
        {isEdit ? 'Edit product' : 'New product'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-sage-100 bg-white p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm text-sage-700">Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-sage-200 p-2.5 focus:border-sage-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-sage-700">Category</label>
            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-sage-200 p-2.5 focus:border-sage-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-sage-700">Price ($)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              name="price"
              value={form.price}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-sage-200 p-2.5 focus:border-sage-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-sage-700">Stock</label>
            <input
              type="number"
              min="0"
              name="stock"
              value={form.stock}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-sage-200 p-2.5 focus:border-sage-400 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm text-sage-700">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            required
            rows={3}
            className="w-full rounded-xl border border-sage-200 p-2.5 focus:border-sage-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm text-sage-700">Ingredients (optional)</label>
          <input
            name="ingredients"
            value={form.ingredients}
            onChange={handleChange}
            className="w-full rounded-xl border border-sage-200 p-2.5 focus:border-sage-400 focus:outline-none"
          />
        </div>

        {existingImages.length > 0 && (
          <div>
            <label className="mb-1 block text-sm text-sage-700">Current images</label>
            <div className="flex flex-wrap gap-2">
              {existingImages.map((img) => (
                <div key={img} className="relative h-16 w-16 overflow-hidden rounded-xl bg-sage-50">
                  <img src={img} alt="" className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeExistingImage(img)}
                    className="absolute right-0 top-0 rounded-bl bg-black/50 p-1 text-white"
                  >
                    <FaTimes size={10} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
          <label className="mb-1 block text-sm text-sage-700">
            {isEdit ? 'Add more images' : 'Images'}
          </label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => setNewFiles(Array.from(e.target.files))}
            className="w-full text-sm"
          />
        </div>

        {error && <p className="text-sm text-clay-600">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="rounded-full bg-sage-600 px-6 py-2.5 text-white hover:bg-sage-700 disabled:opacity-50"
        >
          {submitting ? 'Saving...' : 'Save product'}
        </button>
      </form>
    </div>
  )
}
