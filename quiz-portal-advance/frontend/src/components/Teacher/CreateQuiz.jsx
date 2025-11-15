
// // import React, { useState } from 'react';
// // import styled from 'styled-components';
// // import { useNavigate } from 'react-router-dom';

// // // --- STATIC DATA ---
// // const TEACHER_COURSES = [{ id: 101, name: "Database Systems" }, { id: 103, name: "Professional English" }];
// // const DURATION_OPTIONS = [15, 20, 30, 45, 60];

// // // --- Styled Components (Minimalist Dark Theme) ---
// // const FormLayout = styled.div`
// //   max-width: 900px;
// //   margin: 50px auto;
// //   padding: 40px;
// //   background: var(--color-card-bg);
// //   border-radius: var(--border-radius-lg);
// //   box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
// // `;

// // const FormHeader = styled.h1`
// //   color: var(--color-secondary);
// //   border-bottom: 2px solid var(--color-primary);
// //   padding-bottom: 15px;
// //   margin-bottom: 30px;
// // `;

// // const FormGroup = styled.div`
// //     margin-bottom: 20px;
// //     padding: 15px;
// //     background: var(--color-background);
// //     border-radius: 8px;
// // `;

// // const Input = styled.input`
// //     width: 100%;
// //     padding: 12px;
// //     margin-top: 5px;
// //     border: 1px solid #5d7c9a;
// //     background: var(--color-card-bg);
// //     color: var(--color-text-light);
// //     border-radius: 6px;
// //     transition: all 0.2s ease;
    
// //     &:focus {
// //         border: 1px solid var(--color-primary);
// //         box-shadow: 0 0 5px rgba(76, 175, 80, 0.5);
// //         outline: none;
// //     }
// // `;

// // const Select = styled.select`
// //     ${Input}
// //     width: auto; 
// //     min-width: 150px;
// //     display: inline-block;
// //     background-color: var(--color-background);
// // `;

// // const TextArea = styled.textarea`
// //     ${Input}
// //     height: 100px;
// //     resize: vertical;
// // `;

// // const ActionButton = styled.button`
// //   padding: 12px 25px;
// //   border: none;
// //   border-radius: 6px;
// //   font-weight: bold;
// //   cursor: pointer;
// //   margin-top: 20px;
// //   transition: all 0.2s ease;
  
// //   background: ${props => props.$secondary ? 'var(--color-secondary)' : 'var(--color-primary)'};
// //   color: white;

// //   &:hover {
// //     opacity: 0.9;
// //     transform: translateY(-1px);
// //   }
// // `;

// // // --- Question Editor Component ---
// // const QuestionEditor = ({ question, index, onChange, onRemove }) => (
// //     <FormGroup style={{ borderLeft: '3px solid var(--color-secondary)' }}>
// //         <h4 style={{ color: 'var(--color-secondary)', marginBottom: '10px' }}>Question {index + 1}</h4>
        
// //         {/* Question Text */}
// //         <Input 
// //             type="text" 
// //             placeholder="Question Text (e.g., What is React?)" 
// //             value={question.question}
// //             onChange={(e) => onChange(index, 'question', e.target.value)}
// //             required
// //         />
        
// //         <label style={{ display: 'block', marginTop: '10px', color: 'var(--color-text-light)' }}>Options (4 Required):</label>
        
// //         {/* Options */}
// //         {question.options.map((opt, optIndex) => (
// //             <Input
// //                 key={optIndex}
// //                 type="text"
// //                 placeholder={`Option ${optIndex + 1}`}
// //                 value={opt}
// //                 onChange={(e) => {
// //                     const newOptions = [...question.options];
// //                     newOptions[optIndex] = e.target.value;
// //                     onChange(index, 'options', newOptions);
// //                 }}
// //                 required
// //             />
// //         ))}

