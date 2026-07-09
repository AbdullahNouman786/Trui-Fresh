import express from 'express'
import Cart from '../models/Cart.js'
import Order from '../models/Order.js'
import { protect, admin } from '../middleware/auth.js'
import { sendOrderNotification } from '../utils/sendEmail.js'

const router = express.Router()

router.post('/', protect, async (req, res, next) => {
  try {
    const { name, email, phone, address, message } = req.body
    if (!name || !email || !phone || !address) {
      return res.status(400).json({ message: 'name, email, phone and address are required' })
    }

    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product')
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Your cart is empty' })
    }

    const items = cart.items.map((item) => ({
      product: item.product._id,
      name: item.product.name,
      price: item.product.price,
      qty: item.qty,
      image: item.product.images?.[0] || '',
    }))
    const total = items.reduce((sum, item) => sum + item.price * item.qty, 0)

    const order = await Order.create({
      user: req.user._id,
      items,
      shipping: { name, email, phone, address, message: message || '' },
      total,
    })

    cart.items = []
    await cart.save()

    try {
      await sendOrderNotification(order)
    } catch (emailErr) {
      console.error('Failed to send order notification email:', emailErr.message)
    }

    res.status(201).json(order)
  } catch (err) {
    next(err)
  }
})

router.get('/myorders', protect, async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 })
    res.json(orders)
  } catch (err) {
    next(err)
  }
})

router.get('/', protect, admin, async (req, res, next) => {
  try {
    const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 })
    res.json(orders)
  } catch (err) {
    next(err)
  }
})

router.get('/:id', protect, async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
    if (!order) return res.status(404).json({ message: 'Order not found' })

    if (String(order.user) !== String(req.user._id) && !req.user.isAdmin) {
      return res.status(403).json({ message: 'Not authorized to view this order' })
    }

    res.json(order)
  } catch (err) {
    next(err)
  }
})

router.put('/:id/status', protect, admin, async (req, res, next) => {
  try {
    const { status } = req.body
    const order = await Order.findById(req.params.id)
    if (!order) return res.status(404).json({ message: 'Order not found' })

    order.status = status
    await order.save()
    res.json(order)
  } catch (err) {
    next(err)
  }
})

export default router
