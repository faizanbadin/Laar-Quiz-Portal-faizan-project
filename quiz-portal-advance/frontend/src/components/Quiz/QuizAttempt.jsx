// // frontend/src/components/Quiz/QuizAttempt.jsx - FINAL LIVE CODE (DUMMY DATA REMOVED)

// import React, { useState, useEffect, useRef } from 'react';
// import styled from 'styled-components';
// import { useNavigate, useLocation, Navigate } from 'react-router-dom';
// import axios from 'axios';

// const API_FETCH_QUIZ_QUESTIONS = 'http://localhost:5000/api/quiz/questions'; 
// const API_SUBMIT = 'http://localhost:5000/api/quiz/submit';

// // --- Styled Components for Quiz Form, Timer, etc. ---
// const QuizContainer = styled.div`
//     max-width: 900px;
//     margin: 50px auto;
//     padding: 40px;
//     background: var(--color-card-bg);
//     border-radius: var(--border-radius-lg);
//     box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
//     color: var(--color-text-light);
// `;

// const TimerDisplay = styled.div`
//     position: sticky;
//     top: 10px;
//     background: #c0392b; 
//     color: white;
//     padding: 10px 20px;
//     border-radius: 8px;
//     font-size: 1.5em;
//     font-weight: bold;
//     text-align: center;
//     margin-bottom: 25px;
//     box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4);
// `;

// const QuestionCard = styled.div`
//     background: var(--color-background);
//     padding: 25px;
//     margin-bottom: 20px;
//     border-radius: 8px;
//     border-left: 5px solid var(--color-primary);

//     h4 {
//         color: var(--color-secondary);
//         margin-top: 0;
//     }
// `;

// const OptionLabel = styled.label`
//     display: block;
//     background: var(--color-card-bg);
//     padding: 12px;
//     margin: 8px 0;
//     border-radius: 6px;
//     cursor: pointer;
//     border: 2px solid ${props => props.$isSelected ? 'var(--color-primary)' : 'transparent'};
//     transition: all 0.2s;

//     &:hover {
//         background: #34495e;
//     }

//     input {
//         margin-right: 10px;
//         accent-color: var(--color-primary);
//     }
// `;

// const SubmitButton = styled.button`
//     background: var(--color-secondary);
//     color: white;
//     padding: 15px 30px;
//     border: none;
//     border-radius: 8px;
//     font-weight: bold;
//     font-size: 1.1em;
//     width: 100%;
//     margin-top: 30px;
//     cursor: pointer;
//     transition: background 0.2s;
//     &:hover {
//         background: var(--color-primary);
//     }
// `;

// const QuizAttempt = ({ onQuizComplete }) => {
//     const navigate = useNavigate();
//     const location = useLocation();
//     const { quizId, courseName, duration, title } = location.state || {};
    
//     const [quiz, setQuiz] = useState(null);
//     const [answers, setAnswers] = useState([]);
//     const [timeLeft, setTimeLeft] = useState(0);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const timerRef = useRef(null);
    
//     const studentInfo = JSON.parse(localStorage.getItem('userInfo'));
    
//     if (!quizId) return <Navigate to="/dashboard" replace />;

//     // --- useEffect for Fetching Quiz and Starting Timer ---
//     useEffect(() => {
//         const fetchQuiz = async () => {
//             try {
//                 const response = await axios.get(`${API_FETCH_QUIZ_QUESTIONS}?quizId=${quizId}`);
//                 const liveQuiz = response.data; 
                
//                 setQuiz(liveQuiz);
//                 setAnswers(liveQuiz.questions.map(() => ({ answer: '' })));
//                 setTimeLeft(liveQuiz.duration * 60);
//                 setLoading(false);
//             } catch (err) {
//                 const errorMessage = err.response && err.response.data && err.response.data.message
//                     ? err.response.data.message
//                     : 'LIVE Quiz questions fetch karne mein galti hui. Server ya Quiz ID check karein.';
                
//                 setError(errorMessage);
//                 setLoading(false);
//             }
//         };

//         fetchQuiz();
//     }, [quizId, navigate, title, duration]);
    
//     // --- Timer Logic ---
//     useEffect(() => {
//         if (timeLeft > 0 && !loading) {
//             timerRef.current = setInterval(() => {
//                 setTimeLeft(prev => prev - 1);
//             }, 1000);
//         } else if (timeLeft === 0 && !loading) {
//             handleSubmit(null, true); 
//         }
        
//         return () => clearInterval(timerRef.current);
//     }, [timeLeft, loading, navigate]); 

//     // --- Handlers ---
//     const handleAnswerChange = (qIndex, value) => {
//         const newAnswers = [...answers];
//         newAnswers[qIndex].answer = value;
//         setAnswers(newAnswers);
//     };
    
//     const handleSubmit = async (e, isTimeout = false) => {
//         if (e) e.preventDefault();
//         clearInterval(timerRef.current);
//         setLoading(true);

