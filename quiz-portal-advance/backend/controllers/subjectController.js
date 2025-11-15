

// // const Subject = require('../models/SubjectModel');

// // // ----- 1. Get Student's Subjects (GET) -----
// // const getStudentSubjects = async (req, res) => {
// //     const { department, semester } = req.query;

// //     try {
// //         if (!department || !semester) {
// //             return res.status(400).json({ message: 'Department aur Semester zaroori hai.' });
// //         }

// //         const subjects = await Subject.find({ department, semester })
// //             .populate('assignedTeacher', 'name email'); 

// //         res.status(200).json(subjects);

// //     } catch (error) {
// //         console.error("GET_STUDENT_SUBJECTS ERROR:", error);
// //         res.status(500).json({ 
// //             message: 'Subjects fetch karne mein galti hui.', 
// //             error: error.message 
// //         });
// //     }
// // };

// // // ----- 2. All Subjects (Admin view ke liye) -----
// // const getAllSubjects = async (req, res) => {
// //     try {
// //         const subjects = await Subject.find({})
// //             .populate('assignedTeacher', 'name email');

// //         res.status(200).json(subjects);
// //     } catch (error) {
// //         console.error("GET_ALL_SUBJECTS ERROR:", error);
// //         res.status(500).json({ message: 'Subjects fetch nahi ho sake.' });
// //     }
// // };

// // // ----- 3. Assign Teacher to Subject (POST) -----
// // const assignTeacherToSubject = async (req, res) => {
// //     const { subjectId, teacherId } = req.body;

// //     // NOTE: Yahan Admin Role Check (Authorization) aayega, abhi skip kiya hai

// //     try {
// //         if (!subjectId || !teacherId) {
// //             return res.status(400).json({ message: 'Subject ID aur Teacher ID zaroori hain.' });
// //         }

// //         // Subject ko find karke update karein
// //         const subject = await Subject.findByIdAndUpdate(
// //             subjectId,
// //             { assignedTeacher: teacherId }, // Update karna
// //             { new: true, runValidators: true } // Updated document return karo
// //         ).populate('assignedTeacher', 'name email'); // Updated teacher ka name bhi laao

// //         if (!subject) {
// //             return res.status(404).json({ message: 'Subject nahi mila.' });
// //         }

// //         res.status(200).json({
// //             message: 'Teacher successfully assigned to subject!',
// //             subject,
// //         });

// //     } catch (error) {
// //         console.error("ASSIGNMENT ERROR:", error);
// //         res.status(500).json({ message: 'Teacher assign karne mein galti hui.' });
// //     }
// // };

// // // ZAROORI: Exports mein naya function add kiya
// // module.exports = { getStudentSubjects, getAllSubjects, assignTeacherToSubject };

// // backend/routes/subjectRoutes.js - FINAL COMPLETE CODE
// // backend/controllers/subjectController.js - FINAL CLEAN CODE (Controller logic only)

// const Subject = require('../models/SubjectModel');

// // ----- 1. Get Student's Subjects (GET) -----
// const getStudentSubjects = async (req, res) => {
//     const { department, semester } = req.query;
//     try {
//         if (!department || !semester) {
//             return res.status(400).json({ message: 'Department aur Semester zaroori hai.' });
//         }
//         const subjects = await Subject.find({ department, semester })
//             .populate('assignedTeacher', 'name email'); 
//         res.status(200).json(subjects);
//     } catch (error) {
//         console.error("GET_STUDENT_SUBJECTS ERROR:", error);
//         res.status(500).json({ 
//             message: 'Subjects fetch karne mein galti hui.', 
//             error: error.message 
//         });
//     }
// };

// // ----- 2. All Subjects (Admin view ke liye) -----
// const getAllSubjects = async (req, res) => {
//     try {
//         const subjects = await Subject.find({})
//             .populate('assignedTeacher', 'name email');
//         res.status(200).json(subjects);
//     } catch (error) {
//         console.error("GET_ALL_SUBJECTS ERROR:", error);
//         res.status(500).json({ message: 'Subjects fetch nahi ho sake.' });
//     }
// };

// // ----- 3. Assign Teacher to Subject (POST) -----
// const assignTeacherToSubject = async (req, res) => {
//     const { subjectId, teacherId } = req.body;
//     try {
//         if (!subjectId || !teacherId) {
//             return res.status(400).json({ message: 'Subject ID aur Teacher ID zaroori hain.' });
//         }
//         const subject = await Subject.findByIdAndUpdate(
//             subjectId,
//             { assignedTeacher: teacherId }, 
//             { new: true, runValidators: true }
//         ).populate('assignedTeacher', 'name email'); 

//         if (!subject) {
//             return res.status(404).json({ message: 'Subject nahi mila.' });
//         }

//         res.status(200).json({
//             message: 'Teacher successfully assigned to subject!',
//             subject,
//         });

//     } catch (error) {
//         console.error("ASSIGNMENT ERROR:", error);
//         res.status(500).json({ message: 'Teacher assign karne mein galti hui.' });
//     }
// };

