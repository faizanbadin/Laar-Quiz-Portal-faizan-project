// backend/config/db.js

const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connection SUCCESSFUL');
    } catch (error) {
        // Yahan changes kiye hain!
        console.error('############################################');
        console.error('FATAL: MongoDB connection FAILED!');
        // Poora error object print karein
        console.error('Error Details:', error); 
        console.error('############################################');
        
        // Error ke baad server ko band kar deta hai
        process.exit(1); 
    }
}

module.exports = connectDB;