// //         {/* Correct Answer Selector */}
// //         <label style={{ display: 'block', marginTop: '15px', color: 'var(--color-primary)' }}>Correct Answer:</label>
// //         <Select
// //             value={question.correctOption}
// //             onChange={(e) => onChange(index, 'correctOption', e.target.value)}
// //             required
// //         >
// //             <option value="" disabled>Select Correct Option</option>
// //             {question.options.filter(opt => opt).map((opt, optIndex) => (
// //                 <option key={optIndex} value={opt}>{opt}</option>
// //             ))}
// //         </Select>
        
// //         <ActionButton 
// //             type="button" 
// //             onClick={() => onRemove(index)} 
// //             style={{ float: 'right', background: '#e74c3c', width: 'auto' }}
// //         >
// //             Remove Question
// //         </ActionButton>
// //     </FormGroup>
// // );

// // const CreateQuiz = () => {
// //     const navigate = useNavigate();
// //     const [quizData, setQuizData] = useState({
// //         courseId: TEACHER_COURSES[0]?.id || '',
// //         title: '',
// //         duration: 30, // Default 30 minutes
// //         instructions: 'Attempt all questions. Time limit is strict.',
// //         questions: [{ question: '', options: ['', '', '', ''], correctOption: '' }]
// //     });

// //     const handleQuizChange = (e) => {
// //         const { name, value } = e.target;
// //         setQuizData(prev => ({ ...prev, [name]: value }));
// //     };

// //     const handleQuestionChange = (index, field, value) => {
// //         const newQuestions = [...quizData.questions];
// //         newQuestions[index][field] = value;
// //         setQuizData(prev => ({ ...prev, questions: newQuestions }));
// //     };

// //     const handleAddQuestion = () => {
// //         setQuizData(prev => ({
// //             ...prev,
// //             questions: [...prev.questions, { question: '', options: ['', '', '', ''], correctOption: '' }]
// //         }));
// //     };

// //     const handleRemoveQuestion = (index) => {
// //         const newQuestions = quizData.questions.filter((_, i) => i !== index);
// //         setQuizData(prev => ({ ...prev, questions: newQuestions }));
// //     };

// //     const handleSubmitQuiz = (e) => {
// //         e.preventDefault();
        
// //         // Final Validation (check all options are filled)
// //         const isValid = quizData.questions.every(q => 
// //             q.question && q.options.filter(o => o).length === 4 && q.correctOption
// //         );

// //         if (!isValid) {
// //             alert("Har Sawal ko theek tarah se bharein (4 Options aur Correct Answer zaroori hai).");
// //             return;
// //         }

// //         console.log("Quiz Submitted to Spring Boot:", quizData);
// //         // 💡 API CALL: POST to /api/teacher/quiz/create
// //         alert("Quiz Successfully Created and Saved!");
// //         navigate('/teacher/dashboard'); // Submit ke baad teacher dashboard par wapas
// //     };

// //     return (
// //         <FormLayout>
// //             <FormHeader>Create New Quiz Test 📝</FormHeader>

// //             <form onSubmit={handleSubmitQuiz}>
// //                 {/* --- 1. QUIZ DETAILS --- */}
// //                 <FormGroup>
// //                     <label style={{ display: 'block', marginBottom: '5px' }}>Course Selection:</label>
// //                     <Select name="courseId" value={quizData.courseId} onChange={handleQuizChange} required>
// //                         {TEACHER_COURSES.map(course => (
// //                             <option key={course.id} value={course.id}>{course.name}</option>
// //                         ))}
// //                     </Select>
                    
// //                     <label style={{ display: 'block', marginTop: '15px' }}>Quiz Title:</label>
// //                     <Input type="text" name="title" placeholder="Quiz Title (e.g., Midterm Chapter 5)" value={quizData.title} onChange={handleQuizChange} required />
                    
