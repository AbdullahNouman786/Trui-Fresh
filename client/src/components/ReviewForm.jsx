import { useState } from 'react'
import StarRating from './StarRating.jsx'

export default function ReviewForm({ onSubmit }) {
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!rating) {
      setError('Please select a star rating')
      return
    }
    setError('')
    setSubmitting(true)
    try {
      await onSubmit({ rating, comment })
      setRating(0)
      setComment('')
    } catch (err) {
      setError(err.response?.data?.message || 'Could not submit review')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-2xl border border-sage-100 bg-white p-5">
      <h4 className="font-display text-lg text-sage-900">Write a review</h4>
      <StarRating rating={rating} interactive size={22} onChange={setRating} />
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Share your experience with this soap..."
        rows={3}
        required
        className="w-full rounded-xl border border-sage-200 p-3 text-sm focus:border-sage-400 focus:outline-none"
      />
      {error && <p className="text-sm text-clay-600">{error}</p>}
      <button
        type="submit"
        disabled={submitting}
        className="rounded-full bg-sage-600 px-5 py-2 text-sm text-white hover:bg-sage-700 disabled:opacity-50"
      >
        {submitting ? 'Submitting...' : 'Submit review'}
      </button>
    </form>
  )
}
