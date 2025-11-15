import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate, Navigate } from 'react-router-dom';
import axios from 'axios';

// --- API Endpoints ---
const API_BASE_URL = 'http://localhost:5000/api/subjects';
const QUIZ_STATUS_API = 'http://localhost:5000/api/quiz/active';

// --- Styled Components (Minimalist Dark Theme - UI Restore) ---
const DashboardLayout = styled.div`
    max-width: 1200px;
    margin: 50px auto;
    padding: 30px;
    background: var(--color-card-bg);
    border-radius: var(--border-radius-lg);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
    min-height: 500px;
    
    @media (max-width: 600px) {
        padding: 20px;
    }
`;

const WelcomeHeader = styled.div`
    padding-bottom: 20px;
    margin-bottom: 25px;
    border-bottom: 2px solid #5d7c9a;
    h1 { color: var(--color-primary); margin-bottom: 5px; }
    p { color: var(--color-secondary); font-weight: 500; }
`;

const CourseGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 25px;
`;

const CourseCard = styled.div`
    background: var(--color-background);
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
    border-left: 5px solid ${props => props.$hasActiveQuiz ? 'var(--color-primary)' : 'orange'}; 
`;

const TeacherInfo = styled.p`
    font-size: 0.9em;
    color: #95a5a6;
    margin: 5px 0 15px;
`;

const ActionButton = styled.button`
    width: 100%;
    padding: 12px;
    border: none;
    border-radius: 6px;
    font-weight: bold;
    cursor: pointer;
    margin-top: 10px;
    transition: all 0.2s ease;
    
    background: ${props => props.$canStart ? 'var(--color-primary)' : '#c0392b'};
    color: white;

    &:hover:not(:disabled) {
        background: ${props => props.$canStart ? '#388e3c' : '#e74c3c'};
        transform: translateY(-1px);
    }

    &:disabled {
        cursor: not-allowed;
        opacity: 0.6;
    }
`;

// --- Main Component Logic ---
const StudentDashboard = () => {
    const [userInfo, setUserInfo] = useState(null);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUserDataAndCourses = async () => {
            const localUserInfo = localStorage.getItem('userInfo');
            if (!localUserInfo) {
                setError('Login information not found. Please log in.');
                setLoading(false);
                return;
            }

            try {
                const user = JSON.parse(localUserInfo);
                setUserInfo(user);
                // FIX 1: Department aur Semester ko user object se destructure kiya
                const { department, semester, role } = user; 

                if (role !== 'student') {
                    setError('Access Denied. You are not a student.');
                    setLoading(false);
                    return;
                }
                if (!department || !semester) {
                    setError('User profile is incomplete (Dept/Semester missing).');
                    setLoading(false);
                    return;
                }

                // API Call 1: Fetch Subjects with correct parameters
                const subjectsResponse = await axios.get(`${API_BASE_URL}/student`, {
                    // FIX 2: params object mein department aur semester bheja
                    params: { 
                        department: department, 
                        semester: semester 
                    }
                });
                
                const subjects = subjectsResponse.data;

                // Check Active Quiz Status
                const subjectsWithQuizStatus = await Promise.all(subjects.map(async (subject) => {
                    const hasTeacher = subject.assignedTeacher !== null;
                    
                    if (!hasTeacher) { return { ...subject, hasActiveQuiz: false, quizDetails: null }; }
                    
                    try {
                        const quizResponse = await axios.get(`${QUIZ_STATUS_API}?subjectId=${subject._id}`);
                        return {
                            ...subject,
                            hasActiveQuiz: true,
                            quizDetails: quizResponse.data,
                        };
                    } catch (quizErr) {
                        return { ...subject, hasActiveQuiz: false, quizDetails: null };
                    }
                }));
                
                setCourses(subjectsWithQuizStatus);
                setLoading(false);

            } catch (err) {
                const errorMessage = err.response && err.response.data && err.response.data.message
                    ? err.response.data.message
                    : 'Failed to fetch subjects. Server might be down.';
                
                setError(errorMessage);
                setLoading(false);
                console.error("Subject Fetch Error:", err);
            }
        };

        fetchUserDataAndCourses();
    }, []);

    const handleStartQuiz = (course) => {
        if (course.hasActiveQuiz && course.quizDetails) {
            navigate(`/quiz`, { 
                state: { 
                    quizId: course.quizDetails._id, 
                    courseName: course.subjectName,
                    duration: course.quizDetails.duration, 
                    title: course.quizDetails.title,
                } 
            });
        } else {
            alert(`Quiz for ${course.subjectName} is not available yet.`);
        }
    };

    if (loading) { return (<div style={{ textAlign: 'center', padding: '100px', background: 'var(--color-background)', minHeight: '100vh', color: 'var(--color-text-light)' }}> <h2 style={{ color: 'var(--color-secondary)' }}>Loading Courses... ⏳</h2> </div> ); }

    if (error) { return (<div style={{ textAlign: 'center', padding: '100px', background: 'var(--color-background)', minHeight: '100vh', color: '#e74c3c' }}> <h2 style={{ color: '#e74c3c' }}>Error Loading Dashboard</h2> <p>{error}</p> </div> ); }
    
    if (!userInfo) return <Navigate to="/login" replace />; 

    return (
        <DashboardLayout>
            <WelcomeHeader>
                <h1>Welcome, {userInfo.name}!</h1>
                <p>Dept: {userInfo.department} | Semester: {userInfo.semester}</p>
                <p style={{ marginTop: '10px' }}>Your available courses and quiz status are listed below.</p>
            </WelcomeHeader>

            <CourseGrid>
                {courses.length === 0 && (
                    <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'orange' }}>
                        No courses found for your {userInfo.semester}, {userInfo.department}. Please contact administration.
                    </p>
                )}

                {courses.map(course => {
                    const hasTeacher = course.assignedTeacher !== null;
                    const isQuizActive = course.hasActiveQuiz;
                    const canStart = isQuizActive; 

                    return (
                        <CourseCard key={course._id} $hasActiveQuiz={isQuizActive}>
                            <h3 style={{ color: hasTeacher ? 'var(--color-primary)' : 'var(--color-text-light)' }}>{course.subjectName}</h3>
                            
                            <TeacherInfo>
                                Taught by: {hasTeacher ? course.assignedTeacher.name : 'Not Assigned'}
                            </TeacherInfo>
                            
                            <p style={{ marginBottom: '15px', fontWeight: 'bold' }}>
                                Quiz Status: <span style={{ color: isQuizActive ? 'var(--color-primary)' : 'orange' }}>
                                    {isQuizActive ? `READY TO START (${course.quizDetails.duration} min)` : 'Pending Setup'}
                                </span>
                            </p>

                            <ActionButton 
                                $canStart={canStart}
                                disabled={!canStart}
                                onClick={() => handleStartQuiz(course)}
                            >
                                {canStart ? `Start Quiz` : 'Quiz Not Available'}
                            </ActionButton>
                        </CourseCard>
                    );
                })}
            </CourseGrid>
        </DashboardLayout>
    );
};

export default StudentDashboard;