// //                     <label style={{ display: 'block', marginTop: '15px' }}>Duration (Minutes):</label>
// //                     <Select name="duration" value={quizData.duration} onChange={handleQuizChange} required style={{ width: '100%' }}>
// //                         {DURATION_OPTIONS.map(min => (
// //                             <option key={min} value={min}>{min} Minutes</option>
// //                         ))}
// //                     </Select>

// //                     <label style={{ display: 'block', marginTop: '15px' }}>Instructions/Description:</label>
// //                     <TextArea name="instructions" placeholder="Detailed instructions for students..." value={quizData.instructions} onChange={handleQuizChange} required />
// //                 </FormGroup>

// //                 {/* --- 2. QUESTION EDITOR --- */}
// //                 <h3 style={{ color: 'var(--color-primary)', margin: '30px 0 15px' }}>Questions List ({quizData.questions.length})</h3>
                
// //                 {quizData.questions.map((q, index) => (
// //                     <QuestionEditor
// //                         key={index}
// //                         index={index}
// //                         question={q}
// //                         onChange={handleQuestionChange}
// //                         onRemove={handleRemoveQuestion}
// //                     />
// //                 ))}

// //                 {/* --- 3. ADD QUESTION BUTTON --- */}
// //                 <ActionButton type="button" $secondary={true} onClick={handleAddQuestion} style={{ width: '100%', marginBottom: '30px' }}>
// //                     + Add Next Question
// //                 </ActionButton>
                
// //                 {/* --- 4. FINAL SUBMIT --- */}
// //                 <ActionButton type="submit">
// //                     SUBMIT & ACTIVATE QUIZ
// //                 </ActionButton>
// //             </form>
// //         </FormLayout>
// //     );
// // };

// // export default CreateQuiz;




// // frontend/src/components/Teacher/CreateQuiz.jsx - FINAL LIVE CODE

// import React, { useState, useEffect } from 'react'; // useEffect import kiya
// import styled from 'styled-components';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';

// // --- API Endpoints ---
// const SUBJECTS_API = 'http://localhost:5000/api/subjects/teacher';
// const QUIZ_API = 'http://localhost:5000/api/quiz/create'; 

// // --- STATIC DATA ---
// const DURATION_OPTIONS = [15, 20, 30, 45, 60];

// // --- Styled Components (Same as before) ---
// // ... (Styled Components ka code same rahega) ...

// const CreateQuiz = () => {
//     const navigate = useNavigate();
//     const [teacherInfo, setTeacherInfo] = useState(null);
//     const [teacherCourses, setTeacherCourses] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);

//     const [quizData, setQuizData] = useState({
//         // Default courseId ko null rakhte hain jab tak data load nahi hota
//         courseId: '', 
//         title: '',
//         duration: 30, 
//         instructions: 'Attempt all questions. Time limit is strict.',
//         questions: [{ question: '', options: ['', '', '', ''], correctOption: '' }]
//     });

//     // --- LIVE COURSE FETCHING ---
//     useEffect(() => {
//         const localUserInfo = localStorage.getItem('userInfo');
//         if (!localUserInfo) return navigate('/login');

//         const user = JSON.parse(localUserInfo);
//         const teacherId = user._id; 
//         setTeacherInfo(user);

//         const fetchCourses = async () => {
//             try {
//                 const response = await axios.get(`${SUBJECTS_API}?teacherId=${teacherId}`);
//                 const courses = response.data;
                
//                 setTeacherCourses(courses);
//                 setLoading(false);
                
//                 // First course ko default set karo
//                 if (courses.length > 0) {
//                     setQuizData(prev => ({ ...prev, subjectId: courses[0]._id }));
//                 }

//             } catch (err) {
//                 console.error("Courses Fetch Error:", err);
//                 setError("Assigned courses load nahi ho sake.");
//                 setLoading(false);
//             }
//         };

//         fetchCourses();
//     }, [navigate]);

//     // --- FORM HANDLERS ---
//     const handleQuizChange = (e) => {
//         const { name, value } = e.target;
//         setQuizData(prev => ({ ...prev, [name]: value }));
//     };

