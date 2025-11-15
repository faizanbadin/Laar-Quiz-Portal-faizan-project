// backend/controllers/quizController.js - FINAL COMPLETE CODE (All Functions)

const mongoose = require('mongoose'); 
const Quiz = require('../models/QuizModel');
const Result = require('../models/ResultModel'); 

// ----- 1. Create Quiz (POST) -----
const createQuiz = async (req, res) => {
    const { subjectId, title, duration, instructions, questions, createdBy } = req.body; 
    try {
        const isValid = questions.every(q => q.question && q.options.length === 4 && q.correctOption);
        if (!isValid) return res.status(400).json({ message: 'Har sawaal ko theek tarah se bharein (4 Options aur Sahi Jawab zaroori hai).' });
        
        await Quiz.updateMany({ subject: subjectId, isActive: true }, { $set: { isActive: false } });
        
        const newQuiz = await Quiz.create({ subject: subjectId, title, duration, instructions, questions: questions.map(q => ({ questionText: q.question, options: q.options, correctAnswer: q.correctOption })), createdBy: createdBy, isActive: true });

        res.status(201).json({ message: 'Quiz successfully created and activated!', quiz: newQuiz });
    } catch (error) {
        console.error("CREATE_QUIZ_ERROR:", error);
        res.status(500).json({ message: 'Quiz create karne mein galti hui.', error: error.message });
    }
};

// ----- 2. Get Active Quiz by Subject (GET) -----
const getActiveQuiz = async (req, res) => {
    const { subjectId } = req.query; 
    try {
        if (!subjectId) return res.status(400).json({ message: 'Subject ID zaroori hai.' });
        const activeQuiz = await Quiz.findOne({ subject: subjectId, isActive: true }).select('title duration instructions subject _id'); 
        if (!activeQuiz) return res.status(404).json({ message: 'Koi active quiz nahi mila.' });
        res.status(200).json(activeQuiz);
    } catch (error) {
        console.error("GET_ACTIVE_QUIZ_ERROR:", error);
        res.status(500).json({ message: 'Active quiz fetch karne mein galti hui.' });
    }
};

// ----- 3. Get Quiz Questions for Attempt (GET) -----
const getQuizQuestions = async (req, res) => {
    const { quizId } = req.query; 
    try {
        if (!quizId) return res.status(400).json({ message: 'Quiz ID zaroori hai.' });
        const quiz = await Quiz.findById(quizId).select('title duration instructions questions');
        if (!quiz) return res.status(404).json({ message: 'Quiz nahi mila.' });
        
        const quizForStudent = { _id: quiz._id, title: quiz.title, duration: quiz.duration, instructions: quiz.instructions, questions: quiz.questions.map(q => ({ questionText: q.questionText, options: q.options, _id: q._id })) };
        res.status(200).json(quizForStudent);
    } catch (error) {
        console.error("GET_QUIZ_QUESTIONS_ERROR:", error);
        res.status(500).json({ message: 'Quiz questions fetch karne mein galti hui.' });
    }
};

// ----- 4. Submit Quiz (POST) -----
const submitQuiz = async (req, res) => {
    const { quizId, studentId, timeTaken, answers } = req.body; 
    try {
        const quiz = await Quiz.findById(quizId);
        if (!quiz) return res.status(404).json({ message: 'Quiz Not Found' });

        let correctAnswers = 0;
        quiz.questions.forEach((q, index) => {
            const studentAnswer = answers[index].answer;
            if (studentAnswer && studentAnswer === q.correctAnswer) { correctAnswers++; }
        });

        const result = await Result.create({ quiz: quizId, student: studentId, subject: quiz.subject, score: correctAnswers, totalQuestions: quiz.questions.length, timeTaken: timeTaken, });

        res.status(201).json({ message: 'Quiz successfully submitted!', score: correctAnswers, total: quiz.questions.length, time: timeTaken, resultId: result._id, });

    } catch (error) {
        console.error("SUBMIT_QUIZ_ERROR:", error);
        res.status(500).json({ message: 'Result save karne mein galti hui.', error: error.message });
    }
};

// ----- 5. Get Student's Results History (GET) -----
const getStudentResults = async (req, res) => {
    const { studentId } = req.query; 
    try {
        if (!studentId) return res.status(400).json({ message: 'Student ID zaroori hai.' });
        const results = await Result.find({ student: studentId }).populate('quiz', 'title duration').populate('subject', 'subjectName department').sort({ attemptDate: -1 });
        res.status(200).json(results);
    } catch (error) {
        console.error("GET_STUDENT_RESULTS_ERROR:", error);
        res.status(500).json({ message: 'Results history fetch karne mein galti hui.' });
    }
};

// ----- 6. Get Quiz Count by Teacher (GET) -----
const getQuizCountsByTeacher = async (req, res) => {
    const { teacherId } = req.query; 
    try {
        if (!teacherId) return res.status(400).json({ message: 'Teacher ID zaroori hai.' });
        
        const counts = await Quiz.aggregate([
            { $match: { createdBy: new mongoose.Types.ObjectId(teacherId) } }, 
            { $group: { _id: '$subject', totalQuizzes: { $sum: 1 }, activeQuizId: { $max: { $cond: ['$isActive', '$_id', null] } } } }
        ]);
        res.status(200).json(counts);
    } catch (error) {
        console.error("GET_QUIZ_COUNTS_ERROR:", error);
        res.status(500).json({ message: 'Quiz counts fetch karne mein galti hui.', error: error.message });
    }
};

// ----- 7. Check if Student has Attempted Quiz (GET) - FINAL FIX -----
const checkAttemptStatus = async (req, res) => {
    const { quizId, studentId } = req.query; 

    try {
        if (!quizId || !studentId) { return res.status(400).json({ message: 'Quiz ID aur Student ID zaroori hain.' }); }
        
        const attempted = await Result.findOne({ quiz: quizId, student: studentId }).select('_id'); 

        res.status(200).json({ hasAttempted: !!attempted });

    } catch (error) {
        console.error("CHECK_ATTEMPT_STATUS_ERROR:", error);
        res.status(500).json({ message: 'Attempt status check karne mein galti hui.' });
    }
};


module.exports = { createQuiz, getActiveQuiz, getQuizQuestions, submitQuiz, getStudentResults, getQuizCountsByTeacher, checkAttemptStatus };