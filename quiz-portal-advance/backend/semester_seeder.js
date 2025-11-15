// backend/semester_seeder.js - FINAL COMPLETE SUBJECT DATA

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/UserModel'); 
const Subject = require('./models/SubjectModel');

// 1. Environment Variables Load Karein
dotenv.config();

// 2. Database Connection Function
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connection successful for Seeder.');
    } catch (error) {
        console.error('DB Connection Failed for Seeder:', error.message);
        process.exit(1);
    }
};

// --- FINAL SUBJECT DATA ARRAY ---
const subjectsData = [
    // ------------------------------------------------
    // 🖥️ BS Computer Science (8 Semesters)
    // ------------------------------------------------
    // Semester 1
    { subjectName: 'Introduction to ICT', department: 'Computer Science', semester: '1st Semester' },
    { subjectName: 'Programming Fundamentals', department: 'Computer Science', semester: '1st Semester' },
    { subjectName: 'Calculus & Analytic Geometry', department: 'Computer Science', semester: '1st Semester' },
    { subjectName: 'English Composition & Comprehension', department: 'Computer Science', semester: '1st Semester' },
    { subjectName: 'Islamic Studies / Ethics', department: 'Computer Science', semester: '1st Semester' },

    // Semester 2
    { subjectName: 'Object Oriented Programming', department: 'Computer Science', semester: '2nd Semester' },
    { subjectName: 'Digital Logic Design', department: 'Computer Science', semester: '2nd Semester' },
    { subjectName: 'Linear Algebra', department: 'Computer Science', semester: '2nd Semester' },
    { subjectName: 'Communication Skills', department: 'Computer Science', semester: '2nd Semester' },
    { subjectName: 'Pakistan Studies', department: 'Computer Science', semester: '2nd Semester' },

    // Semester 3
    { subjectName: 'Data Structures & Algorithms', department: 'Computer Science', semester: '3rd Semester' },
    { subjectName: 'Database Systems', department: 'Computer Science', semester: '3rd Semester' },
    { subjectName: 'Discrete Structures', department: 'Computer Science', semester: '3rd Semester' },
    { subjectName: 'Technical & Report Writing', department: 'Computer Science', semester: '3rd Semester' },
    { subjectName: 'Probability & Statistics', department: 'Computer Science', semester: '3rd Semester' },
    
    // Semester 4
    { subjectName: 'Operating Systems', department: 'Computer Science', semester: '4th Semester' },
    { subjectName: 'Computer Networks', department: 'Computer Science', semester: '4th Semester' },
    { subjectName: 'Software Engineering', department: 'Computer Science', semester: '4th Semester' },
    { subjectName: 'Numerical Computing', department: 'Computer Science', semester: '4th Semester' },
    { subjectName: 'Professional Ethics', department: 'Computer Science', semester: '4th Semester' },
    
    // Semester 5
    { subjectName: 'Web Engineering', department: 'Computer Science', semester: '5th Semester' },
    { subjectName: 'Theory of Automata', department: 'Computer Science', semester: '5th Semester' },
    { subjectName: 'Artificial Intelligence', department: 'Computer Science', semester: '5th Semester' },
    { subjectName: 'Design & Analysis of Algorithms', department: 'Computer Science', semester: '5th Semester' },
    { subjectName: 'Elective I (CS)', department: 'Computer Science', semester: '5th Semester' },

    // Semester 6
    { subjectName: 'Mobile App Development', department: 'Computer Science', semester: '6th Semester' },
    { subjectName: 'Computer Architecture', department: 'Computer Science', semester: '6th Semester' },
    { subjectName: 'Compiler Construction', department: 'Computer Science', semester: '6th Semester' },
    { subjectName: 'Elective II (CS)', department: 'Computer Science', semester: '6th Semester' },
    { subjectName: 'Research Methodology (CS)', department: 'Computer Science', semester: '6th Semester' },
    
    // Semester 7
    { subjectName: 'Data Science / Machine Learning', department: 'Computer Science', semester: '7th Semester' },
    { subjectName: 'Human Computer Interaction', department: 'Computer Science', semester: '7th Semester' },
    { subjectName: 'Information Security', department: 'Computer Science', semester: '7th Semester' },
    { subjectName: 'Final Year Project I (CS)', department: 'Computer Science', semester: '7th Semester' },
    { subjectName: 'Elective III (CS)', department: 'Computer Science', semester: '7th Semester' },
    
    // Semester 8
    { subjectName: 'Cloud Computing / Distributed Systems', department: 'Computer Science', semester: '8th Semester' },
    { subjectName: 'Professional Practices (CS)', department: 'Computer Science', semester: '8th Semester' },
    { subjectName: 'Entrepreneurship & Innovation (CS)', department: 'Computer Science', semester: '8th Semester' },
    { subjectName: 'Final Year Project II (CS)', department: 'Computer Science', semester: '8th Semester' },

    // ------------------------------------------------
    // 📚 BS English Language & Literature (8 Semesters)
    // ------------------------------------------------
    // Semester 1
    { subjectName: 'English Grammar & Composition', department: 'English', semester: '1st Semester' },
    { subjectName: 'Introduction to Literature (Prose & Poetry)', department: 'English', semester: '1st Semester' },
    { subjectName: 'History of English Literature I', department: 'English', semester: '1st Semester' },
    { subjectName: 'Islamic Studies (Eng)', department: 'English', semester: '1st Semester' },
    { subjectName: 'Introduction to Linguistics', department: 'English', semester: '1st Semester' },
    
    // Semester 2
    { subjectName: 'Phonetics & Phonology', department: 'English', semester: '2nd Semester' },
    { subjectName: 'Literary Forms & Genres', department: 'English', semester: '2nd Semester' },
    { subjectName: 'Reading & Writing Skills', department: 'English', semester: '2nd Semester' },
    { subjectName: 'Pakistan Studies (Eng)', department: 'English', semester: '2th Semester' },
    { subjectName: 'Introduction to Philosophy (Eng)', department: 'English', semester: '2th Semester' },

    // ------------------------------------------------
    // 💼 BS Financial Accounting (8 Semesters)
    // ------------------------------------------------
    // Semester 1
    { subjectName: 'Principles of Accounting I', department: 'Accounting', semester: '1st Semester' },
    { subjectName: 'Business Mathematics', department: 'Accounting', semester: '1st Semester' },
    { subjectName: 'Micro Economics (Acc)', department: 'Accounting', semester: '1st Semester' },
    { subjectName: 'English Communication (Acc)', department: 'Accounting', semester: '1st Semester' },
    { subjectName: 'Islamic Studies (Acc)', department: 'Accounting', semester: '1st Semester' },
    
    // Semester 2
    { subjectName: 'Principles of Accounting II', department: 'Accounting', semester: '2nd Semester' },
    { subjectName: 'Macro Economics (Acc)', department: 'Accounting', semester: '2nd Semester' },
    { subjectName: 'Business Statistics (Acc)', department: 'Accounting', semester: '2nd Semester' },
    { subjectName: 'Computer Applications in Business', department: 'Accounting', semester: '2nd Semester' },
    { subjectName: 'Pakistan Studies (Acc)', department: 'Accounting', semester: '2nd Semester' },
    
    // ------------------------------------------------
    // 🏢 BBA (Honours) (8 Semesters)
    // ------------------------------------------------
    // Semester 1
    { subjectName: 'Principles of Management', department: 'BBA', semester: '1st Semester' },
    { subjectName: 'Business Mathematics (BBA)', department: 'BBA', semester: '1st Semester' },
    { subjectName: 'English Communication (BBA)', department: 'BBA', semester: '1st Semester' },
    { subjectName: 'Computer Applications (BBA)', department: 'BBA', semester: '1st Semester' },
    { subjectName: 'Islamic Studies (BBA)', department: 'BBA', semester: '1st Semester' },
    
    // Semester 2
    { subjectName: 'Micro Economics (BBA)', department: 'BBA', semester: '2nd Semester' },
    { subjectName: 'Business Statistics (BBA)', department: 'BBA', semester: '2nd Semester' },
    { subjectName: 'Financial Accounting (BBA)', department: 'BBA', semester: '2nd Semester' },
    { subjectName: 'Pakistan Studies (BBA)', department: 'BBA', semester: '2nd Semester' },
    { subjectName: 'Business Communication (BBA)', department: 'BBA', semester: '2nd Semester' },
];
// --- FINAL SUBJECT DATA ARRAY END ---


const importData = async () => {
    await connectDB(); // Database se connect karo

    try {
        console.log('--- Starting Subject Data Import ---');

        // --- NEW: Subject Data Import ---
        await Subject.deleteMany(); 
        await Subject.insertMany(subjectsData);
        console.log('Subject Data Imported Successfully!');

        mongoose.disconnect();
        process.exit();
    } catch (error) {
        console.error(`Error importing data: ${error.message}`);
        mongoose.disconnect(); 
        process.exit(1);
    }
};

// Seeder script ko chalane ke liye command line argument check karna
if (process.argv[2] === '-i') {
    importData();
} else {
    // Ye line hamesha file ke aakhir mein honi chahiye
    // Taki Node.js ko pata chale ke code kahan se chalana hai.
    // Pehle humne isko do alag files mein banaya tha, lekin ab hum isko
    // User Seeder se alag chala rahe hain.
    console.log('Run with: node semester_seeder.js -i to import data.');
    process.exit();
}