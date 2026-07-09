import express from 'express'
import User from '../models/User.js'
import { generateToken } from '../utils/generateToken.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

function userResponse(user) {
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
    isAdmin: user.isAdmin,
  }
}

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, phone, address } = req.body
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' })
    }

    const existing = await User.findOne({ email: email.toLowerCase() })
    if (existing) {
      return res.status(400).json({ message: 'An account with this email already exists' })
    }

    const user = await User.create({ name, email, password, phone, address })

    res.status(201).json({ ...userResponse(user), token: generateToken(user._id) })
  } catch (err) {
    console.log(err)
  }
})

export const matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password)
}

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' })
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password')
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    res.json({ ...userResponse(user), token: generateToken(user._id) })
  } catch (err) {
    next(err)
  }
})

router.get('/profile', protect, async (req, res) => {
  res.json(userResponse(req.user))
})

router.put('/profile', protect, async (req, res, next) => {
  try {
    const { name, phone, address, password } = req.body
    const user = await User.findById(req.user._id)

    if (name) user.name = name
    if (phone !== undefined) user.phone = phone
    if (address !== undefined) user.address = address
    if (password) user.password = password

    await user.save()
    res.json({ ...userResponse(user), token: generateToken(user._id) })
  } catch (err) {
    next(err)
  }
})

export default router
