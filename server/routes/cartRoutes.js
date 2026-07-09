import express from 'express'
import Cart from '../models/Cart.js'
import Product from '../models/Product.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

async function getOrCreateCart(userId) {
  let cart = await Cart.findOne({ user: userId })
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] })
  }
  return cart
}

router.use(protect)

router.get('/', async (req, res, next) => {
  try {
    const cart = await getOrCreateCart(req.user._id)
    const populated = await cart.populate('items.product')
    res.json(populated)
  } catch (err) {
    next(err)
  }
})

router.post('/add', async (req, res, next) => {
  try {
    const { productId, qty = 1 } = req.body
    const product = await Product.findById(productId)
    if (!product) return res.status(404).json({ message: 'Product not found' })

    const cart = await getOrCreateCart(req.user._id)
    const existing = cart.items.find((item) => String(item.product) === String(productId))

    if (existing) {
      existing.qty += Number(qty)
    } else {
      cart.items.push({ product: productId, qty: Number(qty) })
    }

    await cart.save()
    const populated = await cart.populate('items.product')
    res.json(populated)
  } catch (err) {
    next(err)
  }
})

router.put('/update', async (req, res, next) => {
  try {
    const { productId, qty } = req.body
    const cart = await getOrCreateCart(req.user._id)
    const item = cart.items.find((i) => String(i.product) === String(productId))
    if (!item) return res.status(404).json({ message: 'Item not in cart' })

    if (Number(qty) <= 0) {
      cart.items = cart.items.filter((i) => String(i.product) !== String(productId))
    } else {
      item.qty = Number(qty)
    }

    await cart.save()
    const populated = await cart.populate('items.product')
    res.json(populated)
  } catch (err) {
    next(err)
  }
})

router.delete('/remove/:productId', async (req, res, next) => {
  try {
    const cart = await getOrCreateCart(req.user._id)
    cart.items = cart.items.filter((i) => String(i.product) !== req.params.productId)
    await cart.save()
    const populated = await cart.populate('items.product')
    res.json(populated)
  } catch (err) {
    next(err)
  }
})

router.delete('/clear', async (req, res, next) => {
  try {
    const cart = await getOrCreateCart(req.user._id)
    cart.items = []
    await cart.save()
    res.json(cart)
  } catch (err) {
    next(err)
  }
})

export default router