//     const handleQuestionChange = (index, field, value) => {
//         const newQuestions = [...quizData.questions];
//         newQuestions[index][field] = value;
//         setQuizData(prev => ({ ...prev, questions: newQuestions }));
//     };

//     const handleAddQuestion = () => {
//         setQuizData(prev => ({
//             ...prev,
//             questions: [...prev.questions, { question: '', options: ['', '', '', ''], correctOption: '' }]
//         }));
//     };

//     const handleRemoveQuestion = (index) => {
//         const newQuestions = quizData.questions.filter((_, i) => i !== index);
//         setQuizData(prev => ({ ...prev, questions: newQuestions }));
//     };

//     const handleSubmitQuiz = async (e) => {
//         e.preventDefault();
        
//         // Validation
//         const isValid = quizData.questions.every(q => 
//             q.question && q.options.filter(o => o).length === 4 && q.correctOption
//         );

//         if (!isValid) {
//             alert("Har Sawal ko theek tarah se bharein (4 Options aur Correct Answer zaroori hai).");
//             return;
//         }
        
//         try {
//             // API CALL: POST to /api/quiz/create
//             const payload = {
//                 subjectId: quizData.subjectId,
//                 title: quizData.title,
//                 duration: quizData.duration,
//                 instructions: quizData.instructions,
//                 questions: quizData.questions,
//                 createdBy: teacherInfo._id, // Teacher ID yahan se jaa rahi hai
//             };

//             await axios.post(QUIZ_API, payload);

//             alert("Quiz Successfully Created and Saved!");
//             navigate('/teacher/dashboard'); 
//         } catch (err) {
//             const errorMessage = err.response && err.response.data && err.response.data.message
//                 ? err.response.data.message
//                 : 'Quiz create karne mein galti hui.';
//             setError(errorMessage);
//             alert(`Error: ${errorMessage}`);
//         }
//     };

//     if (loading) return <FormLayout><h2 style={{ color: 'var(--color-secondary)' }}>Loading Courses...</h2></FormLayout>;
//     if (error) return <FormLayout><h2 style={{ color: '#e74c3c' }}>Error: {error}</h2></FormLayout>;
//     if (teacherCourses.length === 0) return <FormLayout><h2 style={{ color: 'orange' }}>Admin ne abhi tak koi course assign nahi kiya hai.</h2></FormLayout>;

//     return (
//         <FormLayout>
//             <FormHeader>Create New Quiz Test 📝</FormHeader>

//             <form onSubmit={handleSubmitQuiz}>
//                 {/* --- 1. QUIZ DETAILS --- */}
//                 <FormGroup>
//                     <label style={{ display: 'block', marginBottom: '5px' }}>Course Selection:</label>
//                     {/* Course list LIVE data se aayegi */}
//                     <Select name="subjectId" value={quizData.subjectId} onChange={handleQuizChange} required>
//                         {teacherCourses.map(course => (
//                             // course._id aur course.subjectName use kiya
//                             <option key={course._id} value={course._id}>{course.subjectName}</option>
//                         ))}
//                     </Select>
                    
//                     <label style={{ display: 'block', marginTop: '15px' }}>Quiz Title:</label>
//                     <Input type="text" name="title" placeholder="Quiz Title (e.g., Midterm Chapter 5)" value={quizData.title} onChange={handleQuizChange} required />
                    
//                     <label style={{ display: 'block', marginTop: '15px' }}>Duration (Minutes):</label>
//                     <Select name="duration" value={quizData.duration} onChange={handleQuizChange} required style={{ width: '100%' }}>
//                         {DURATION_OPTIONS.map(min => (
//                             <option key={min} value={min}>{min} Minutes</option>
//                         ))}
//                     </Select>