//         const totalQuizDurationSeconds = quiz.duration * 60;
//         const totalTimeSpent = isTimeout ? totalQuizDurationSeconds : totalQuizDurationSeconds - timeLeft;

//         try {
//             // API CALL: Submit answers
//             const response = await axios.post(API_SUBMIT, {
//                 quizId: quiz._id,
//                 studentId: studentInfo._id,
//                 timeTaken: Math.ceil(totalTimeSpent / 60), // Minutes mein
//                 answers: answers,
//             });

//             // Result page par redirect karo
//             onQuizComplete(response.data);
//             navigate('/result', { state: { result: response.data } });

//         } catch (err) {
//             setError('Quiz submit karne mein galti hui.');
//             setLoading(false);
//         }
//     };
    
//     // Time format karna
//     const formatTime = (seconds) => {
//         const min = Math.floor(seconds / 60);
//         const sec = seconds % 60;
//         return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
//     };

//     if (loading) return <QuizContainer><h2 style={{color: 'var(--color-secondary)'}}>Loading Quiz Data...</h2></QuizContainer>;
//     if (error) return <QuizContainer style={{ color: '#e74c3c' }}>Error: {error}</QuizContainer>;
    
//     return (
//         <QuizContainer>
//             <TimerDisplay style={{ background: timeLeft < 60 ? '#e74c3c' : 'var(--color-secondary)' }}>
//                 TIME LEFT: {formatTime(timeLeft)}
//             </TimerDisplay>

//             <h1 style={{ color: 'var(--color-primary)', marginBottom: '10px' }}>{quiz.title} ({courseName})</h1>
//             <p style={{ color: '#95a5a6', marginBottom: '30px', fontSize: '0.9em' }}>Instructions: {quiz.instructions}</p>
            
//             <form onSubmit={handleSubmit}>
//                 {quiz.questions.map((q, qIndex) => (
//                     <QuestionCard key={qIndex}>
//                         <h4>Question {qIndex + 1}: {q.questionText}</h4>
                        
//                         {q.options.map((option, optIndex) => (
//                             <OptionLabel 
//                                 key={optIndex}
//                                 $isSelected={answers[qIndex].answer === option}
//                             >
//                                 <input 
//                                     type="radio"
//                                     name={`question-${qIndex}`}
//                                     value={option}
//                                     checked={answers[qIndex].answer === option}
//                                     onChange={(e) => handleAnswerChange(qIndex, e.target.value)}
//                                 />
//                                 {option}
//                             </OptionLabel>
//                         ))}
//                     </QuestionCard>
//                 ))}

//                 <SubmitButton type="submit" disabled={loading}>
//                     FINISH & SUBMIT QUIZ
//                 </SubmitButton>
//             </form>
//         </QuizContainer>
//     );
// };

// export default QuizAttempt;


// frontend/src/components/Quiz/QuizAttempt.jsx - FINAL LIVE CODE (DUMMY DATA REMOVED)

import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import axios from 'axios';

const API_FETCH_QUIZ_QUESTIONS = 'http://localhost:5000/api/quiz/questions'; 
const API_SUBMIT = 'http://localhost:5000/api/quiz/submit';

// --- Styled Components for Quiz Form, Timer, etc. ---
const QuizContainer = styled.div`
    max-width: 900px;
    margin: 50px auto;
    padding: 40px;
    background: var(--color-card-bg);
    border-radius: var(--border-radius-lg);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
    color: var(--color-text-light);
`;

const TimerDisplay = styled.div`
    position: sticky;
    top: 10px;
    background: #c0392b; 
    color: white;
    padding: 10px 20px;
    border-radius: 8px;
    font-size: 1.5em;
    font-weight: bold;
    text-align: center;
    margin-bottom: 25px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4);
`;

const QuestionCard = styled.div`
    background: var(--color-background);
    padding: 25px;
    margin-bottom: 20px;
    border-radius: 8px;
    border-left: 5px solid var(--color-primary);

    h4 {
        color: var(--color-secondary);
        margin-top: 0;
    }
`;

const OptionLabel = styled.label`
    display: block;
    background: var(--color-card-bg);
    padding: 12px;
    margin: 8px 0;
    border-radius: 6px;
    cursor: pointer;
    border: 2px solid ${props => props.$isSelected ? 'var(--color-primary)' : 'transparent'};
    transition: all 0.2s;

    &:hover {
        background: #34495e;
    }

    input {
        margin-right: 10px;
        accent-color: var(--color-primary);
    }
`;

const SubmitButton = styled.button`
    background: var(--color-secondary);
    color: white;
    padding: 15px 30px;
    border: none;
    border-radius: 8px;
    font-weight: bold;
    font-size: 1.1em;
    width: 100%;
    margin-top: 30px;
    cursor: pointer;
    transition: background 0.2s;
    &:hover {
        background: var(--color-primary);
    }
`;

