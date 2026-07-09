import { FaStar, FaRegStar, FaStarHalfAlt } from 'react-icons/fa'

export default function StarRating({ rating = 0, size = 16, interactive = false, onChange }) {
  const stars = [1, 2, 3, 4, 5]

  return (
    <div className="flex items-center gap-0.5 text-clay-500">
      {stars.map((n) => {
        const filled = rating >= n
        const half = !filled && rating >= n - 0.5

        const Icon = filled ? FaStar : half ? FaStarHalfAlt : FaRegStar

        return (
          <button
            key={n}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onChange?.(n)}
            className={interactive ? 'cursor-pointer' : 'cursor-default'}
            aria-label={`${n} star`}
          >
            <Icon size={size} />
          </button>
        )
      })}
    </div>
  )
}
