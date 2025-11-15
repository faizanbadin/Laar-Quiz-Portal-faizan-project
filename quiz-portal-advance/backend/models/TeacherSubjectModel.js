// backend/models/TeacherSubjectModel.js

const mongoose = require('mongoose');

const teacherSubjectSchema = new mongoose.Schema({
    teacher: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    subject: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Subject',
        required: true,
    },
    // Taki ek teacher ko ek subject do baar assign na ho
    unique: {
        type: String,
        unique: true,
        select: false,
    }
}, { timestamps: true });

// Pre-save hook to create a unique key
teacherSubjectSchema.pre('save', function(next) {
    this.unique = `${this.teacher}-${this.subject}`;
    next();
});

const TeacherSubject = mongoose.model('TeacherSubject', teacherSubjectSchema);
module.exports = TeacherSubject;