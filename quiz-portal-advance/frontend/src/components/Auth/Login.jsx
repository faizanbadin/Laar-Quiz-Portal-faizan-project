
// // import React, { useState } from 'react';
// // import styled, { keyframes } from 'styled-components';
// // import { useNavigate } from 'react-router-dom';

// // // Animation ko hata diya, sirf split design rakha

// // // --- Styled Components ---

// // const FormContainer = styled.div`
// //   display: flex;
// //   justify-content: center;
// //   align-items: center;
// //   min-height: 100vh;
// //   /* New Soft Dark Theme Background */
// //   background: linear-gradient(135deg, var(--color-background) 0%, #34495e 100%); 
// //   padding: 20px;
// // `;

// // // Split Layout Wrapper
// // const SplitCardWrapper = styled.div`
// //   display: grid;
// //   grid-template-columns: 1.2fr 1fr;
// //   width: 90%;
// //   max-width: 1000px;
// //   min-height: 550px;
  
// //   background: var(--color-card-bg); /* Soft Dark Card BG */
// //   border-radius: var(--border-radius-lg);
// //   box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5); /* Simple shadow */
// //   overflow: hidden;
// //   border: none; /* Border hata diya */

// //   @media (max-width: 850px) {
// //     grid-template-columns: 1fr;
// //     min-height: auto;
// //     max-width: 450px;
// //   }
// // `;

// // // Left Side: Motivation/Branding Box (Primary Color)
// // const LeftMotivationBox = styled.div`
// //   background: var(--color-primary); /* New Success Green */
// //   display: flex;
// //   flex-direction: column;
// //   justify-content: center;
// //   align-items: center;
// //   padding: 40px;
// //   text-align: center;
// //   color: var(--color-text-dark); 
  
// //   h1 {
// //     font-size: 2.5em;
// //     margin-bottom: 20px;
// //     text-shadow: none;
// //     color: white; /* Clean white text */
// //   }
// //   p {
// //     color: #ecf0f1; /* Light gray text */
// //     font-weight: 400;
// //   }

// //   @media (max-width: 850px) {
// //     display: none;
// //   }
// // `;

// // // Right Side: Login Form Box
// // const RightLoginForm = styled.div`
// //   padding: 60px 40px;
// //   text-align: center;
// //   background: var(--color-card-bg); /* Match card background */
  
// //   h2 {
// //     color: var(--color-secondary); /* Accent Blue */
// //     text-shadow: none;
// //     margin-bottom: 5px;
// //   }
// //   p {
// //     color: var(--color-text-light);
// //     margin-bottom: 30px;
// //   }
// // `;

// // const Input = styled.input`
// //   width: 100%;
// //   padding: 15px;
// //   margin: 15px 0;
// //   border: 1px solid #5d7c9a; /* Subtle border */
// //   background: var(--color-background); /* Darker input background */
// //   color: var(--color-text-light);
// //   border-radius: 8px;
// //   font-size: 1em;
// //   transition: all 0.2s ease; /* No slow delay */
  
// //   &::placeholder {
// //     color: #95a5a6;
// //   }
  
// //   &:focus {
// //     background: #34495e;
// //     border: 1px solid var(--color-primary); /* Green focus border */
// //     box-shadow: 0 0 5px rgba(76, 175, 80, 0.5);
// //     outline: none;
// //   }
// // `;

// // const SubmitButton = styled.button`
// //   background: var(--color-primary); /* Green Button */
// //   color: white;
// //   padding: 15px 25px;
// //   border: none;
// //   border-radius: 10px;
// //   margin-top: 30px;
// //   font-size: 1.1em;
// //   width: 100%;
// //   font-weight: bold;
// //   cursor: pointer;
// //   box-shadow: 0 4px 15px rgba(76, 175, 80, 0.4);
// //   transition: all 0.2s ease;
  
