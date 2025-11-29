const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')
const User = require('../models/User')

// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { userId, password } = req.body
        if (!userId || !password) return res.status(400).json({ message: 'userId and password are required' })

        const user = await User.findOne({ userId })
        if (!user) return res.status(400).json({ message: 'Invalid credentials' })

        const isMatch = await user.matchPassword(password)
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' })

        const payload = { id: user._id, userId: user.userId, role: user.role }
        const token = jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: process.env.JWT_EXPIRE || '7d' })

        return res.json({ token, user: { id: user._id, userId: user.userId, role: user.role, name: user.name } })

    } catch (err) {
        console.error('Login error', err)
        return res.status(500).json({ message: 'Server error' })
    }
})

// GET /api/auth/logout
// For stateless JWT we just respond with success — client should delete token
router.get('/logout', (req, res) => {
    return res.json({ message: 'Logged out' })
})

// Middleware to verify JWT token
function verifyToken(req, res, next) {
    const authHeader = req.headers.authorization || req.headers.Authorization
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'No token provided' })
    }
    const token = authHeader.split(' ')[1]
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret')
        req.user = decoded
        next()
    } catch (err) {
        return res.status(401).json({ message: 'Token is invalid or expired' })
    }
}

// GET /api/auth/profile
// Returns user profile (protected)
router.get('/profile', verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password')
        if (!user) return res.status(404).json({ message: 'User not found' })
        return res.json({ user })
    } catch (err) {
        console.error('Profile error', err)
        return res.status(500).json({ message: 'Server error' })
    }
})

// POST /api/auth/generate-roll-number
// Generate and store roll number if not already generated
router.post('/generate-roll-number', verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
        if (!user) return res.status(404).json({ message: 'User not found' })

        // If roll number already exists, return it
        if (user.rollNumber) {
            return res.json({ rollNumber: user.rollNumber })
        }

        // Generate new roll number
        // Use first 4 digits of userId (padded with 0s if needed)
        const userPrefix = user.userId.toString().padStart(4, '0').slice(0, 4)
        // Generate 8 random digits for the rest
        const randomPart = Math.floor(Math.random() * 100000000).toString().padStart(8, '0')
        const rollNumber = userPrefix + randomPart

        // Store roll number in database
        user.rollNumber = rollNumber
        await user.save()

        return res.json({ rollNumber })
    } catch (err) {
        console.error('Generate roll number error', err)
        return res.status(500).json({ message: 'Server error' })
    }
})

module.exports = router
