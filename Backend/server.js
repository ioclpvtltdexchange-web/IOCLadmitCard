const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()

const app = express()

// Connect Database
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err))

// Init Middleware
app.use(cors({ origin: process.env.CLIENT_URL || true, credentials: true }))

// Increase payload size limit for file uploads
app.use(express.json({ limit: '50mb' }))
app.use(express.urlencoded({ limit: '50mb', extended: true }))

// Mount auth routes
app.use('/api/auth', require('./routes/auth'))

// Test API route
app.get('/api/test', (req, res) => {
    res.json({ message: 'API is working' })
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => console.log(`Server started on port ${PORT}`))
