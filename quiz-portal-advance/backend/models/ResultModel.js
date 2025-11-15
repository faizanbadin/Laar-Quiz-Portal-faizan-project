// backend/models/ResultModel.js - FINAL CODE

const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
    quiz: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz', required: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true },
    score: { type: Number, required: true }, // Kitne sawaal sahi hue
    totalQuestions: { type: Number, required: true },
    timeTaken: { type: Number }, // Minutes mein time liya
    attemptDate: { type: Date, default: Date.now },
    // Yahan student ke answers bhi store kiye ja sakte hain
}, { timestamps: true });

const Result = mongoose.model('Result', resultSchema);
module.exports = Result;