// //   &:hover {
// //     background: #388e3c; /* Darker Green on hover */
// //     box-shadow: 0 6px 20px rgba(76, 175, 80, 0.6);
// //     transform: translateY(-2px);
// //   }
// // `;

// // const SignupLink = styled.a`
// //     color: var(--color-secondary); /* Blue Link */
// //     text-decoration: none;
// //     font-weight: bold;
// //     transition: color 0.2s;
    
// //     &:hover {
// //         color: var(--color-primary); /* Hover par Green */
// //         text-decoration: underline;
// //     }
// // `;


// // const Login = ({ onLoginSuccess }) => {
// //     const navigate = useNavigate();
    
// //     const [email, setEmail] = useState('');
// //     const [password, setPassword] = useState('');

// //     const handleSubmit = (e) => {
// //         e.preventDefault();
        
// //         console.log(`Login attempt for ${email}`);
// //         onLoginSuccess(); 
        
// //         setTimeout(() => {
// //             navigate('/quiz'); 
// //         }, 300); // Quick transition
// //     };

// //     return (
// //         <FormContainer>
// //             <SplitCardWrapper>
// //                 {/* --- 1. LEFT SIDE: MOTIVATIONAL MESSAGE (Green Branding) --- */}
// //                 <LeftMotivationBox>
// //                     <h1>Success Starts Here 🚀</h1>
// //                     <p style={{ fontSize: '1.2em' }}>
// //                         "Find out what you know. And what you don't. <br/> 
// //                         Your score is your progress report."
// //                     </p>
// //                     <p style={{ marginTop: '30px' }}>
// //                         **Laar Campus Quiz Portal**
// //                     </p>
// //                 </LeftMotivationBox>

// //                 {/* --- 2. RIGHT SIDE: LOGIN FORM --- */}
// //                 <RightLoginForm>
// //                     <h2>Welcome Back!</h2>
// //                     <p>Enter your details to continue the challenge.</p>
// //                     <form onSubmit={handleSubmit}>
// //                         <Input 
// //                             type="email" 
// //                             placeholder="Student ID or Email" 
// //                             required 
// //                             value={email}
// //                             onChange={(e) => setEmail(e.target.value)}
// //                         />
// //                         <Input 
// //                             type="password" 
// //                             placeholder="Secure Password" 
// //                             required 
// //                             value={password}
// //                             onChange={(e) => setPassword(e.target.value)}
// //                         />
// //                         <SubmitButton type="submit">LOGIN & START</SubmitButton>
// //                     </form>
                    
// //                     <p style={{ marginTop: '30px', fontSize: '0.9em' }}>
// //                         New Student? <SignupLink href="/signup">Register Here</SignupLink>
// //                     </p>
// //                 </RightLoginForm>
// //             </SplitCardWrapper>
// //         </FormContainer>
// //     );
// // };

// // export default Login;

// import React, { useState } from 'react';
// import styled, { keyframes } from 'styled-components';
// import { useNavigate, Link } from 'react-router-dom';

// // --- Animations ---
// const pulseGlow = keyframes`
//   0%, 100% { box-shadow: 0 0 15px rgba(0,0,0,0.1), 0 0 5px var(--color-secondary); }
//   50% { box-shadow: 0 0 20px rgba(0,0,0,0.2), 0 0 8px var(--color-secondary); }
// `;

// // --- Styled Components (Minimalist Dark Theme) ---

// const FormContainer = styled.div`
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   min-height: 100vh;
//   background: linear-gradient(135deg, var(--color-background) 0%, #34495e 100%); 
//   padding: 20px;
// `;

// // Split Layout Wrapper
// const SplitCardWrapper = styled.div`
//   display: grid;
//   grid-template-columns: 1.2fr 1fr;
//   width: 90%;
//   max-width: 1000px;
//   min-height: 550px;
  
//   background: var(--color-card-bg); 
//   border-radius: var(--border-radius-lg);
//   box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
//   overflow: hidden;
//   animation: none; 

