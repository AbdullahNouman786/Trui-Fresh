export default function Footer() {
  return (
    <footer className="mt-16 border-t border-sage-100 bg-sage-900 text-sage-100">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <h3 className="font-display text-xl">Soap Co.</h3>
            <p className="mt-2 text-sm text-sage-300">
              Small-batch, handmade soap crafted with natural ingredients.
            </p>
          </div>
          <div>
            <h4 className="mb-2 text-sm font-semibold uppercase tracking-wide text-sage-400">
              Shop
            </h4>
            <ul className="space-y-1 text-sm text-sage-300">
              <li>All products</li>
              <li>Best sellers</li>
              <li>New arrivals</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-2 text-sm font-semibold uppercase tracking-wide text-sage-400">
              Contact
            </h4>
            <p className="text-sm text-sage-300">hello@soapco.example</p>
          </div>
        </div>
        <p className="mt-8 border-t border-sage-800 pt-6 text-center text-xs text-sage-400">
          &copy; {new Date().getFullYear()} Soap Co. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
