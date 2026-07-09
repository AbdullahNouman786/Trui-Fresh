import { useState } from 'react'
import { FaSearch } from 'react-icons/fa'

export default function SearchBar({ initialValue = '', onSearch }) {
  const [value, setValue] = useState(initialValue)

  function handleSubmit(e) {
    e.preventDefault()
    onSearch(value.trim())
  }

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-sm">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search soaps..."
        className="w-full rounded-full border border-sage-200 py-2 pl-4 pr-10 text-sm focus:border-sage-400 focus:outline-none"
      />
      <button
        type="submit"
        className="absolute right-3 top-1/2 -translate-y-1/2 text-sage-500 hover:text-sage-700"
        aria-label="Search"
      >
        <FaSearch size={14} />
      </button>
    </form>
  )
}
