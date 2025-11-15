// // backend/seeder.js

// const mongoose = require('mongoose');
// const dotenv = require('dotenv');
// const User = require('./models/UserModel'); 
// const connectDB = require('./config/db');

// dotenv.config();
// connectDB(); // Database se connect karein

// const adminUser = {
//     name: 'Faizan Admin',
//     email: 'faizanadmin@gmail.com',
//     password: '12345678', // Password UserModel middleware se hash ho jayega
//     role: 'admin',
// };

// const teacherUsers = [
//     { name: 'Dileep', email: 'dileep@quizportal.com', password: '12344321', role: 'teacher' },
//     { name: 'Irfan', email: 'irfan@quizportal.com', password: '12344321', role: 'teacher' },
//     { name: 'Kirshan', email: 'kirshan@quizportal.com', password: '12344321', role: 'teacher' },
//     { name: 'Chetan', email: 'chetan@quizportal.com', password: '12344321', role: 'teacher' },
//     { name: 'Fehmida', email: 'fehmida@quizportal.com', password: '12344321', role: 'teacher' },
//     { name: 'Inayat', email: 'inayat@quizportal.com', password: '12344321', role: 'teacher' },
// ];

// const importData = async () => {
//     try {
//         await User.deleteMany({ role: { $in: ['admin', 'teacher'] } }); // Purane teachers/admins ko delete karein
        
//         await User.create(adminUser);
//         await User.insertMany(teacherUsers);

//         console.log('Admin and Teacher Data Imported!');
//         process.exit();
//     } catch (error) {
//         console.error(`Error importing data: ${error.message}`);
//         process.exit(1);
//     }
// };

// // Seeder script ko chalane ke liye:
// // Node.js file ko run karte waqt, hum yeh command use karte hain:
// // node seeder.js -i   (i for import)
// if (process.argv[2] === '-i') {
//     importData();
// } else {
//     console.log('Run with: node seeder.js -i to import data.');
//     process.exit();
// }

// backend/seeder.js - FINAL CODE CHECK

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/UserModel'); 
const connectDB = require('./config/db');

dotenv.config();
connectDB(); 

const adminUser = {
    name: 'Faizan Admin',
    email: 'faizanadmin@gmail.com',
    password: '12345678',
    role: 'admin', // <-- Yeh zaroori hai!
};

const teacherUsers = [
    { name: 'Dileep', email: 'dileep@gmail.com', password: '12345678', role: 'teacher' }, // <-- Yeh zaroori hai!
    { name: 'Irfan', email: 'irfan@quizportal.com', password: '12344321', role: 'teacher' },
    { name: 'Kirshan', email: 'kirshan@quizportal.com', password: '12344321', role: 'teacher' },
    { name: 'Chetan', email: 'chetan@quizportal.com', password: '12344321', role: 'teacher' },
    { name: 'Fehmida', email: 'fehmida@quizportal.com', password: '12344321', role: 'teacher' },
    { name: 'Inayat', email: 'inayat@quizportal.com', password: '12344321', role: 'teacher' },
];

const importData = async () => {
    try {
        // Purane Admin aur Teachers ko delete karein
        await User.deleteMany({ role: { $in: ['admin', 'teacher'] } }); 
        
        // Naye Admin aur Teachers ko create karein
        await User.create(adminUser);
        await User.insertMany(teacherUsers);

        console.log('Admin and Teacher Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`Error importing data: ${error.message}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-i') {
    importData();
} else {
    console.log('Run with: node seeder.js -i to import data.');
    process.exit();
}