// // ----- 4. Get Subject Count (GET) - For Overview Tab -----
// const getSubjectCount = async (req, res) => {
//     try {
//         const count = await Subject.countDocuments({});
//         res.status(200).json({ courses: count });
//     } catch (error) {
//         console.error("GET_SUBJECT_COUNT_ERROR:", error);
//         res.status(500).json({ message: 'Subject count fetch karne mein galti hui.' });
//     }
// };

// // backend/controllers/subjectController.js (Naya function add karein)

// // ... (existing functions ke neeche) ...

// // ----- 5. Get Teacher's Assigned Subjects (GET) -----
// const getTeacherSubjects = async (req, res) => {
//     // NOTE: Teacher ID ko JWT token se nikalna chahiye (Abhi dummy ID use karte hain)
//     // Filhaal hum query se ID lenge taaki test ho sake: ?teacherId=...
//     const { teacherId } = req.query;

//     try {
//         if (!teacherId) {
//             return res.status(401).json({ message: 'Authorization error: Teacher ID missing.' });
//         }
        
//         // Subjects fetch karna jahan assignedTeacher ki ID match ho
//         const subjects = await Subject.find({ assignedTeacher: teacherId });

//         res.status(200).json(subjects);

//     } catch (error) {
//         console.error("GET_TEACHER_SUBJECTS_ERROR:", error);
//         res.status(500).json({ message: 'Teacher ke courses fetch karne mein galti hui.' });
//     }
// };

// // ...
// module.exports = { getStudentSubjects, getAllSubjects, assignTeacherToSubject, getSubjectCount, getTeacherSubjects };
// // ZAROORI: Sirf ek baar export karna aur saare functions ko shamil karna!
// module.exports = { getStudentSubjects, getAllSubjects, assignTeacherToSubject, getSubjectCount };


// backend/controllers/subjectController.js - FINAL COMPLETE CODE

const Subject = require('../models/SubjectModel');

// ----- 1. Get Student's Subjects (GET) -----
const getStudentSubjects = async (req, res) => {
    const { department, semester } = req.query;
    try {
        if (!department || !semester) {
            return res.status(400).json({ message: 'Department aur Semester zaroori hai.' });
        }
        const subjects = await Subject.find({ department, semester })
            .populate('assignedTeacher', 'name email'); 
        res.status(200).json(subjects);
    } catch (error) {
        console.error("GET_STUDENT_SUBJECTS ERROR:", error);
        res.status(500).json({ 
            message: 'Subjects fetch karne mein galti hui.', 
            error: error.message 
        });
    }
};

// ----- 2. All Subjects (Admin view ke liye) -----
const getAllSubjects = async (req, res) => {
    try {
        const subjects = await Subject.find({})
            .populate('assignedTeacher', 'name email');
        res.status(200).json(subjects);
    } catch (error) {
        console.error("GET_ALL_SUBJECTS ERROR:", error);
        res.status(500).json({ message: 'Subjects fetch nahi ho sake.' });
    }
};

// ----- 3. Assign Teacher to Subject (POST) -----
const assignTeacherToSubject = async (req, res) => {
    const { subjectId, teacherId } = req.body;
    try {
        if (!subjectId || !teacherId) {
            return res.status(400).json({ message: 'Subject ID aur Teacher ID zaroori hain.' });
        }
        const subject = await Subject.findByIdAndUpdate(
            subjectId,
            { assignedTeacher: teacherId }, 
            { new: true, runValidators: true }
        ).populate('assignedTeacher', 'name email'); 

        if (!subject) {
            return res.status(404).json({ message: 'Subject nahi mila.' });
        }

        res.status(200).json({
            message: 'Teacher successfully assigned to subject!',
            subject,
        });

    } catch (error) {
        console.error("ASSIGNMENT ERROR:", error);
        res.status(500).json({ message: 'Teacher assign karne mein galti hui.' });
    }
};

// ----- 4. Get Subject Count (GET) - For Overview Tab -----
const getSubjectCount = async (req, res) => {
    try {
        const count = await Subject.countDocuments({});
        res.status(200).json({ courses: count });
    } catch (error) {
        console.error("GET_SUBJECT_COUNT_ERROR:", error);
        res.status(500).json({ message: 'Subject count fetch karne mein galti hui.' });
    }
};

// ----- 5. Get Teacher's Assigned Subjects (GET) -----
const getTeacherSubjects = async (req, res) => {
    const { teacherId } = req.query;

    try {
        if (!teacherId) {
            return res.status(401).json({ message: 'Authorization error: Teacher ID missing.' });
        }
        
        const subjects = await Subject.find({ assignedTeacher: teacherId });

        res.status(200).json(subjects);

    } catch (error) {
        console.error("GET_TEACHER_SUBJECTS_ERROR:", error);
        res.status(500).json({ message: 'Teacher ke courses fetch karne mein galti hui.' });
    }
};


// ZAROORI: Sirf ek baar export karna aur saare functions ko shamil karna!
module.exports = { getStudentSubjects, getAllSubjects, assignTeacherToSubject, getSubjectCount, getTeacherSubjects };