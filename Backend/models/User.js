const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const UserSchema = new mongoose.Schema({
    userId: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: 'user' },
    name: { type: String },
    rollNumber: { type: String, default: null },
    paymentDetails: {
        paymentStatus: { type: String, enum: ['verified', 'pending', 'failed'], default: 'pending' },
        paymentDate: { type: Date },
        paymentId: { type: String },
        amount: { type: Number },
    },
    paymentDetailsStatus: {
        paymentCompleted: { type: Boolean, default: false },
    },
}, { timestamps: true })

// Hash password before saving (if modified)
UserSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next()
    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password, salt)
    next()
})

// Convenience method to compare password (supports hashed or plain fallback)
UserSchema.methods.matchPassword = async function (enteredPassword) {
    try {
        const isMatch = await bcrypt.compare(enteredPassword, this.password)
        if (isMatch) return true
    } catch (err) {
        // ignore
    }
    // Fallback: some DBs may have stored plain text (not recommended) — allow equality check
    return enteredPassword === this.password
}

module.exports = mongoose.model('User', UserSchema)