//   @media (max-width: 850px) {
//     grid-template-columns: 1fr;
//     min-height: auto;
//     max-width: 450px;
//   }
// `;

// // Left Side: Motivation/Branding Box (Primary Green)
// const LeftMotivationBox = styled.div`
//   background: var(--color-primary); 
//   display: flex;
//   flex-direction: column;
//   justify-content: center;
//   align-items: center;
//   padding: 40px;
//   text-align: center;
//   color: white;
  
//   h1 {
//     font-size: 2.5em;
//     margin-bottom: 20px;
//     text-shadow: none;
//     color: white;
//   }
//   p {
//     color: #ecf0f1;
//     font-weight: 400;
//   }

//   @media (max-width: 850px) {
//     display: none;
//   }
// `;

// // Right Side: Login Form Box
// const RightLoginForm = styled.div`
//   padding: 60px 40px;
//   text-align: center;
//   background: var(--color-card-bg);
  
//   @media (max-width: 850px) {
//     padding: 40px 30px;
//   }

//   h2 {
//     color: var(--color-secondary);
//     text-shadow: none;
//     margin-bottom: 5px;
//   }
//   p {
//     color: var(--color-text-light);
//     margin-bottom: 30px;
//   }
// `;

// const Input = styled.input`
//   width: 100%;
//   padding: 15px;
//   margin: 15px 0;
//   border: 1px solid #5d7c9a;
//   background: var(--color-background);
//   color: var(--color-text-light);
//   border-radius: 8px;
//   font-size: 1em;
//   transition: all 0.2s ease;
  
//   &::placeholder {
//     color: #95a5a6;
//   }
  
//   &:focus {
//     background: #34495e;
//     border: 1px solid var(--color-primary);
//     box-shadow: 0 0 5px rgba(76, 175, 80, 0.5);
//     outline: none;
//   }
// `;

// const SubmitButton = styled.button`
//   background: var(--color-primary);
//   color: white;
//   padding: 15px 25px;
//   border: none;
//   border-radius: 10px;
//   margin-top: 30px;
//   font-size: 1.1em;
//   width: 100%;
//   font-weight: bold;
//   cursor: pointer;
//   box-shadow: 0 4px 15px rgba(76, 175, 80, 0.4);
//   transition: all 0.2s ease;
  
//   &:hover {
//     background: #388e3c;
//     box-shadow: 0 6px 20px rgba(76, 175, 80, 0.6);
//     transform: translateY(-2px);
//   }
// `;

// const SignupLink = styled(Link)` /* Styled Link component use kiya */
//     color: var(--color-secondary);
//     text-decoration: none;
//     font-weight: bold;
//     transition: color 0.2s;
    
//     &:hover {
//         color: var(--color-primary);
//         text-decoration: underline;
//     }
// `;


// const Login = ({ onLoginSuccess }) => {
//     const navigate = useNavigate();
    
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');

//     const getDashboardPath = (role) => {
//         switch (role) {
//             case 'teacher': return '/teacher/dashboard';
//             case 'admin': return '/admin/dashboard';
//             default: return '/dashboard'; // Student
//         }
//     };

//     const determineRole = (email) => {
//         const lowerEmail = email.toLowerCase();
        
//         if (lowerEmail.startsWith('a-')) {
//             return 'admin';
//         } else if (lowerEmail.startsWith('t-')) {
//             return 'teacher';
//         } else {
//             return 'student';
//         }
//     };


//     const handleSubmit = (e) => {
//         e.preventDefault();
        
//         // 💡 1. DUMMY ROLE DETERMINATION based on keyword (t- or a-)
//         const determinedRole = determineRole(email);
        
//         // 2. Global state update (App.jsx mein)
//         // onLoginSuccess function ko role pass kiya
//         onLoginSuccess(determinedRole); 
        
//         // 3. Redirection to role-specific dashboard
//         const targetPath = getDashboardPath(determinedRole);
        
//         console.log(`Login successful. Role: ${determinedRole}. Redirecting to: ${targetPath}`);

