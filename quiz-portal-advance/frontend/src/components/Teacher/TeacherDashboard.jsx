
// import React, { useState, useEffect } from 'react';
// import styled from 'styled-components';
// import { useNavigate, Link } from 'react-router-dom';
// import axios from 'axios';

// // --- API Endpoints ---
// const SUBJECTS_API = 'http://localhost:5000/api/subjects/teacher'; 

// // --- Styled Components (Minimalist Dark Theme) ---

// const DashboardLayout = styled.div`
//     max-width: 1200px;
//     margin: 50px auto;
//     padding: 30px;
//     background: var(--color-card-bg);
//     border-radius: var(--border-radius-lg);
//     box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
// `;

// const HeaderContainer = styled.div`
//     display: flex;
//     justify-content: space-between;
//     align-items: center;
//     padding-bottom: 20px;
//     margin-bottom: 25px;
//     border-bottom: 2px solid var(--color-primary);
    
//     h1 { color: var(--color-secondary); }

//     @media (max-width: 600px) {
//         flex-direction: column;
//         align-items: flex-start;
//     }
// `;

// const AddQuizButton = styled(Link)`
//     background: var(--color-primary); /* Green */
//     color: white;
//     padding: 10px 20px;
//     border-radius: 5px;
//     text-decoration: none;
//     font-weight: bold;
//     transition: all 0.2s;
//     box-shadow: 0 2px 5px rgba(0,0,0,0.3);
    
//     &:hover {
//         background: #388e3c;
//         transform: translateY(-1px);
//     }
// `;

// const CourseGrid = styled.div`
//     display: grid;
//     grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
//     gap: 25px;
//     margin-top: 20px;
// `;

// const CourseCard = styled.div`
//     background: var(--color-background);
//     padding: 25px;
//     border-radius: 8px;
//     box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
//     border-left: 5px solid ${props => props.$hasActiveQuiz ? 'var(--color-secondary)' : '#e74c3c'};
// `;

// const ActionButton = styled.button`
//     padding: 8px 15px;
//     margin-left: 10px;
//     border: none;
//     border-radius: 4px;
//     cursor: pointer;
//     font-weight: 600;
//     transition: background 0.2s;
// `;


// // --- Main Component ---
// const TeacherDashboard = () => {
//     const [teacherInfo, setTeacherInfo] = useState(null);
//     const [courses, setCourses] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const navigate = useNavigate();

//     useEffect(() => {
//         const localUserInfo = localStorage.getItem('userInfo');
//         if (!localUserInfo) {
//             setError('Login information not found.');
//             setLoading(false);
//             return;
//         }

//         const user = JSON.parse(localUserInfo);
//         const teacherId = user._id; 
        
//         // Info set karo
//         setTeacherInfo({ name: user.name, dept: user.department, id: teacherId });

//         const fetchCourses = async () => {
//             try {
//                 // API Call: /api/subjects/teacher?teacherId=...
//                 const response = await axios.get(`${SUBJECTS_API}?teacherId=${teacherId}`);
                
//                 // NOTE: Courses list aane par (live quiz data nahi hai)
//                 const mappedCourses = response.data.map(c => ({
//                     id: c._id, 
//                     name: c.subjectName, 
//                     totalQuizzes: 0, 
//                     activeQuizId: null, // DUMMY
//                     studentsAttempted: 0 
//                 }));
                
//                 setCourses(mappedCourses);
//                 setLoading(false);
//             } catch (err) {
//                 console.error("Teacher Courses Fetch Error:", err);
//                 setError("Assigned courses load nahi ho sake.");
//                 setLoading(false);
//             }
//         };

//         fetchCourses();
//     }, [navigate]); 

//     const handleDownloadResults = (courseId) => {
//         alert(`Downloading final sheet for Course ID: ${courseId}.`);
//     };
    
//     const handleManageQuiz = (courseId) => {
//         alert(`Managing Quiz for Course ID: ${courseId}.`);
//     };

//     if (loading) return <DashboardLayout><p style={{color: 'var(--color-secondary)'}}>Loading Courses...</p></DashboardLayout>;
//     if (error) return <DashboardLayout><p style={{color: '#e74c3c'}}>{error}</p></DashboardLayout>;
//     if (!teacherInfo) return <Navigate to="/login" replace />; 


//     return (
//         <DashboardLayout>
//             <HeaderContainer>
//                 <div>
//                     <h1>Teacher Panel: {teacherInfo.name}</h1>
//                     <p style={{ color: 'var(--color-text-light)' }}>Dept: {teacherInfo.dept || 'N/A'} | Manage Your Courses and Quizzes</p>
//                 </div>
//                 <AddQuizButton to="/teacher/quiz/create">
//                     + Create New Quiz
//                 </AddQuizButton>
//             </HeaderContainer>

