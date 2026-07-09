import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FaShoppingBag, FaUser, FaBars, FaTimes } from 'react-icons/fa'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { itemCount } = useCart()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  function handleLogout() {
    logout()
    setMenuOpen(false)
    navigate('/')
  }

  const links = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-sage-100 bg-cream-50/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="font-display text-2xl font-semibold text-sage-800">
          Soap Co.
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link key={link.to} to={link.to} className="text-sage-700 hover:text-sage-900">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <Link to="/cart" className="relative text-sage-700 hover:text-sage-900">
            <FaShoppingBag size={20} />
            {itemCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-clay-500 text-xs text-white">
                {itemCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="group relative">
              <button className="flex items-center gap-1 text-sage-700 hover:text-sage-900">
                <FaUser size={16} />
                {user.name.split(' ')[0]}
              </button>
              <div className="invisible absolute right-0 mt-2 w-40 rounded-xl border border-sage-100 bg-white py-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100">
                <Link to="/profile" className="block px-4 py-2 text-sm text-sage-700 hover:bg-sage-50">
                  My Orders
                </Link>
                {user.isAdmin && (
                  <Link to="/admin" className="block px-4 py-2 text-sm text-sage-700 hover:bg-sage-50">
                    Admin
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="block w-full px-4 py-2 text-left text-sm text-clay-600 hover:bg-sage-50"
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <Link
              to="/login"
              className="rounded-full bg-sage-600 px-4 py-1.5 text-sm text-white hover:bg-sage-700"
            >
              Login
            </Link>
          )}
        </div>

        <button className="text-sage-700 md:hidden" onClick={() => setMenuOpen((o) => !o)}>
          {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-sage-100 md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-2 py-2 text-sage-700 hover:bg-sage-50"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/cart"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-2 text-sage-700 hover:bg-sage-50"
              >
                Cart ({itemCount})
              </Link>
              {user ? (
                <>
                  <Link
                    to="/profile"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg px-2 py-2 text-sage-700 hover:bg-sage-50"
                  >
                    My Orders
                  </Link>
                  {user.isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setMenuOpen(false)}
                      className="rounded-lg px-2 py-2 text-sage-700 hover:bg-sage-50"
                    >
                      Admin
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="rounded-lg px-2 py-2 text-left text-clay-600 hover:bg-sage-50"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-2 py-2 text-sage-700 hover:bg-sage-50"
                >
                  Login
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