//         setTimeout(() => {
//             navigate(targetPath, { replace: true });
//         }, 500);
//     };

//     return (
//         <FormContainer>
//             <SplitCardWrapper>
//                 {/* --- 1. LEFT SIDE: MOTIVATIONAL MESSAGE --- */}
//                 <LeftMotivationBox>
//                     <h1>Success Starts Here 🚀</h1>
//                     <p style={{ fontSize: '1.2em' }}>
//                         "Find out what you know. And what you don't. <br/> 
//                         Your score is your progress report."
//                     </p>
//                     <p style={{ marginTop: '30px' }}>
//                         **Laar Campus Quiz Portal**
//                     </p>
//                 </LeftMotivationBox>

//                 {/* --- 2. RIGHT SIDE: LOGIN FORM --- */}
//                 <RightLoginForm>
//                     <h2>🚀 Access Portal</h2>
//                     <p>Use special keywords: **t-** for Teacher, **a-** for Admin</p>
//                     <form onSubmit={handleSubmit}>
//                         <Input 
//                             type="email" 
//                             placeholder="Email (e.g., t-faizan@...)" 
//                             required 
//                             value={email}
//                             onChange={(e) => setEmail(e.target.value)}
//                         />
//                         <Input 
//                             type="password" 
//                             placeholder="Secure Password" 
//                             required 
//                             value={password}
//                             onChange={(e) => setPassword(e.target.value)}
//                         />
//                         <SubmitButton type="submit">LOGIN</SubmitButton>
//                     </form>
                    
//                     <p style={{ marginTop: '30px', fontSize: '0.9em' }}>
//                         New Student? <SignupLink to="/signup">Register Here</SignupLink>
//                     </p>
//                 </RightLoginForm>
//             </SplitCardWrapper>
//         </FormContainer>
//     );
// };

// export default Login;

// frontend/src/components/Login.jsx

// import React, { useState } from 'react';
// import styled from 'styled-components'; 
// import { useNavigate, Link } from 'react-router-dom'; // Link ko bhi import kar lete hain
// import axios from 'axios'; 

// // API ki base URL
// const API_BASE_URL = 'http://localhost:5000/api/users'; 

// // --- Styled Components (Aapka diya hua code, sirf Link ko theek kiya) ---

// const FormContainer = styled.div`
//     display: flex;
//     justify-content: center;
//     align-items: center;
//     min-height: 100vh;
//     background: linear-gradient(135deg, var(--color-background) 0%, #34495e 100%); 
//     padding: 20px;
// `;

// const SplitCardWrapper = styled.div`
//     display: grid;
//     grid-template-columns: 1.2fr 1fr;
//     width: 90%;
//     max-width: 1000px;
//     min-height: 550px;
//     background: var(--color-card-bg); 
//     border-radius: var(--border-radius-lg);
//     box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5); 
//     overflow: hidden;
//     border: none; 
//     @media (max-width: 850px) {
//         grid-template-columns: 1fr;
//         min-height: auto;
//         max-width: 450px;
//     }
// `;

// const LeftMotivationBox = styled.div`
//     background: var(--color-primary); 
//     display: flex;
//     flex-direction: column;
//     justify-content: center;
//     align-items: center;
//     padding: 40px;
//     text-align: center;
//     color: var(--color-text-dark); 
//     h1 {
//         font-size: 2.5em;
//         margin-bottom: 20px;
//         color: white; 
//     }
//     p {
//         color: #ecf0f1; 
//         font-weight: 400;
//     }
//     @media (max-width: 850px) {
//         display: none;
//     }
// `;

// const RightLoginForm = styled.div`
//     padding: 60px 40px;
//     text-align: center;
//     background: var(--color-card-bg); 
//     h2 {
//         color: var(--color-secondary); 
//         text-shadow: none;
//         margin-bottom: 5px;
//     }
//     p {
//         color: var(--color-text-light);
//         margin-bottom: 30px;
//     }
// `;