const QuizAttempt = ({ onQuizComplete }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { quizId, courseName, duration, title } = location.state || {};
    
    const [quiz, setQuiz] = useState(null);
    const [answers, setAnswers] = useState([]);
    const [timeLeft, setTimeLeft] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const timerRef = useRef(null);
    
    const studentInfo = JSON.parse(localStorage.getItem('userInfo'));
    
    if (!quizId) return <Navigate to="/dashboard" replace />;

    // --- useEffect for Fetching Quiz and Starting Timer ---
    useEffect(() => {
        const fetchQuiz = async () => {
            try {
                // FINAL LIVE API CALL: DUMMY DATA HATA DIYA
                const response = await axios.get(`${API_FETCH_QUIZ_QUESTIONS}?quizId=${quizId}`);
                const liveQuiz = response.data; 
                
                setQuiz(liveQuiz);
                setAnswers(liveQuiz.questions.map(() => ({ answer: '' })));
                setTimeLeft(liveQuiz.duration * 60);
                setLoading(false);
            } catch (err) {
                const errorMessage = err.response && err.response.data && err.response.data.message
                    ? err.response.data.message
                    : 'LIVE Quiz questions fetch karne mein galti hui. Server ya Quiz ID check karein.';
                
                setError(errorMessage);
                setLoading(false);
            }
        };

        fetchQuiz();
    }, [quizId, navigate, title, duration]);
    
    // --- Timer Logic ---
    useEffect(() => {
        if (timeLeft > 0 && !loading) {
            timerRef.current = setInterval(() => {
                setTimeLeft(prev => prev - 1);
            }, 1000);
        } else if (timeLeft === 0 && !loading) {
            handleSubmit(null, true); 
        }
        
        return () => clearInterval(timerRef.current);
    }, [timeLeft, loading, navigate]); 

    // --- Handlers ---
    const handleAnswerChange = (qIndex, value) => {
        const newAnswers = [...answers];
        newAnswers[qIndex].answer = value;
        setAnswers(newAnswers);
    };
    
// frontend/src/components/Quiz/QuizAttempt.jsx (handleSubmit function update karein)

// frontend/src/components/Quiz/QuizAttempt.jsx (handleSubmit function update karein)

    const handleSubmit = async (e, isTimeout = false) => {
        if (e) e.preventDefault();
        clearInterval(timerRef.current);
        setLoading(true);

        const totalQuizDurationSeconds = quiz.duration * 60;
        const totalTimeSpent = isTimeout ? totalQuizDurationSeconds : totalQuizDurationSeconds - timeLeft;

        try {
            const response = await axios.post(API_SUBMIT, {
                quizId: quiz._id,
                studentId: studentInfo._id,
                timeTaken: Math.ceil(totalTimeSpent / 60), // Minutes mein
                answers: answers,
            });

            // CRITICAL FIX: onQuizComplete ko call karo aur phir navigate karo
            onQuizComplete(response.data); 

            // FIX: Thoda sa delay rakhte hain, taaki App.jsx state ko update kar sake
            setTimeout(() => {
                navigate('/result', { state: { result: response.data } });
            }, 100); // 100ms delay

        } catch (err) {
            setError('Quiz submit karne mein galti hui.');
            setLoading(false);
        }
    };
    
// ...// ...
    
    // Time format karna
    const formatTime = (seconds) => {
        const min = Math.floor(seconds / 60);
        const sec = seconds % 60;
        return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
    };

    if (loading) return <QuizContainer><h2 style={{color: 'var(--color-secondary)'}}>Loading Quiz Data...</h2></QuizContainer>;
    if (error) return <QuizContainer style={{ color: '#e74c3c' }}>Error: {error}</QuizContainer>;
    
    return (
        <QuizContainer>
            <TimerDisplay style={{ background: timeLeft < 60 ? '#e74c3c' : 'var(--color-secondary)' }}>
                TIME LEFT: {formatTime(timeLeft)}
            </TimerDisplay>

            <h1 style={{ color: 'var(--color-primary)', marginBottom: '10px' }}>{quiz.title} ({courseName})</h1>
            <p style={{ color: '#95a5a6', marginBottom: '30px', fontSize: '0.9em' }}>Instructions: {quiz.instructions}</p>
            
            <form onSubmit={handleSubmit}>
                {quiz.questions.map((q, qIndex) => (
                    <QuestionCard key={qIndex}>
                        <h4>Question {qIndex + 1}: {q.questionText}</h4>
                        
                        {q.options.map((option, optIndex) => (
                            <OptionLabel 
                                key={optIndex}
                                $isSelected={answers[qIndex].answer === option}
                            >
                                <input 
                                    type="radio"
                                    name={`question-${qIndex}`}
                                    value={option}
                                    checked={answers[qIndex].answer === option}
                                    onChange={(e) => handleAnswerChange(qIndex, e.target.value)}
                                />
                                {option}
                            </OptionLabel>
                        ))}
                    </QuestionCard>
                ))}

                <SubmitButton type="submit" disabled={loading}>
                    FINISH & SUBMIT QUIZ
                </SubmitButton>
            </form>
        </QuizContainer>
    );
};

export default QuizAttempt;