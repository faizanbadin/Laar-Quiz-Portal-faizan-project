// import React, { useState, useEffect } from 'react';
// import styled from 'styled-components';
// import { BrowserRouter as Router, Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';

// // Components Imports
// import Login from './components/Auth/Login';
// import Signup from './components/Auth/Signup'; 
// import StudentDashboard from './components/Quiz/StudentDashboard';
// import QuizAttempt from './components/Quiz/QuizAttempt';
// import Result from './components/Quiz/Result';
// import TeacherDashboard from './components/Teacher/TeacherDashboard'; 
// import CreateQuiz from './components/Teacher/CreateQuiz';
// import AdminDashboard from './components/Admin/AdminDashboard';
// import ResultHistory from './components/Quiz/ResultHistory';

// // --- Styled Components (Aapka diya hua code) ---
// const GlobalStyles = styled.div`
//     font-family: 'Poppins', sans-serif;
//     min-height: 100vh;
//     background: #0f172a;
//     color: white;
// `;

// const AppHeader = styled.header`
//     background: linear-gradient(90deg, #1e293b, #334155);
//     border-bottom: 2px solid #38bdf8;
//     padding: 12px 40px;
//     box-shadow: 0 4px 15px rgba(0,0,0,0.4);
//     display: flex;
//     justify-content: space-between;
//     align-items: center;
//     position: sticky;
//     top: 0;
//     z-index: 10;

//     @media (max-width: 768px) {
//         flex-direction: column;
//         gap: 10px;
//         padding: 15px 20px;
//     }

//     h1 {
//         margin: 0;
//         font-size: 1.6rem;
//         color: #4CAF50;
//         cursor: pointer;
//         display: flex;
//         align-items: center;
//         gap: 10px;
//         font-weight: 600;
//     }

//     img {
//         width: 40px;
//         height: 40px;
//         border-radius: 50%;
//         object-fit: cover;
//     }

//     nav {
//         display: flex;
//         align-items: center;
//         gap: 15px;
//     }
// `;

// const NavLink = styled(Link)` 
//     color: white;
//     text-decoration: none;
//     font-weight: 500;
//     padding: 8px 14px;
//     border-radius: 6px;
//     transition: background 0.2s;

//     &:hover {
//         background: rgba(255, 255, 255, 0.1);
//         color: #4CAF50;
//     }
// `;

// const LogoutButton = styled.button`
//     background: #4CAF50;
//     color: white;
//     border: none;
//     padding: 8px 18px;
//     border-radius: 6px;
//     cursor: pointer;
//     font-weight: 600;
//     transition: background 0.2s;
//     &:hover { background: #4CAF50; }
// `;

// function HeaderComponent({ onLogout, userRole }) {
//     const navigate = useNavigate();

//     const handleLogoClick = () => {
//         if (userRole === 'admin') navigate('/admin/dashboard');
//         else if (userRole === 'teacher') navigate('/teacher/dashboard');
//         else navigate('/dashboard'); // FIX: Logo click par /dashboard par bheja
//     };

//     return (
//         <AppHeader>
//             <h1 onClick={handleLogoClick}>
//                 {/* FIX: Image source theek karein agar /src/assets/image/logo.jpg galat ho */}
//                 <img src="/src/assets/image/logo.jpg" alt="Logo" /> 
//                 Laar Campus Quiz Portal
//             </h1>

//             <nav>
//                 {/* Student ke liye dashboard ka link diya */}
//                 {userRole === 'student' && <NavLink to="/dashboard">My Courses</NavLink>} 
//                 {userRole === 'teacher' && <NavLink to="/teacher/quiz/create">Create Quiz</NavLink>}
//                 <NavLink to="/results-history">Results</NavLink>
//                 <NavLink to="/contact">Contact</NavLink>
//                 <LogoutButton onClick={onLogout}>Logout</LogoutButton>
//             </nav>
//         </AppHeader>
//     );
// }

