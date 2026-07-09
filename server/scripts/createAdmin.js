import 'dotenv/config'
import mongoose from 'mongoose'
import User from '../models/User.js'

// Usage: node scripts/createAdmin.js "Owner Name" owner@example.com somePassword123
// If a user with that email already exists, it is promoted to admin instead.
async function run() {
  const [, , name, email, password] = process.argv

  if (!name || !email || !password) {
    console.error('Usage: node scripts/createAdmin.js "Name" email@example.com password')
    process.exit(1)
  }

  await mongoose.connect(process.env.MONGO_URI)

  let user = await User.findOne({ email: email.toLowerCase() })

  if (user) {
    user.isAdmin = true
    await user.save()
    console.log(`Existing user ${email} promoted to admin.`)
  } else {
    user = await User.create({ name, email, password, isAdmin: true })
    console.log(`Admin user created: ${email}`)
  }

  await mongoose.disconnect()
  process.exit(0)
}

run().catch((err) => {
  console.error('createAdmin failed:', err)
  process.exit(1)
})
