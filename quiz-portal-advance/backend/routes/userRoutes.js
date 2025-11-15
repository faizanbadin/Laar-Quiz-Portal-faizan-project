// backend/routes/userRoutes.js - FINAL CLEAN CODE

const express = require('express');
const router = express.Router();
// NOTE: Saare functions import kiye
const { registerUser, authUser, getAllUsers, updateUserDetails, deleteUser, getUserCounts, registerTeacher } = require('../controllers/userController'); 

// 1. Student Registration
router.post('/signup', registerUser);

// 2. Login (for Student, Teacher, Admin)
router.post('/login', authUser);

// 3. Admin ke liye Teachers/Students list fetch karna
router.get('/all', getAllUsers); 

// 4. Admin ke liye Total Counts fetch karna (Overview Stats)
router.get('/counts', getUserCounts); 

// 5. Admin action: Naya teacher register karna (FINAL FIX)
router.post('/register-teacher', registerTeacher); 

// 6. User Management Routes
router.patch('/:id', updateUserDetails); 
router.delete('/:id', deleteUser);        

// ZAROORI: Sirf router object ko export karte hain
module.exports = router;