
// const express = require('express');
// const dotenv = require('dotenv');
// const cors = require('cors');

// // --- Configuration & Utility Imports ---
// const connectDB = require('./config/db'); 

// // --- Route Imports (Ek hi baar!) ---
// const userRoutes = require('./routes/userRoutes');       // Login/Signup
// const subjectRoutes = require('./routes/subjectRoutes'); // Subjects List
// const questionRoutes = require('./routes/questionRoutes'); // Quiz Questions
// const quizRoutes = require('./routes/quizRoutes');
// // 1. Environment variables ko load karein
// dotenv.config(); 

// // 2. JWT Secret Key Check (Zaroori)
// if (!process.env.JWT_SECRET) {
//     console.error('FATAL: JWT_SECRET not defined in .env file!');
//     process.exit(1);
// }

// // 3. Database ko connect karein
// connectDB(); 

// const app = express();

// // 4. Middlewares 
// app.use(cors());                 // Frontend (React) ko access dene ke liye
// app.use(express.json());         // Incoming JSON data ko parse karne ke liye

// // 5. Routes ka istemaal
// app.use('/api/users', userRoutes);       // User routes
// app.use('/api/subjects', subjectRoutes); // Subject routes
// app.use('/api/questions', questionRoutes); // Question routes
// app.use('/api/subjects', subjectRoutes); 
// app.use('/api/quiz', quizRoutes);
// // 6. Basic Route (Server Health Check)
// app.get('/', (req, res) => {
//     res.send('Quiz Portal API is running successfully!');
// });

// // 7. Server ko start karein
// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//     console.log(`Server started on port ${PORT}`);
// });




// backend/server.js - FINAL COMPLETE CODE (All Routes Loaded Correctly)

const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

// --- Configuration & Utility Imports ---
const connectDB = require('./config/db'); 

// --- Route Imports (Sare Controllers ki files) ---
const userRoutes = require('./routes/userRoutes');       // Login/Signup, Admin/Teacher Management
const subjectRoutes = require('./routes/subjectRoutes'); // Subject Fetch, Assignment
// const quizRoutes = require('./routes/quizRoutes');       // Quiz Creation, Attempt, Results
const quizRoutes = require('./routes/quizRoutes');
// 1. Environment variables ko load karein
dotenv.config(); 

// 2. JWT Secret Key Check (Zaroori)
if (!process.env.JWT_SECRET) {
    console.error('FATAL: JWT_SECRET not defined in .env file!');
    process.exit(1);
}

// 3. Database ko connect karein
connectDB(); 

const app = express();

// 4. Middlewares 
app.use(cors());                 
app.use(express.json());         

// 5. Routes ka istemaal (Order Matter Karta Hai)
// In routes ko server.js ke main file mein load karna zaroori hai.
app.use('/api/users', userRoutes);      // /api/users/login, /api/users/all, /api/users/counts
app.use('/api/subjects', subjectRoutes); // /api/subjects/student, /api/subjects/teacher, /api/subjects/all
app.use('/api/quiz', quizRoutes);       // /api/quiz/create, /api/quiz/active, /api/quiz/counts/teacher

// 6. Basic Route (Server Health Check)
app.get('/', (req, res) => {
    res.send('Quiz Portal API is running successfully!');
});

// 7. Server ko start karein
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});