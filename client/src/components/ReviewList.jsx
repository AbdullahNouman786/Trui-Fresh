import StarRating from './StarRating.jsx'
import { FaTrash } from 'react-icons/fa'

export default function ReviewList({ reviews, currentUserId, isAdmin, onDelete }) {
  if (reviews.length === 0) {
    return <p className="text-sm text-sage-500">No reviews yet. Be the first to share your thoughts.</p>
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <div key={review._id} className="rounded-2xl border border-sage-100 bg-white p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-medium text-sage-900">{review.name}</p>
              <StarRating rating={review.rating} size={14} />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-sage-400">
                {new Date(review.createdAt).toLocaleDateString()}
              </span>
              {(isAdmin || review.user === currentUserId) && (
                <button
                  onClick={() => onDelete(review._id)}
                  className="text-sage-400 hover:text-clay-600"
                  aria-label="Delete review"
                >
                  <FaTrash size={13} />
                </button>
              )}
            </div>
          </div>
          <p className="mt-2 text-sm text-sage-600">{review.comment}</p>
        </div>
      ))}
    </div>
  )
}