// const Input = styled.input`
//     width: 100%;
//     padding: 15px;
//     margin: 15px 0;
//     border: 1px solid #5d7c9a; 
//     background: var(--color-background); 
//     color: var(--color-text-light);
//     border-radius: 8px;
//     font-size: 1em;
//     transition: all 0.2s ease; 
//     &::placeholder {
//         color: #95a5a6;
//     }
//     &:focus {
//         background: #34495e;
//         border: 1px solid var(--color-primary); 
//         box-shadow: 0 0 5px rgba(76, 175, 80, 0.5);
//         outline: none;
//     }
// `;

// const SubmitButton = styled.button`
//     background: var(--color-primary); 
//     color: white;
//     padding: 15px 25px;
//     border: none;
//     border-radius: 10px;
//     margin-top: 30px;
//     font-size: 1.1em;
//     width: 100%;
//     font-weight: bold;
//     cursor: pointer;
//     box-shadow: 0 4px 15px rgba(76, 175, 80, 0.4);
//     transition: all 0.2s ease;
    
//     &:hover {
//         background: #388e3c; 
//         box-shadow: 0 6px 20px rgba(76, 175, 80, 0.6);
//         transform: translateY(-2px);
//     }
//     &:disabled {
//         background: #95a5a6;
//         cursor: not-allowed;
//         box-shadow: none;
//     }
// `;

// // FIX: Link component use kiya for React Router
// const SignupLink = styled(Link)`
//     color: var(--color-secondary); 
//     text-decoration: none;
//     font-weight: bold;
//     transition: color 0.2s;
    
//     &:hover {
//         color: var(--color-primary); 
//         text-decoration: underline;
//     }
// `;


// // --- Component Logic Start ---

// const Login = ({ onLoginSuccess }) => {
//     const navigate = useNavigate();
    
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [error, setError] = useState(''); 
//     const [loading, setLoading] = useState(false); 

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setError(''); 
//         setLoading(true);

//         try {
//             // BACKEND API CALL
//             const response = await axios.post(`${API_BASE_URL}/login`, {
//                 email,
//                 password,
//             });

//             const userData = response.data;

//             // ZAROORI FIX: Yahan data ko print karein taaki hum role pakad saken
//             console.log("--- FINAL USER DATA ---", userData);
//             console.log("--- FINAL USER ROLE ---", userData.role);
            
//             // 1. User data local storage mein save karein
//             localStorage.setItem('userInfo', JSON.stringify(userData));

//             // 2. Success callback
//             if (onLoginSuccess) {
//                 onLoginSuccess();
//             }

//             // 3. User ko uske Role ke hisaab se redirect karein
//             if (userData.role === 'admin') {
//                 navigate('/admin/dashboard'); // Admin Panel
//             } else if (userData.role === 'teacher') {
//                 navigate('/teacher/dashboard'); // Teacher Panel
//             } else {
//                 navigate('/quiz'); // Student Panel
//             }

//         } catch (err) {
//             // Error handling (Backend se aaya hua message dikhaao)
//             const errorMessage = err.response && err.response.data && err.response.data.message
//                 ? err.response.data.message
//                 : 'Login failed. Please check your network connection.';
            
//             setError(errorMessage);
//             console.error(errorMessage);

//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <FormContainer>
//             <SplitCardWrapper>
//                 {/* --- 1. LEFT SIDE: MOTIVATIONAL MESSAGE (Green Branding) --- */}
//                 <LeftMotivationBox>
//                     <h1>Success Starts Here 🚀</h1>
//                     <p style={{ fontSize: '1.2em' }}>
//                         "Find out what you know. And what you don't. <br/> 
//                         Your score is your progress report."
//                     </p>
//                     <p style={{ marginTop: '30px' }}>
//                         **Laar Campus Quiz Portal**
//                     </p>
//                 </LeftMotivationBox>