//                     <label style={{ display: 'block', marginTop: '15px' }}>Instructions/Description:</label>
//                     <TextArea name="instructions" placeholder="Detailed instructions for students..." value={quizData.instructions} onChange={handleQuizChange} required />
//                 </FormGroup>

//                 {/* --- 2. QUESTION EDITOR --- */}
//                 <h3 style={{ color: 'var(--color-primary)', margin: '30px 0 15px' }}>Questions List ({quizData.questions.length})</h3>
                
//                 {quizData.questions.map((q, index) => (
//                     <QuestionEditor
//                         key={index}
//                         index={index}
//                         question={q}
//                         onChange={handleQuestionChange}
//                         onRemove={handleRemoveQuestion}
//                     />
//                 ))}

//                 {/* --- 3. ADD QUESTION BUTTON --- */}
//                 <ActionButton type="button" $secondary={true} onClick={handleAddQuestion} style={{ width: '100%', marginBottom: '30px' }}>
//                     + Add Next Question
//                 </ActionButton>
                
//                 {/* --- 4. FINAL SUBMIT --- */}
//                 <ActionButton type="submit" style={{ width: '100%' }}>
//                     SUBMIT & ACTIVATE QUIZ
//                 </ActionButton>
//             </form>
//         </FormLayout>
//     );
// };

// // QuestionEditor component ko file ke shuru mein ya yahan define karein (Agar yeh missing tha to error aayega)
// const QuestionEditor = ({ question, index, onChange, onRemove }) => (
//     <FormGroup style={{ borderLeft: '3px solid var(--color-secondary)' }}>
//         <h4 style={{ color: 'var(--color-secondary)', marginBottom: '10px' }}>Question {index + 1}</h4>
        
//         {/* Question Text */}
//         <Input 
//             type="text" 
//             placeholder="Question Text (e.g., What is React?)" 
//             value={question.question}
//             onChange={(e) => onChange(index, 'question', e.target.value)}
//             required
//         />
        
//         <label style={{ display: 'block', marginTop: '10px', color: 'var(--color-text-light)' }}>Options (4 Required):</label>
        
//         {/* Options */}
//         {question.options.map((opt, optIndex) => (
//             <Input
//                 key={optIndex}
//                 type="text"
//                 placeholder={`Option ${optIndex + 1}`}
//                 value={opt}
//                 onChange={(e) => {
//                     const newOptions = [...question.options];
//                     newOptions[optIndex] = e.target.value;
//                     onChange(index, 'options', newOptions);
//                 }}
//                 required
//             />
//         ))}

//         {/* Correct Answer Selector */}
//         <label style={{ display: 'block', marginTop: '15px', color: 'var(--color-primary)' }}>Correct Answer:</label>
//         <Select
//             value={question.correctOption}
//             onChange={(e) => onChange(index, 'correctOption', e.target.value)}
//             required
//         >
//             <option value="" disabled>Select Correct Option</option>
//             {question.options.filter(opt => opt).map((opt, optIndex) => (
//                 <option key={optIndex} value={opt}>{opt}</option>
//             ))}
//         </Select>
        
//         <ActionButton 
//             type="button" 
//             onClick={() => onRemove(index)} 
//             style={{ float: 'right', background: '#e74c3c', width: 'auto' }}
//         >
//             Remove Question
//         </ActionButton>
//     </FormGroup>
// );

// export default CreateQuiz;

// frontend/src/components/Teacher/CreateQuiz.jsx - FINAL LIVE API CODE

import React, { useState, useEffect } from 'react'; 
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

// --- API Endpoints ---
const SUBJECTS_API = 'http://localhost:5000/api/subjects/teacher';
const QUIZ_API = 'http://localhost:5000/api/quiz/create'; 

// --- STATIC DATA ---
const DURATION_OPTIONS = [15, 20, 30, 45, 60];

// --- Styled Components ---
const FormLayout = styled.div`
    max-width: 900px;
    margin: 50px auto;
    padding: 40px;
    background: var(--color-card-bg);
    border-radius: var(--border-radius-lg);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
`;

