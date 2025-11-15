// // backend/fix_teacher_role.js

// const dotenv = require('dotenv');
// const mongoose = require('mongoose');
// const User = require('./models/UserModel'); 

// dotenv.config();

// const fixTeacherData = async () => {
//     // Database connection ko seed file se alag rakhte hain
//     try {
//         await mongoose.connect(process.env.MONGO_URI);
//         console.log('MongoDB connection SUCCESSFUL for fix script.');
//     } catch (error) {
//         console.error('DB Connection Failed:', error.message);
//         return;
//     }

//     try {
//         const teacherEmail = 'dileep@quizportal.com';
//         const newPassword = 'teacher123'; // Naya password set karte hain

//         // 1. Teacher ko find karein
//         let teacher = await User.findOne({ email: teacherEmail });

//         if (!teacher) {
//             console.log(`Teacher ${teacherEmail} not found. Creating new record...`);
//             // Agar user maujood nahi hai, to naya banao
//             teacher = new User({
//                 email: teacherEmail,
//                 name: 'Dileep Teacher',
//                 role: 'teacher',
//                 password: newPassword // Hashing 'save' hook se hogi
//             });
//         }

//         // 2. Role aur Password ko update karein
//         teacher.role = 'teacher';
//         teacher.password = newPassword; // UserModel ka 'pre' save hook isko hash kar dega
        
//         // 3. Force save (hashing hook chalao)
//         await teacher.save(); 

//         console.log(`\nTeacher (${teacher.email}) data successfully updated!`);
//         console.log(`Role: ${teacher.role}, Password is set to: ${newPassword}`);
        
//         mongoose.disconnect();
//     } catch (error) {
//         console.error('ERROR during data update:', error);
//     }
    
//     process.exit();
// };

// fixTeacherData();

// backend/fix_teacher_role.js - FINAL SCRIPT FOR ALL TEACHERS

const dotenv = require('dotenv');
const mongoose = require('mongoose');
const User = require('./models/UserModel'); 

dotenv.config();

// Sabhi Teachers jinhein humein fix karna hai
const TEACHER_ACCOUNTS = [
    { email: 'dileep@quizportal.com', name: 'Dileep', password: 'teacher123' },
    { email: 'irfan@quizportal.com', name: 'Irfan', password: 'teacher123' },
    { email: 'kirshan@quizportal.com', name: 'Kirshan', password: 'teacher123' },
    { email: 'chetan@quizportal.com', name: 'Chetan', password: 'teacher123' },
    { email: 'fehmida@quizportal.com', name: 'Fehmida', password: 'teacher123' },
    { email: 'inayat@quizportal.com', name: 'Inayat', password: 'teacher123' },
    { email: 'faizanadmin@gmail.com', name: 'Faizan Admin', password: '12345678' } // Admin ko bhi safe kar lete hain
];


const fixAllUserData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connection SUCCESSFUL for fix script.');
    } catch (error) {
        console.error('DB Connection Failed:', error.message);
        process.exit(1);
    }

    let successCount = 0;

    for (const data of TEACHER_ACCOUNTS) {
        try {
            let user = await User.findOne({ email: data.email });

            if (!user) {
                console.log(`\nUser ${data.email} not found. Creating new record...`);
                user = new User(data); // New user creation
            }
            
            // Role aur Password ko update karein
            user.role = (data.email.includes('admin') ? 'admin' : 'teacher'); 
            user.password = data.password; // Naya password set kiya
            
            // Force save
            await user.save(); 
            
            console.log(`-> SUCCESS: ${user.email} updated to role: ${user.role}`);
            successCount++;

        } catch (error) {
            console.error(`-> FAIL: Error updating ${data.email}: ${error.message}`);
        }
    }
    
    console.log(`\n\nFix script complete. Total users updated: ${successCount}`);
    mongoose.disconnect();
    process.exit();
};

fixAllUserData();