// backend/controllers/userController.js - FINAL COMPLETE CODE

const User = require('../models/UserModel');
const jwt = require('jsonwebtoken'); 

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// --- 1. STUDENT SIGNUP ---
const registerUser = async (req, res) => {
    const { name, rollNumber, email, department, semester, password } = req.body;
    try {
        const userExists = await User.findOne({ email });
        if (userExists) return res.status(400).json({ message: 'User pehle se registered hai.' });
        const rollNumberExists = await User.findOne({ rollNumber });
        if (rollNumberExists) return res.status(400).json({ message: 'Roll Number pehle se registered hai.' });

        const user = await User.create({ name, rollNumber, email, department, semester, password, role: 'student' });

        if (user) {
            res.status(201).json({ _id: user._id, name: user.name, email: user.email, role: user.role, token: generateToken(user._id) });
        } else {
            res.status(400).json({ message: 'Invalid user data received' });
        }
    } catch (error) {
        console.error("SIGNUP ERROR:", error.message);
        res.status(500).json({ message: 'Server error during registration.' });
    }
};

// --- 1.5. REGISTER TEACHER (NEW) ---
const registerTeacher = async (req, res) => {
    const { name, email, password } = req.body; 
    try {
        const userExists = await User.findOne({ email });
        if (userExists) { return res.status(400).json({ message: 'Yeh email pehle se registered hai.' }); }

        const teacher = await User.create({ name, email, password, role: 'teacher' });

        res.status(201).json({ message: 'Teacher successfully registered!', _id: teacher._id, name: teacher.name, email: teacher.email, role: teacher.role });

    } catch (error) {
        console.error("REGISTER_TEACHER_ERROR:", error.message);
        res.status(500).json({ message: 'Teacher registration mein galti hui.' });
    }
};

// --- 2. LOGIN (AUTH) ---
const authUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email }).select('+password'); 
        if (!user || !(await user.matchPassword(password))) { return res.status(401).json({ message: 'Invalid Email ya Password' }); }
        res.json({ _id: user._id, name: user.name, email: user.email, role: user.role, department: user.department, semester: user.semester, token: generateToken(user._id) });
    } catch (error) {
        console.error('SERVER CRASH IN authUser:', error); 
        res.status(500).json({ message: 'Server error while logging in.' }); 
    }
};

// --- 3. GET ALL USERS ---
const getAllUsers = async (req, res) => {
    const { role } = req.query; 
    try {
        let filter = {}; if (role) { filter.role = role; }
        const users = await User.find(filter).select('-password'); 
        res.status(200).json(users);
    } catch (error) {
        console.error("GET_ALL_USERS ERROR:", error);
        res.status(500).json({ message: 'Users data fetch karne mein galti hui.' });
    }
};

// --- 4. UPDATE USER ---
const updateUserDetails = async (req, res) => {
    const userId = req.params.id;
    const updates = req.body; 
    try {
        if (updates.password) { return res.status(400).json({ message: 'Password update ke liye alag route use karein.' }); }

        const user = await User.findByIdAndUpdate(userId, { $set: updates }, { new: true, runValidators: true }).select('-password');

        if (!user) { return res.status(404).json({ message: 'User nahi mila.' }); }

        res.status(200).json({ message: 'User successfully updated!', user });
    } catch (error) {
        console.error("UPDATE_USER_ERROR:", error);
        res.status(500).json({ message: 'User update karne mein galti hui.' });
    }
};

// --- 5. DELETE USER ---
const deleteUser = async (req, res) => {
    const userId = req.params.id;
    try {
        const result = await User.findByIdAndDelete(userId);
        if (!result) { return res.status(404).json({ message: 'User nahi mila.' }); }
        res.status(200).json({ message: 'User successfully deleted!' });
    } catch (error) {
        console.error("DELETE_USER_ERROR:", error);
        res.status(500).json({ message: 'User delete karne mein galti hui.' });
    }
};

// --- 6. GET USER COUNTS ---
const getUserCounts = async (req, res) => {
    try {
        const studentCount = await User.countDocuments({ role: 'student' });
        const teacherCount = await User.countDocuments({ role: 'teacher' });
        res.status(200).json({ students: studentCount, teachers: teacherCount });
    } catch (error) {
        console.error("GET_USER_COUNTS_ERROR:", error);
        res.status(500).json({ message: 'User counts fetch karne mein galti hui.' });
    }
};


// ZAROORI: Sirf ek baar export karna aur saare functions ko shamil karna!
module.exports = { 
    registerUser, 
    registerTeacher, // <--- Export kiya
    authUser,
    getAllUsers,
    updateUserDetails,
    deleteUser,
    getUserCounts
};