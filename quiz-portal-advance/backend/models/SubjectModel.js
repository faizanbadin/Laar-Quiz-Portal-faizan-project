// backend/models/SubjectModel.js

const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema({
    subjectName: {
        type: String,
        required: true,
        unique: true,
    },
    department: {
        type: String,
        required: true,
    },
    semester: {
        type: String, // Jaise '1st Semester', '2nd Semester'
        required: true,
    },
    // Subject ka owner (Teacher)
    assignedTeacher: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null, // Admin baad mein assign karega
    }
}, { timestamps: true });

const Subject = mongoose.model('Subject', subjectSchema);
module.exports = Subject;