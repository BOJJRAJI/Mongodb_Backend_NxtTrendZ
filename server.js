const express = require('express')
const dotenv = require('dotenv')
const mongoose = require('mongoose')
const cors = require('cors')

dotenv.config()

const userRoutes = require('./routes/userRoutes')
const productRoutes = require('./routes/productRoutes')
const cartRoutes = require('./routes/cartRoutes')

const app = express()

const PORT = process.env.PORT || 3000

// CORS configuration
app.use(
  cors({
    origin: [
      'http://localhost:3000',
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
)

// Middleware
app.use(express.json())

// API routes
app.use('/users', userRoutes)
app.use('/products', productRoutes)
app.use('/cart', cartRoutes)

// Home route
app.get('/', (req, res) => {
  res.status(200).send('NxtTrendZ Backend is running')
})

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => {
    console.log('MongoDB connected successfully')

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server started and running on port ${PORT}`)
    })
  })
  .catch(error => {
    console.log('MongoDB connection error:', error)
    process.exit(1)
  })
