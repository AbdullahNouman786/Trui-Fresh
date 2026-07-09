import express from 'express'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import Product from '../models/Product.js'
import Review from '../models/Review.js'
import { protect, admin } from '../middleware/auth.js'
import { upload } from '../middleware/upload.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const uploadsDir = path.join(__dirname, '..', 'uploads')

const router = express.Router()

// GET /api/products?search=&category=&page=&limit=
router.get('/', async (req, res, next) => {
  try {
    const { search, category, page = 1, limit = 12 } = req.query
    const query = {}

    if (search) {
      query.$text = { $search: search }
    }
    if (category) {
      query.category = category
    }

    const pageNum = Math.max(1, Number(page) || 1)
    const limitNum = Math.min(48, Math.max(1, Number(limit) || 12))

    const [products, total, categories] = await Promise.all([
      Product.find(query)
        .sort({ createdAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum),
      Product.countDocuments(query),
      Product.distinct('category'),
    ])

    res.json({
      products,
      page: pageNum,
      pages: Math.ceil(total / limitNum) || 1,
      total,
      categories,
    })
  } catch (err) {
    next(err)
  }
})

router.get('/:id', async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json(product)
  } catch (err) {
    next(err)
  }
})

router.get('/:id/related', async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found' })

    const related = await Product.find({
      category: product.category,
      _id: { $ne: product._id },
    }).limit(4)

    res.json(related)
  } catch (err) {
    next(err)
  }
})

router.post('/', protect, admin, upload.array('images', 6), async (req, res, next) => {
  try {
    const { name, description, price, category, stock, ingredients } = req.body
    if (!name || !description || !price || !category) {
      return res.status(400).json({ message: 'name, description, price and category are required' })
    }

    const images = (req.files || []).map((file) => `/uploads/${file.filename}`)

    const product = await Product.create({
      name,
      description,
      price,
      category,
      stock: stock || 0,
      ingredients: ingredients || '',
      images,
    })

    res.status(201).json(product)
  } catch (err) {
    next(err)
  }
})

router.put('/:id', protect, admin, upload.array('images', 6), async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found' })

    const { name, description, price, category, stock, ingredients, existingImages } = req.body

    if (name !== undefined) product.name = name
    if (description !== undefined) product.description = description
    if (price !== undefined) product.price = price
    if (category !== undefined) product.category = category
    if (stock !== undefined) product.stock = stock
    if (ingredients !== undefined) product.ingredients = ingredients

    // Frontend sends the list of previously-uploaded images it wants to keep;
    // anything removed is deleted from disk. New uploads are appended.
    let keptImages = product.images
    if (existingImages !== undefined) {
      keptImages = Array.isArray(existingImages) ? existingImages : [existingImages]
      const removed = product.images.filter((img) => !keptImages.includes(img))
      removed.forEach((img) => {
        const filePath = path.join(uploadsDir, path.basename(img))
        fs.unlink(filePath, () => {})
      })
    }

    const newImages = (req.files || []).map((file) => `/uploads/${file.filename}`)
    product.images = [...keptImages, ...newImages]

    await product.save()
    res.json(product)
  } catch (err) {
    next(err)
  }
})

router.delete('/:id', protect, admin, async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found' })

    product.images.forEach((img) => {
      const filePath = path.join(uploadsDir, path.basename(img))
      fs.unlink(filePath, () => {})
    })

    await Review.deleteMany({ product: product._id })
    await product.deleteOne()

    res.json({ message: 'Product deleted' })
  } catch (err) {
    next(err)
  }
})

export default router
