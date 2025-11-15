// backend/routes/quizRoutes.js - FINAL COMPLETE CODE

const express = require('express');
const router = express.Router();
// NOTE: Saare functions import kiye
const { 
    createQuiz, 
    getActiveQuiz, 
    getQuizQuestions, 
    submitQuiz, 
    getStudentResults,
    getQuizCountsByTeacher,
    checkAttemptStatus 
} = require('../controllers/quizController');

// 1. Naya Quiz banana (Teacher action)
router.post('/create', createQuiz);

// 2. Active Quiz status check karna (for Student Dashboard)
router.get('/active', getActiveQuiz); 

// 3. Quiz Questions laana (Student Attempt Page)
router.get('/questions', getQuizQuestions);

// 4. Quiz submit karna (Student action)
router.post('/submit', submitQuiz);

// 5. Student ke Results History
router.get('/results/student', getStudentResults);

// 6. Teacher ke Quiz Counts
router.get('/counts/teacher', getQuizCountsByTeacher);

// 7. Check if Student has Attempted Quiz (FINAL FIX)
router.get('/check-attempt', checkAttemptStatus);

module.exports = router;