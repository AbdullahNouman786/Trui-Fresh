import ProductCard from './ProductCard.jsx'

export default function RelatedProducts({ products }) {
  if (!products || products.length === 0) return null

  return (
    <section className="mt-12">
      <h2 className="font-display mb-4 text-2xl text-sage-900">You might also like</h2>
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  )
}