//                 {/* --- 2. RIGHT SIDE: LOGIN FORM --- */}
//                 <RightLoginForm>
//                     <h2>Welcome Back!</h2>
//                     <p>Enter your details to continue the challenge.</p>
                    
//                     {/* Error aur Loading Indicators */}
//                     {error && <p style={{ color: '#e74c3c', fontWeight: 'bold', marginBottom: '15px' }}>{error}</p>}
//                     {loading && <p style={{ color: '#2ecc71', marginBottom: '15px' }}>Logging in...</p>}

//                     <form onSubmit={handleSubmit}>
//                         <Input 
//                             type="email" 
//                             placeholder="Student ID or Email" 
//                             required 
//                             value={email}
//                             onChange={(e) => setEmail(e.target.value)}
//                         />
//                         <Input 
//                             type="password" 
//                             placeholder="Secure Password" 
//                             required 
//                             value={password}
//                             onChange={(e) => setPassword(e.target.value)}
//                         />
//                         <SubmitButton type="submit" disabled={loading}>
//                             {loading ? 'WAITING...' : 'LOGIN & START'}
//                         </SubmitButton>
//                     </form>
                    
//                     <p style={{ marginTop: '30px', fontSize: '0.9em' }}>
//                         New Student? <SignupLink to="/signup">Register Here</SignupLink> 
//                     </p>
//                 </RightLoginForm>
//             </SplitCardWrapper>
//         </FormContainer>
//     );
// };

// export default Login;


// frontend/src/components/Login.jsx

import React, { useState } from 'react';
import styled from 'styled-components'; 
// Link ko import kiya for correct routing
import { useNavigate, Link } from 'react-router-dom'; 
import axios from 'axios'; 

// API ki base URL
const API_BASE_URL = 'http://localhost:5000/api/users'; 

// --- Styled Components (Aapka diya hua code, sirf Link ko theek kiya) ---

const FormContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background: linear-gradient(135deg, var(--color-background) 0%, #34495e 100%); 
    padding: 20px;
`;

const SplitCardWrapper = styled.div`
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    width: 90%;
    max-width: 1000px;
    min-height: 550px;
    background: var(--color-card-bg); 
    border-radius: var(--border-radius-lg);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5); 
    overflow: hidden;
    border: none; 
    @media (max-width: 850px) {
        grid-template-columns: 1fr;
        min-height: auto;
        max-width: 450px;
    }
`;

const LeftMotivationBox = styled.div`
    background: var(--color-primary); 
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 40px;
    text-align: center;
    color: var(--color-text-dark); 
    h1 {
        font-size: 2.5em;
        margin-bottom: 20px;
        color: white; 
    }
    p {
        color: #ecf0f1; 
        font-weight: 400;
    }
    @media (max-width: 850px) {
        display: none;
    }
`;

const RightLoginForm = styled.div`
    padding: 60px 40px;
    text-align: center;
    background: var(--color-card-bg); 
    h2 {
        color: var(--color-secondary); 
        text-shadow: none;
        margin-bottom: 5px;
    }
    p {
        color: var(--color-text-light);
        margin-bottom: 30px;
    }
`;

const Input = styled.input`
    width: 100%;
    padding: 15px;
    margin: 15px 0;
    border: 1px solid #5d7c9a; 
    background: var(--color-background); 
    color: var(--color-text-light);
    border-radius: 8px;
    font-size: 1em;
    transition: all 0.2s ease; 
    &::placeholder {
        color: #95a5a6;
    }
    &:focus {
        background: #34495e;
        border: 1px solid var(--color-primary); 
        box-shadow: 0 0 5px rgba(76, 175, 80, 0.5);
        outline: none;
    }