//             <h3 style={{ color: 'var(--color-primary)', marginBottom: '15px' }}>Your Assigned Courses ({courses.length})</h3>

//             <CourseGrid>
//                 {courses.length === 0 ? (
//                     <p style={{ gridColumn: '1 / -1', color: 'orange' }}>No courses have been assigned to you by the Admin yet.</p>
//                 ) : (
//                     courses.map(course => {
//                         // DUMMY values for quiz status
//                         const hasActiveQuiz = course.activeQuizId !== null;
//                         return (
//                             <CourseCard key={course.id} $hasActiveQuiz={hasActiveQuiz}>
//                                 <h3 style={{ color: 'var(--color-secondary)' }}>{course.name}</h3>
//                                 <p style={{ margin: '10px 0', color: hasActiveQuiz ? 'var(--color-primary)' : 'orange' }}>
//                                     Status: {hasActiveQuiz ? `Active Quiz` : 'No Active Quiz'}
//                                 </p>
//                                 <p style={{ marginBottom: '15px', color: '#95a5a6' }}>
//                                     Total Quizzes Created: {course.totalQuizzes || 0}
//                                 </p>

//                                 <div style={{ borderTop: '1px solid #5d7c9a', paddingTop: '15px' }}>
//                                     {hasActiveQuiz && (
//                                         <ActionButton 
//                                             onClick={() => handleManageQuiz(course.activeQuizId)}
//                                             style={{ background: 'var(--color-secondary)', color: 'white' }}
//                                         >
//                                             Manage Active Quiz
//                                         </ActionButton>
//                                     )}
//                                     <ActionButton 
//                                         onClick={() => handleDownloadResults(course.id)}
//                                         style={{ background: hasActiveQuiz ? 'var(--color-primary)' : '#e74c3c', color: 'white' }}
//                                     >
//                                         Download Final Sheet 📥
//                                     </ActionButton>
//                                 </div>
//                             </CourseCard>
//                         );
//                     })
//                 )}
//             </CourseGrid>
//         </DashboardLayout>
//     );
// };

// export default TeacherDashboard;











// frontend/src/components/Teacher/TeacherDashboard.jsx - FINAL LIVE CODE

import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import axios from 'axios';

// --- API Endpoints ---
const SUBJECTS_API = 'http://localhost:5000/api/subjects/teacher'; 
const QUIZ_COUNT_API = 'http://localhost:5000/api/quiz/counts/teacher'; // New API
const DUMMY_TEACHER_COURSES = []; // DUMMY DATA REMOVED

// --- Styled Components (Aapka diya hua code) ---
const DashboardLayout = styled.div`
    max-width: 1200px;
    margin: 50px auto;
    padding: 30px;
    background: var(--color-card-bg);
    border-radius: var(--border-radius-lg);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
`;

const HeaderContainer = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 20px;
    margin-bottom: 25px;
    border-bottom: 2px solid var(--color-primary);
    
    h1 { color: var(--color-secondary); }

    @media (max-width: 600px) {
        flex-direction: column;
        align-items: flex-start;
    }
`;

const AddQuizButton = styled(Link)`
    background: var(--color-primary); /* Green */
    color: white;
    padding: 10px 20px;
    border-radius: 5px;
    text-decoration: none;
    font-weight: bold;
    transition: all 0.2s;
    box-shadow: 0 2px 5px rgba(0,0,0,0.3);
    
    &:hover {
        background: #388e3c;
        transform: translateY(-1px);
    }
`;

const CourseGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 25px;
    margin-top: 20px;
`;

const CourseCard = styled.div`
    background: var(--color-background);
    padding: 25px;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
    border-left: 5px solid ${props => props.$hasActiveQuiz ? 'var(--color-secondary)' : '#e74c3c'};
`;

const ActionButton = styled.button`
    padding: 8px 15px;
    margin-left: 10px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-weight: 600;
    transition: background 0.2s;
`;


