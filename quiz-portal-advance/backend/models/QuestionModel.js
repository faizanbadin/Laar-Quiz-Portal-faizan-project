// backend/models/QuestionModel.js

const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    questionText: {
        type: String,
        required: [true, 'Sawal zaroori hai'],
        unique: true
    },
    correctAnswer: {
        type: String,
        required: [true, 'Sahi jawab zaroori hai']
    },
    options: {
        type: [String],
        required: [true, 'Options zaroori hain'],
        validate: {
            validator: (arr) => arr.length === 4,
            message: 'Options 4 hone chahiye.'
        }
    },
    category: {
        type: String,
        default: 'General'
    }
}, { 
    timestamps: true 
});

const Question = mongoose.model('Question', questionSchema);

module.exports = Question;