`;

const SubmitButton = styled.button`
    background: var(--color-primary); 
    color: white;
    padding: 15px 25px;
    border: none;
    border-radius: 10px;
    margin-top: 30px;
    font-size: 1.1em;
    width: 100%;
    font-weight: bold;
    cursor: pointer;
    box-shadow: 0 4px 15px rgba(76, 175, 80, 0.4);
    transition: all 0.2s ease;
    
    &:hover {
        background: #388e3c; 
        box-shadow: 0 6px 20px rgba(76, 175, 80, 0.6);
        transform: translateY(-2px);
    }
    &:disabled {
        background: #95a5a6;
        cursor: not-allowed;
        box-shadow: none;
    }
`;

// FIX: Link component use kiya for React Router
const SignupLink = styled(Link)`
    color: var(--color-secondary); 
    text-decoration: none;
    font-weight: bold;
    transition: color 0.2s;
    
    &:hover {
        color: var(--color-primary); 
        text-decoration: underline;
    }
`;


// --- Component Logic Start ---

const Login = ({ onLoginSuccess }) => {
    const navigate = useNavigate();
    
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(''); 
    const [loading, setLoading] = useState(false); 

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); 
        setLoading(true);

        try {
            // BACKEND API CALL
            const response = await axios.post(`${API_BASE_URL}/login`, {
                email,
                password,
            });

            const userData = response.data;

            // Diagnostic check (Abhi bhi console mein dikhega)
            console.log("--- FINAL USER DATA ---", userData);
            console.log("--- FINAL USER ROLE ---", userData.role);
            
            // 1. User data local storage mein save karein
            localStorage.setItem('userInfo', JSON.stringify(userData));

            // 2. Success callback
            if (onLoginSuccess) {
                onLoginSuccess();
            }

            // 3. User ko uske Role ke hisaab se redirect karein (FIXED PATHS)
            if (userData.role === 'admin') {
                navigate('/admin'); // Redirecting to /admin path
            } else if (userData.role === 'teacher') {
                navigate('/teacher'); // Redirecting to /teacher path
            } else {
                navigate('/quiz'); // Student Panel
            }

        } catch (err) {
            // Error handling 
            const errorMessage = err.response && err.response.data && err.response.data.message
                ? err.response.data.message
                : 'Login failed. Please check your network connection.';
            
            setError(errorMessage);
            console.error(errorMessage);

        } finally {
            setLoading(false);
        }
    };

    return (
        <FormContainer>
            <SplitCardWrapper>
                {/* --- 1. LEFT SIDE: MOTIVATIONAL MESSAGE (Green Branding) --- */}
                <LeftMotivationBox>
                    <h1>Success Starts Here 🚀</h1>
                    <p style={{ fontSize: '1.2em' }}>
                        "Find out what you know. And what you don't. <br/> 
                        Your score is your progress report."
                    </p>
                    <p style={{ marginTop: '30px' }}>
                        **Laar Campus Quiz Portal**
                    </p>
                </LeftMotivationBox>

                {/* --- 2. RIGHT SIDE: LOGIN FORM --- */}
                <RightLoginForm>
                    <h2>Welcome Back!</h2>
                    <p>Enter your details to continue the challenge.</p>
                    
                    {/* Error aur Loading Indicators */}
                    {error && <p style={{ color: '#e74c3c', fontWeight: 'bold', marginBottom: '15px' }}>{error}</p>}
                    {loading && <p style={{ color: '#2ecc71', marginBottom: '15px' }}>Logging in...</p>}

                    <form onSubmit={handleSubmit}>
                        <Input 
                            type="email" 
                            placeholder="Student ID or Email" 
                            required 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <Input 
                            type="password" 
                            placeholder="Secure Password" 
                            required 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <SubmitButton type="submit" disabled={loading}>
                            {loading ? 'WAITING...' : 'LOGIN & START'}
                        </SubmitButton>
                    </form>
                    
                    <p style={{ marginTop: '30px', fontSize: '0.9em' }}>
                        New Student? <SignupLink to="/signup">Register Here</SignupLink> 
                    </p>
                </RightLoginForm>
            </SplitCardWrapper>
        </FormContainer>
    );
};

export default Login;