export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null

  const numbers = Array.from({ length: pages }, (_, i) => i + 1)

  return (
    <div className="mt-8 flex items-center justify-center gap-2">
      <button
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        className="rounded-full border border-sage-200 px-3 py-1 text-sm text-sage-700 disabled:opacity-40"
      >
        Prev
      </button>
      {numbers.map((n) => (
        <button
          key={n}
          onClick={() => onChange(n)}
          className={`h-8 w-8 rounded-full text-sm ${
            n === page ? 'bg-sage-600 text-white' : 'text-sage-700 hover:bg-sage-100'
          }`}
        >
          {n}
        </button>
      ))}
      <button
        disabled={page >= pages}
        onClick={() => onChange(page + 1)}
        className="rounded-full border border-sage-200 px-3 py-1 text-sm text-sage-700 disabled:opacity-40"
      >
        Next
      </button>
    </div>
  )
}