const TeacherDashboard = () => {
    const [teacherInfo, setTeacherInfo] = useState(null);
    const [courses, setCourses] = useState(DUMMY_TEACHER_COURSES);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [refreshTrigger, setRefreshTrigger] = useState(0); // Add kiya refresh ke liye

    const navigate = useNavigate();

    useEffect(() => {
        const localUserInfo = localStorage.getItem('userInfo');
        if (!localUserInfo) { setError('Login information not found.'); setLoading(false); return; }

        const user = JSON.parse(localUserInfo);
        const teacherId = user._id; 
        
        setTeacherInfo({ name: user.name, dept: user.department, id: teacherId });

        const fetchCourses = async () => {
            try {
                // API Call 1: Teacher ke courses
                const coursesResponse = await axios.get(`${SUBJECTS_API}?teacherId=${teacherId}`);
                const subjects = coursesResponse.data;

                // API Call 2: Teacher ke quiz counts
                const countResponse = await axios.get(`${QUIZ_COUNT_API}?teacherId=${teacherId}`);
                const quizCounts = countResponse.data; // [{ _id: SubjectId, totalQuizzes: 1, activeQuizId: ... }]
                
                // Courses aur Counts ko merge karna
                const finalCourses = subjects.map(subject => {
                    const countData = quizCounts.find(c => c._id === subject._id) || {};
                    
                    return {
                        id: subject._id, 
                        name: subject.subjectName, 
                        totalQuizzes: countData.totalQuizzes || 0, // LIVE COUNT FIX
                        activeQuizId: countData.activeQuizId || null, 
                        studentsAttempted: 0 // DUMMY
                    };
                });
                
                setCourses(finalCourses);
                setLoading(false);
            } catch (err) {
                console.error("Teacher Courses Fetch Error:", err);
                setError("Assigned courses load nahi ho sake.");
                setLoading(false);
            }
        };

        fetchCourses();
    }, [refreshTrigger]); // Jab quiz create hoga, tab yeh refresh hoga

    const handleDownloadResults = (courseId) => {
        alert(`Downloading final sheet for Course ID: ${courseId}.`);
    };
    
    const handleManageQuiz = (courseId) => {
        alert(`Managing Quiz for Course ID: ${courseId}.`);
    };

    if (loading) return <DashboardLayout><p style={{color: 'var(--color-secondary)'}}>Loading Courses...</p></DashboardLayout>;
    if (error) return <DashboardLayout><p style={{color: '#e74c3c'}}>{error}</p></DashboardLayout>;
    if (!teacherInfo) return <Navigate to="/login" replace />; 

    return (
        <DashboardLayout>
            <HeaderContainer>
                <div>
                    <h1>Teacher Panel: {teacherInfo.name}</h1>
                    <p style={{ color: 'var(--color-text-light)' }}>Dept: {teacherInfo.dept || 'N/A'} | Manage Your Courses and Quizzes</p>
                </div>
                <AddQuizButton to="/teacher/quiz/create" onClick={() => setRefreshTrigger(prev => prev + 1)}>
                    + Create New Quiz
                </AddQuizButton>
            </HeaderContainer>

            <h3 style={{ color: 'var(--color-primary)', marginBottom: '15px' }}>Your Assigned Courses ({courses.length})</h3>

            <CourseGrid>
                {courses.length === 0 ? (
                    <p style={{ gridColumn: '1 / -1', color: 'orange' }}>No courses have been assigned to you by the Admin yet.</p>
                ) : (
                    courses.map(course => {
                        const hasActiveQuiz = course.activeQuizId !== null;
                        return (
                            <CourseCard key={course.id} $hasActiveQuiz={hasActiveQuiz}>
                                <h3 style={{ color: 'var(--color-secondary)' }}>{course.name}</h3>
                                <p style={{ margin: '10px 0', color: hasActiveQuiz ? 'var(--color-primary)' : 'orange' }}>
                                    Status: {hasActiveQuiz ? `Active Quiz (ID: ${course.activeQuizId.slice(-4)})` : 'No Active Quiz'}
                                </p>
                                <p style={{ marginBottom: '15px', color: '#95a5a6' }}>
                                    Total Quizzes Created: **{course.totalQuizzes}** | Attempts: {course.studentsAttempted}
                                </p>

                                <div style={{ borderTop: '1px solid #5d7c9a', paddingTop: '15px' }}>
                                    {hasActiveQuiz && (
                                        <ActionButton 
                                            onClick={() => handleManageQuiz(course.activeQuizId)}
                                            style={{ background: 'var(--color-secondary)', color: 'white' }}
                                        >
                                            Manage Active Quiz
                                        </ActionButton>
                                    )}
                                    <ActionButton 
                                        onClick={() => handleDownloadResults(course.id)}
                                        style={{ background: hasActiveQuiz ? 'var(--color-primary)' : '#e74c3c', color: 'white' }}
                                    >
                                        Download Final Sheet 📥
                                    </ActionButton>
                                </div>
                            </CourseCard>
                        );
                    })
                )}
            </CourseGrid>
        </DashboardLayout>
    );
};

export default TeacherDashboard;