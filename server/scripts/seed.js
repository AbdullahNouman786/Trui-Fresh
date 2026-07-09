import 'dotenv/config'
import mongoose from 'mongoose'
import Product from '../models/Product.js'

const sampleProducts = [
  {
    name: 'Lavender Dream Bar',
    description:
      'A calming cold-process bar infused with French lavender buds and lavender essential oil. Gentle enough for daily use, with a soft, creamy lather.',
    price: 8.5,
    category: 'Relaxing',
    images: [],
    stock: 40,
    ingredients: 'Olive oil, coconut oil, shea butter, lavender essential oil, dried lavender buds',
  },
  {
    name: 'Charcoal Detox Bar',
    description:
      'Activated charcoal and tea tree oil team up to draw out impurities and leave skin feeling refreshed. Great for oily or combination skin.',
    price: 9,
    category: 'Detox',
    images: [],
    stock: 35,
    ingredients: 'Coconut oil, activated charcoal, tea tree essential oil, castor oil',
  },
  {
    name: 'Citrus Sunrise Bar',
    description:
      'A bright, energizing blend of orange, lemon, and grapefruit essential oils to kick-start your morning routine.',
    price: 8,
    category: 'Energizing',
    images: [],
    stock: 50,
    ingredients: 'Palm-free vegetable oils, orange peel, lemon essential oil, grapefruit essential oil',
  },
  {
    name: 'Oatmeal Honey Soother',
    description:
      'Colloidal oatmeal and raw honey combine for a soothing, moisturizing bar perfect for sensitive or dry skin.',
    price: 9.5,
    category: 'Sensitive Skin',
    images: [],
    stock: 30,
    ingredients: 'Colloidal oatmeal, raw honey, shea butter, oat milk',
  },
  {
    name: 'Eucalyptus Mint Wake-Up',
    description:
      'A cooling, invigorating bar with eucalyptus and peppermint essential oils to clear the senses in the shower.',
    price: 8.5,
    category: 'Energizing',
    images: [],
    stock: 45,
    ingredients: 'Eucalyptus essential oil, peppermint essential oil, spirulina, coconut oil',
  },
  {
    name: 'Rose Clay Facial Bar',
    description:
      'French rose clay gently cleanses and tones without stripping natural oils. Finished with a hint of rose geranium.',
    price: 10,
    category: 'Facial',
    images: [],
    stock: 25,
    ingredients: 'French rose clay, rose geranium essential oil, avocado oil, shea butter',
  },
]

async function run() {
  await mongoose.connect(process.env.MONGO_URI)
  console.log('Connected to MongoDB, seeding products...')

  await Product.deleteMany({})
  await Product.insertMany(sampleProducts)

  console.log(`Seeded ${sampleProducts.length} products.`)
  await mongoose.disconnect()
  process.exit(0)
}

run().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
