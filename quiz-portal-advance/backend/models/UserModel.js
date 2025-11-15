// backend/models/UserModel.js - FINAL FIX CODE

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs'); // <--- Zaroori Import

const userSchema = new mongoose.Schema({
    // Sabke liye zaroori fields
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
        select: false, // Default roop se password fetch nahi hoga
    },
    role: {
        type: String,
        enum: ['student', 'teacher', 'admin'],
        default: 'student', 
    },
    // Sirf Students ke liye zaroori fields
    rollNumber: {
        type: String,
        unique: true,
        sparse: true, 
    },
    department: {
        type: String,
    },
    semester: {
        type: String,
    },
}, { 
    timestamps: true 
});

// Middleware: Password ko save hone se pehle hash karna
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) {
        return next();
    }
    // Password hash ho raha hai
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

// Instance Method: Login mein password compare karne ke liye
userSchema.methods.matchPassword = async function(enteredPassword) {
    // Yeh function database se fetch kiye gaye password ko compare karta hai
    // kyunki humne controller mein .select('+password') use kiya tha
    // isliye this.password available hona chahiye.
    // Agar user ke paas password nahi hai, to yeh false dega.
    return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);

module.exports = User;