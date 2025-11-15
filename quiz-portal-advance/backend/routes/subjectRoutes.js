// backend/routes/subjectRoutes.js - FINAL COMPLETE CODE

const express = require('express');
const router = express.Router();
const { getStudentSubjects, getAllSubjects, assignTeacherToSubject, getSubjectCount, getTeacherSubjects } = require('../controllers/subjectController'); 

// 1. Student ke liye filtered subjects
router.get('/student', getStudentSubjects); 

// 2. Admin ke liye saare subjects
router.get('/all', getAllSubjects); 

// 3. Subject Assignment (Admin action)
router.post('/assign', assignTeacherToSubject); 

// 4. Admin ke liye Total Courses Count fetch karna (Overview Stats)
router.get('/counts', getSubjectCount); 

// 5. Teacher ke Assigned Subjects (FIXED ROUTE)
router.get('/teacher', getTeacherSubjects); // <--- Ab yeh route kaam karega

module.exports = router;