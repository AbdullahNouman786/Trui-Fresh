import { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react'
import api from '../api/axios.js'
import { useAuth } from './AuthContext.jsx'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const { user } = useAuth()
  const [cart, setCart] = useState({ items: [] })
  const [loading, setLoading] = useState(false)

  const refreshCart = useCallback(async () => {
    if (!user) {
      setCart({ items: [] })
      return
    }
    setLoading(true)
    try {
      const { data } = await api.get('/cart')
      setCart(data)
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => {
    refreshCart()
  }, [refreshCart])

  const addToCart = useCallback(async (productId, qty = 1) => {
    const { data } = await api.post('/cart/add', { productId, qty })
    setCart(data)
  }, [])

  const updateQty = useCallback(async (productId, qty) => {
    const { data } = await api.put('/cart/update', { productId, qty })
    setCart(data)
  }, [])

  const removeItem = useCallback(async (productId) => {
    const { data } = await api.delete(`/cart/remove/${productId}`)
    setCart(data)
  }, [])

  const clearCart = useCallback(async () => {
    const { data } = await api.delete('/cart/clear')
    setCart(data)
  }, [])

  const itemCount = useMemo(
    () => cart.items.reduce((sum, item) => sum + item.qty, 0),
    [cart.items]
  )

  const total = useMemo(
    () =>
      cart.items.reduce(
        (sum, item) => sum + (item.product?.price || 0) * item.qty,
        0
      ),
    [cart.items]
  )

  return (
    <CartContext.Provider
      value={{ cart, loading, itemCount, total, addToCart, updateQty, removeItem, clearCart, refreshCart }}
    >
      {children}
    </CartContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