// // Dummy Pages
// const DummyResultHistory = () => <div style={{ padding: '50px', textAlign: 'center' }}><h2>Past Results History</h2><p>Showing past scores here...</p></div>;
// const DummyContactPage = () => <div style={{ padding: '50px', textAlign: 'center' }}><h2>Contact University Admin</h2><p>Contact us form will be here.</p></div>;


// // --- Main App Component ---
// function App() {
//     const [isLoggedIn, setIsLoggedIn] = useState(false);
//     const [quizResult, setQuizResult] = useState(null);
//     const [userRole, setUserRole] = useState('student'); 

//     useEffect(() => {
//         const userInfo = localStorage.getItem('userInfo');
//         if (userInfo) {
//             try {
//                 const user = JSON.parse(userInfo);
//                 setIsLoggedIn(true);
//                 setUserRole(user.role || 'student');
//             } catch (e) {
//                 console.error("Error parsing user info:", e);
//                 localStorage.removeItem('userInfo');
//             }
//         }
//     }, []);

//     const handleLogout = () => {
//         setIsLoggedIn(false);
//         setQuizResult(null);
//         setUserRole('student'); 
//         localStorage.removeItem('userInfo');
//     };

//     const handleLoginSuccess = () => {
//         const userInfo = localStorage.getItem('userInfo');
//         if (userInfo) {
//             const user = JSON.parse(userInfo);
//             setIsLoggedIn(true);
//             setUserRole(user.role || 'student'); 
//         }
//     };

//     const handleQuizComplete = (result) => setQuizResult(result);
//     const handleRestart = () => setQuizResult(null);

//     // FIX: Student ko ab /dashboard par bhejenge
//     const getDashboardPath = (role) => {
//         switch (role) {
//             case 'teacher':
//                 return '/teacher/dashboard';
//             case 'admin':
//                 return '/admin/dashboard';
//             default:
//                 return '/dashboard'; // Student ka default path
//         }
//     };

//     return (
//         <Router>
//             <GlobalStyles>
//                 {isLoggedIn && <HeaderComponent onLogout={handleLogout} userRole={userRole} />}
                
//                 <main>
//                     <Routes>
//                         <Route path="/login" element={isLoggedIn ? <Navigate to={getDashboardPath(userRole)} replace /> : <Login onLoginSuccess={handleLoginSuccess} />} />
//                         <Route path="/signup" element={isLoggedIn ? <Navigate to={getDashboardPath(userRole)} replace /> : <Signup />} />

//                         {/* Student Routes */}
//                         {/* 1. Dashboard (Courses List) - StudentDashboard Component */}
//                         <Route path="/dashboard" element={isLoggedIn && userRole === 'student' ? <StudentDashboard /> : <Navigate to="/login" replace />} />
                        
//                         {/* 2. Quiz Attempt Page - QuizAttempt Component */}
//                         <Route path="/quiz" element={isLoggedIn && userRole === 'student' ? (quizResult ? <Navigate to="/result" replace /> : <QuizAttempt onQuizComplete={handleQuizComplete} />) : <Navigate to="/login" replace />} />
                        
//                         {/* 3. Result Page */}
//                         <Route path="/result" element={isLoggedIn && userRole === 'student' && quizResult ? <Result result={quizResult} onRestart={handleRestart} /> : <Navigate to="/dashboard" replace />} />

//                         {/* Teacher */}
//                         <Route path="/teacher/dashboard" element={isLoggedIn && userRole === 'teacher' ? <TeacherDashboard /> : <Navigate to="/login" replace />} />
//                         <Route path="/teacher/quiz/create" element={isLoggedIn && userRole === 'teacher' ? <CreateQuiz /> : <Navigate to="/login" replace />} />

//                         {/* Admin */}
//                         <Route path="/admin/dashboard" element={isLoggedIn && userRole === 'admin' ? <AdminDashboard /> : <Navigate to="/login" replace />} />