const FormHeader = styled.h1`
    color: var(--color-secondary);
    border-bottom: 2px solid var(--color-primary);
    padding-bottom: 15px;
    margin-bottom: 30px;
`;

const FormGroup = styled.div`
    margin-bottom: 20px;
    padding: 15px;
    background: var(--color-background);
    border-radius: 8px;
`;

const Input = styled.input`
    width: 100%;
    padding: 12px;
    margin-top: 5px;
    border: 1px solid #5d7c9a;
    background: var(--color-card-bg);
    color: var(--color-text-light);
    border-radius: 6px;
    transition: all 0.2s ease;
    
    &:focus {
        border: 1px solid var(--color-primary);
        box-shadow: 0 0 5px rgba(76, 175, 80, 0.5);
        outline: none;
    }
`;

const Select = styled.select`
    ${Input}
    width: auto; 
    min-width: 150px;
    display: inline-block;
    background-color: var(--color-background);
`;

const TextArea = styled.textarea`
    ${Input}
    height: 100px;
    resize: vertical;
`;

const ActionButton = styled.button`
    padding: 12px 25px;
    border: none;
    border-radius: 6px;
    font-weight: bold;
    cursor: pointer;
    margin-top: 20px;
    transition: all 0.2s ease;
    
    background: ${props => props.$secondary ? 'var(--color-secondary)' : 'var(--color-primary)'};
    color: white;

    &:hover {
        opacity: 0.9;
        transform: translateY(-1px);
    }
`;

// --- Question Editor Component ---
const QuestionEditor = ({ question, index, onChange, onRemove }) => (
    <FormGroup style={{ borderLeft: '3px solid var(--color-secondary)' }}>
        <h4 style={{ color: 'var(--color-secondary)', marginBottom: '10px' }}>Question {index + 1}</h4>
        
        {/* Question Text */}
        <Input 
            type="text" 
            placeholder="Question Text (e.g., What is React?)" 
            value={question.question}
            onChange={(e) => onChange(index, 'question', e.target.value)}
            required
        />
        
        <label style={{ display: 'block', marginTop: '10px', color: 'var(--color-text-light)' }}>Options (4 Required):</label>
        
        {/* Options */}
        {question.options.map((opt, optIndex) => (
            <Input
                key={optIndex}
                type="text"
                placeholder={`Option ${optIndex + 1}`}
                value={opt}
                onChange={(e) => {
                    const newOptions = [...question.options];
                    newOptions[optIndex] = e.target.value;
                    onChange(index, 'options', newOptions);
                }}
                required
            />
        ))}

        {/* Correct Answer Selector */}
        <label style={{ display: 'block', marginTop: '15px', color: 'var(--color-primary)' }}>Correct Answer:</label>
        <Select
            value={question.correctOption}
            onChange={(e) => onChange(index, 'correctOption', e.target.value)}
            required
        >
            <option value="" disabled>Select Correct Option</option>
            {question.options.filter(opt => opt).map((opt, optIndex) => (
                <option key={optIndex} value={opt}>{opt}</option>
            ))}
        </Select>
        
        <ActionButton 
            type="button" 
            onClick={() => onRemove(index)} 
            style={{ float: 'right', background: '#e74c3c', width: 'auto' }}
        >
            Remove Question
        </ActionButton>
    </FormGroup>
);

