import express from 'express'
import Review from '../models/Review.js'
import Product from '../models/Product.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

async function recomputeProductRating(productId) {
  const reviews = await Review.find({ product: productId })
  const numReviews = reviews.length
  const avgRating = numReviews
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / numReviews
    : 0

  await Product.findByIdAndUpdate(productId, {
    numReviews,
    avgRating: Math.round(avgRating * 10) / 10,
  })
}

router.get('/:productId', async (req, res, next) => {
  try {
    const reviews = await Review.find({ product: req.params.productId }).sort({ createdAt: -1 })
    res.json(reviews)
  } catch (err) {
    next(err)
  }
})

router.post('/:productId', protect, async (req, res, next) => {
  try {
    const { rating, comment } = req.body
    if (!rating || !comment) {
      return res.status(400).json({ message: 'rating and comment are required' })
    }

    const product = await Product.findById(req.params.productId)
    if (!product) return res.status(404).json({ message: 'Product not found' })

    const alreadyReviewed = await Review.findOne({
      product: req.params.productId,
      user: req.user._id,
    })
    if (alreadyReviewed) {
      return res.status(400).json({ message: 'You have already reviewed this product' })
    }

    const review = await Review.create({
      product: req.params.productId,
      user: req.user._id,
      name: req.user.name,
      rating,
      comment,
    })

    await recomputeProductRating(req.params.productId)

    res.status(201).json(review)
  } catch (err) {
    next(err)
  }
})

router.delete('/:reviewId', protect, async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.reviewId)
    if (!review) return res.status(404).json({ message: 'Review not found' })

    if (String(review.user) !== String(req.user._id) && !req.user.isAdmin) {
      return res.status(403).json({ message: 'Not authorized to delete this review' })
    }

    const productId = review.product
    await review.deleteOne()
    await recomputeProductRating(productId)

    res.json({ message: 'Review deleted' })
  } catch (err) {
    next(err)
  }
})

export default router