//                         {/* Extra Pages */}
//                         <Route path="/results-history" element={isLoggedIn ? <DummyResultHistory /> : <Navigate to="/login" replace />} /> 
//                         <Route path="/contact" element={isLoggedIn ? <DummyContactPage /> : <Navigate to="/login" replace />} /> 
//                         <Route path="/results-history" element={isLoggedIn && userRole === 'student' ? <ResultHistory /> : <Navigate to="/login" replace />} />
//                         {/* Default */}
//                         {/* Fix: Root path "/" par login ke baad Dashboard par bheja */}
//                         <Route path="/" element={isLoggedIn ? <Navigate to={getDashboardPath(userRole)} replace /> : <Navigate to="/login" replace />} />
                        
//                     </Routes>
//                 </main>
//             </GlobalStyles>
//         </Router>
//     );
// }

// export default App;

















// frontend/src/App.jsx - FINAL WORKING CODE

import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';

// Components Imports
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup'; 
import StudentDashboard from './components/Quiz/StudentDashboard';
import QuizAttempt from './components/Quiz/QuizAttempt';
import Result from './components/Quiz/Result';
import TeacherDashboard from './components/Teacher/TeacherDashboard'; 
import CreateQuiz from './components/Teacher/CreateQuiz';
import AdminDashboard from './components/Admin/AdminDashboard';
import ResultHistory from './components/Quiz/ResultHistory'; // Zaroori Import

// --- Styled Components (Aapka diya hua code) ---
const GlobalStyles = styled.div`
    font-family: 'Poppins', sans-serif;
    min-height: 100vh;
    background: #0f172a;
    color: white;
`;

const AppHeader = styled.header`
    background: linear-gradient(90deg, #1e293b, #334155);
    border-bottom: 2px solid #38bdf8;
    padding: 12px 40px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.4);
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: sticky;
    top: 0;
    z-index: 10;

    @media (max-width: 768px) {
        flex-direction: column;
        gap: 10px;
        padding: 15px 20px;
    }

    h1 {
        margin: 0;
        font-size: 1.6rem;
        color: #4CAF50;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 600;
    }

    img {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        object-fit: cover;
    }

    nav {
        display: flex;
        align-items: center;
        gap: 15px;
    }
`;

const NavLink = styled(Link)` 
    color: white;
    text-decoration: none;
    font-weight: 500;
    padding: 8px 14px;
    border-radius: 6px;
    transition: background 0.2s;

    &:hover {
        background: rgba(255, 255, 255, 0.1);
        color: #4CAF50;
    }
`;

const LogoutButton = styled.button`
    background: #4CAF50;
    color: white;
    border: none;
    padding: 8px 18px;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
    transition: background 0.2s;
    &:hover { background: #4CAF50; }
`;

function HeaderComponent({ onLogout, userRole }) {
    const navigate = useNavigate();

    const handleLogoClick = () => {
        if (userRole === 'admin') navigate('/admin/dashboard');
        else if (userRole === 'teacher') navigate('/teacher/dashboard');
        else navigate('/dashboard'); 
    };

    return (
        <AppHeader>
            <h1 onClick={handleLogoClick}>
                <img src="/src/assets/image/logo.jpg" alt="Logo" /> 
                Laar Campus Quiz Portal
            </h1>

            <nav>
                {userRole === 'student' && <NavLink to="/dashboard">My Courses</NavLink>} 
                {userRole === 'teacher' && <NavLink to="/teacher/quiz/create">Create Quiz</NavLink>}
                <NavLink to="/results-history">Results</NavLink>
                <NavLink to="/contact">Contact</NavLink>
                <LogoutButton onClick={onLogout}>Logout</LogoutButton>
            </nav>
        </AppHeader>
    );
}