const CreateQuiz = () => {
    const navigate = useNavigate();
    const [teacherInfo, setTeacherInfo] = useState(null);
    const [teacherCourses, setTeacherCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [quizData, setQuizData] = useState({
        subjectId: '', 
        title: '',
        duration: 30, 
        instructions: 'Attempt all questions. Time limit is strict.',
        questions: [{ question: '', options: ['', '', '', ''], correctOption: '' }]
    });

    // --- LIVE COURSE FETCHING ---
    useEffect(() => {
        const localUserInfo = localStorage.getItem('userInfo');
        if (!localUserInfo) return navigate('/login');

        const user = JSON.parse(localUserInfo);
        const teacherId = user._id; 
        setTeacherInfo(user);

        const fetchCourses = async () => {
            try {
                // Fetching courses assigned by Admin
                const response = await axios.get(`${SUBJECTS_API}?teacherId=${teacherId}`);
                const courses = response.data;
                
                setTeacherCourses(courses);
                setLoading(false);
                
                // First course ko default set karo
                if (courses.length > 0) {
                    setQuizData(prev => ({ ...prev, subjectId: courses[0]._id }));
                }

            } catch (err) {
                console.error("Courses Fetch Error:", err);
                setError("Assigned courses load nahi ho sake.");
                setLoading(false);
            }
        };

        fetchCourses();
    }, [navigate]);

    // --- FORM HANDLERS ---
    const handleQuizChange = (e) => {
        const { name, value } = e.target;
        setQuizData(prev => ({ ...prev, [name]: value }));
    };

    const handleQuestionChange = (index, field, value) => {
        const newQuestions = [...quizData.questions];
        newQuestions[index][field] = value;
        setQuizData(prev => ({ ...prev, questions: newQuestions }));
    };

    const handleAddQuestion = () => {
        setQuizData(prev => ({
            ...prev,
            questions: [...prev.questions, { question: '', options: ['', '', '', ''], correctOption: '' }]
        }));
    };

    const handleRemoveQuestion = (index) => {
        const newQuestions = quizData.questions.filter((_, i) => i !== index);
        setQuizData(prev => ({ ...prev, questions: newQuestions }));
    };

    const handleSubmitQuiz = async (e) => {
        e.preventDefault();
        setError(null);
        
        // Final Validation (check all options are filled)
        const isValid = quizData.questions.every(q => 
            q.question && q.options.filter(o => o).length === 4 && q.correctOption
        );

        if (!isValid) {
            setError("Har Sawal ko theek tarah se bharein (4 Options aur Correct Answer zaroori hai).");
            return;
        }
        
        try {
            // API CALL: POST to /api/quiz/create
            const payload = {
                subjectId: quizData.subjectId,
                title: quizData.title,
                duration: parseInt(quizData.duration), // Duration ko Number mein convert kiya
                instructions: quizData.instructions,
                questions: quizData.questions,
                createdBy: teacherInfo._id, // Teacher ID yahan se jaa rahi hai
            };

            await axios.post(QUIZ_API, payload);

            alert("Quiz Successfully Created and Saved!");
            navigate('/teacher/dashboard'); 
        } catch (err) {
            const errorMessage = err.response && err.response.data && err.response.data.message
                ? err.response.data.message
                : 'Quiz create karne mein galti hui.';
            setError(errorMessage);
            alert(`Error: ${errorMessage}`);
        }
    };

    if (loading) return <FormLayout><h2 style={{ color: 'var(--color-secondary)' }}>Loading Courses...</h2></FormLayout>;
    if (error) return <FormLayout><h2 style={{ color: '#e74c3c' }}>Error: {error}</h2></FormLayout>;
    if (teacherCourses.length === 0) return <FormLayout><h2 style={{ color: 'orange' }}>Admin ne abhi tak koi course assign nahi kiya hai.</h2></FormLayout>;

    return (
        <FormLayout>
            <FormHeader>Create New Quiz Test 📝</FormHeader>
            {error && <p style={{ color: '#e74c3c', fontWeight: 'bold', marginBottom: '15px' }}>{error}</p>}


            <form onSubmit={handleSubmitQuiz}>
                {/* --- 1. QUIZ DETAILS --- */}
                <FormGroup>
                    <label style={{ display: 'block', marginBottom: '5px' }}>Course Selection:</label>
                    <Select name="subjectId" value={quizData.subjectId} onChange={handleQuizChange} required>
                        {teacherCourses.map(course => (
                            <option key={course._id} value={course._id}>{course.subjectName}</option>
                        ))}
                    </Select>
                    
                    <label style={{ display: 'block', marginTop: '15px' }}>Quiz Title:</label>
                    <Input type="text" name="title" placeholder="Quiz Title (e.g., Midterm Chapter 5)" value={quizData.title} onChange={handleQuizChange} required />
                    
                    <label style={{ display: 'block', marginTop: '15px' }}>Duration (Minutes):</label>
                    <Select name="duration" value={quizData.duration} onChange={handleQuizChange} required style={{ width: '100%' }}>
                        {DURATION_OPTIONS.map(min => (
                            <option key={min} value={min}>{min} Minutes</option>
                        ))}
                    </Select>

                    <label style={{ display: 'block', marginTop: '15px' }}>Instructions/Description:</label>
                    <TextArea name="instructions" placeholder="Detailed instructions for students..." value={quizData.instructions} onChange={handleQuizChange} required />
                </FormGroup>

                {/* --- 2. QUESTION EDITOR --- */}
                <h3 style={{ color: 'var(--color-primary)', margin: '30px 0 15px' }}>Questions List ({quizData.questions.length})</h3>
                
                {quizData.questions.map((q, index) => (
                    <QuestionEditor
                        key={index}
                        index={index}
                        question={q}
                        onChange={handleQuestionChange}
                        onRemove={handleRemoveQuestion}
                    />
                ))}

                {/* --- 3. ADD QUESTION BUTTON --- */}
                <ActionButton type="button" $secondary={true} onClick={handleAddQuestion} style={{ width: '100%', marginBottom: '30px' }}>
                    + Add Next Question
                </ActionButton>
                
                {/* --- 4. FINAL SUBMIT --- */}
                <ActionButton type="submit" style={{ width: '100%' }}>
                    SUBMIT & ACTIVATE QUIZ
                </ActionButton>
            </form>
        </FormLayout>
    );
};

// QuestionEditor component ko file ke shuru mein ya yahan define karein
const QuestionEditor1 = ({ question, index, onChange, onRemove }) => (
    <FormGroup style={{ borderLeft: '3px solid var(--color-secondary)' }}>
        <h4 style={{ color: 'var(--color-secondary)', marginBottom: '10px' }}>Question {index + 1}</h4>
        
        {/* Question Text */}
        <Input 
            type="text" 
            placeholder="Question Text (e.g., What is React?)" 
            value={question.question}
            onChange={(e) => onChange(index, 'question', e.target.value)}
            required
        />
        
        <label style={{ display: 'block', marginTop: '10px', color: 'var(--color-text-light)' }}>Options (4 Required):</label>
        
        {/* Options */}
        {question.options.map((opt, optIndex) => (
            <Input
                key={optIndex}
                type="text"
                placeholder={`Option ${optIndex + 1}`}
                value={opt}
                onChange={(e) => {
                    const newOptions = [...question.options];
                    newOptions[optIndex] = e.target.value;
                    onChange(index, 'options', newOptions);
                }}
                required
            />
        ))}

        {/* Correct Answer Selector */}
        <label style={{ display: 'block', marginTop: '15px', color: 'var(--color-primary)' }}>Correct Answer:</label>
        <Select
            value={question.correctOption}
            onChange={(e) => onChange(index, 'correctOption', e.target.value)}
            required
        >
            <option value="" disabled>Select Correct Option</option>
            {question.options.filter(opt => opt).map((opt, optIndex) => (
                <option key={optIndex} value={opt}>{opt}</option>
            ))}
        </Select>
        
        <ActionButton 
            type="button" 
            onClick={() => onRemove(index)} 
            style={{ float: 'right', background: '#e74c3c', width: 'auto' }}
        >
            Remove Question
        </ActionButton>
    </FormGroup>
);

export default CreateQuiz;