// Dummy Pages
const DummyContactPage = () => <div style={{ padding: '50px', textAlign: 'center' }}><h2>Contact University Admin</h2><p>Contact us form will be here.</p></div>;


// --- Main App Component ---
function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [quizResult, setQuizResult] = useState(null);
    const [userRole, setUserRole] = useState('student'); 

    useEffect(() => {
        const userInfo = localStorage.getItem('userInfo');
        if (userInfo) {
            try {
                const user = JSON.parse(userInfo);
                setIsLoggedIn(true);
                setUserRole(user.role || 'student');
            } catch (e) {
                console.error("Error parsing user info:", e);
                localStorage.removeItem('userInfo');
            }
        }
    }, []);

    const handleLogout = () => {
        setIsLoggedIn(false);
        setQuizResult(null);
        setUserRole('student'); 
        localStorage.removeItem('userInfo');
    };

    const handleLoginSuccess = () => {
        const userInfo = localStorage.getItem('userInfo');
        if (userInfo) {
            const user = JSON.parse(userInfo);
            setIsLoggedIn(true);
            setUserRole(user.role || 'student'); 
        }
    };

    const handleQuizComplete = (result) => setQuizResult(result);
    const handleRestart = () => setQuizResult(null);

    const getDashboardPath = (role) => {
        switch (role) {
            case 'teacher':
                return '/teacher/dashboard';
            case 'admin':
                return '/admin/dashboard';
            default:
                return '/dashboard'; // Student ka default path
        }
    };

    return (
        <Router>
            <GlobalStyles>
                {isLoggedIn && <HeaderComponent onLogout={handleLogout} userRole={userRole} />}
                
                <main>
                    <Routes>
                        <Route path="/login" element={isLoggedIn ? <Navigate to={getDashboardPath(userRole)} replace /> : <Login onLoginSuccess={handleLoginSuccess} />} />
                        <Route path="/signup" element={isLoggedIn ? <Navigate to={getDashboardPath(userRole)} replace /> : <Signup />} />

                        {/* Student Routes */}
                        <Route path="/dashboard" element={isLoggedIn && userRole === 'student' ? <StudentDashboard /> : <Navigate to="/login" replace />} />
                        
                        {/* Quiz Attempt Page */}
                        <Route path="/quiz" element={isLoggedIn && userRole === 'student' ? (quizResult ? <Navigate to="/result" replace /> : <QuizAttempt onQuizComplete={handleQuizComplete} />) : <Navigate to="/login" replace />} />
                        
                        {/* Result Page */}
                        <Route path="/result" element={isLoggedIn && userRole === 'student' && quizResult ? <Result result={quizResult} onRestart={handleRestart} /> : <Navigate to="/dashboard" replace />} />

                        {/* Teacher */}
                        <Route path="/teacher/dashboard" element={isLoggedIn && userRole === 'teacher' ? <TeacherDashboard /> : <Navigate to="/login" replace />} />
                        <Route path="/teacher/quiz/create" element={isLoggedIn && userRole === 'teacher' ? <CreateQuiz /> : <Navigate to="/login" replace />} />

                        {/* Admin */}
                        <Route path="/admin/dashboard" element={isLoggedIn && userRole === 'admin' ? <AdminDashboard /> : <Navigate to="/login" replace />} />

                        {/* Extra Pages */}
                        {/* FIX: ResultHistory (Live Component) ko yahan load kiya */}
                        <Route path="/results-history" element={isLoggedIn && userRole === 'student' ? <ResultHistory /> : <Navigate to="/login" replace />} /> 
                        
                        <Route path="/contact" element={isLoggedIn ? <DummyContactPage /> : <Navigate to="/login" replace />} /> 
                        
                        {/* Default */}
                        <Route path="/" element={isLoggedIn ? <Navigate to={getDashboardPath(userRole)} replace /> : <Navigate to="/login" replace />} />
                    </Routes>
                </main>
            </GlobalStyles>
        </Router>
    );
}

export default App;