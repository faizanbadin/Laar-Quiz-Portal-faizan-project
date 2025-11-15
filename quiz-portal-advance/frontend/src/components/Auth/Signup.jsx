

// // // // // // export default Signup;
// // // // // import React, { useState } from 'react';
// // // // // import styled, { keyframes } from 'styled-components';
// // // // // import { useNavigate } from 'react-router-dom';

// // // // // // --- Static Data ---
// // // // // const SEMESTER_OPTIONS = Array.from({ length: 8 }, (_, i) => `${i + 1}${i === 0 ? 'st' : i === 1 ? 'nd' : i === 2 ? 'rd' : 'th'} Semester`);
// // // // // const DEPT_OPTIONS = ["English", "Computer Science", "Finance", "Accounting", "BBA"];

// // // // // // --- Animations ---
// // // // // const pulseGlow = keyframes`
// // // // //   0%, 100% { box-shadow: 0 0 15px var(--color-primary), 0 0 5px var(--color-secondary); }
// // // // //   50% { box-shadow: 0 0 25px var(--color-primary), 0 0 10px var(--color-secondary); }
// // // // // `;

// // // // // // --- Styled Components ---

// // // // // const FormContainer = styled.div`
// // // // //   display: flex;
// // // // //   justify-content: center;
// // // // //   align-items: center;
// // // // //   min-height: 100vh;
// // // // //   background: linear-gradient(135deg, #0f0f20 0%, #1a1a2e 100%); 
// // // // // `;

// // // // // const SplitCardWrapper = styled.div`
// // // // //   display: grid;
// // // // //   grid-template-columns: 1fr 1.2fr;
// // // // //   width: 90%;
// // // // //   max-width: 1100px; 
// // // // //   min-height: 600px;
  
// // // // //   background: rgba(44, 44, 75, 0.5); 
// // // // //   border-radius: var(--border-radius-lg);
// // // // //   border: 2px solid var(--color-primary); 
// // // // //   box-shadow: 0 0 30px rgba(93, 124, 251, 0.4); 
// // // // //   backdrop-filter: blur(10px);
// // // // //   overflow: hidden;
// // // // //   animation: ${pulseGlow} 3s infinite alternate;

// // // // //   @media (max-width: 850px) {
// // // // //     grid-template-columns: 1fr; 
// // // // //     min-height: auto;
// // // // //     max-width: 450px;
// // // // //   }
// // // // // `;

// // // // // const LeftMotivationBox = styled.div`
// // // // //   background: var(--color-primary); 
// // // // //   display: flex;
// // // // //   flex-direction: column;
// // // // //   justify-content: center;
// // // // //   align-items: center;
// // // // //   padding: 40px;
// // // // //   text-align: center;
// // // // //   color: white; 
  
// // // // //   h1 {
// // // // //     font-size: 2.5em;
// // // // //     margin-bottom: 20px;
// // // // //     color: var(--color-background); 
// // // // //   }
// // // // //   p {
// // // // //       color: var(--color-background); 
// // // // //       font-weight: 600;
// // // // //   }

// // // // //   @media (max-width: 850px) {
// // // // //     display: none;
// // // // //   }
// // // // // `;

// // // // // const RightSignupForm = styled.div`
// // // // //   padding: 40px; 
// // // // //   text-align: center;
// // // // //   overflow-y: auto; 

// // // // //   h2 {
// // // // //     color: var(--color-secondary); 
// // // // //     text-shadow: 0 0 5px var(--color-secondary);
// // // // //     margin-bottom: 5px;
// // // // //   }
// // // // //   p {
// // // // //     color: var(--color-text-light);
// // // // //     margin-bottom: 20px;
// // // // //   }
// // // // // `;

// // // // // const FormRow = styled.div`
// // // // //     display: flex;
// // // // //     gap: 15px;

// // // // //     & > input, & > select {
// // // // //         width: 50%;
// // // // //     }

// // // // //     /* Roll Number field ko full width deni hai */
// // // // //     &.full-width > input, &.full-width > select {
// // // // //         width: 100%;
// // // // //     }

// // // // //     @media (max-width: 600px) {
// // // // //         flex-direction: column;
// // // // //         & > input, & > select {
// // // // //             width: 100%;
// // // // //         }
// // // // //     }
// // // // // `;

// // // // // // Input base styling
// // // // // const Input = styled.input`
// // // // //   width: 100%;
// // // // //   padding: 15px;
// // // // //   margin: 10px 0; 
// // // // //   border: none;
// // // // //   background: rgba(255, 255, 255, 0.1);
// // // // //   color: var(--color-text-light);
// // // // //   border-radius: 8px;
// // // // //   font-size: 1em;
  
// // // // //   &::placeholder {
// // // // //     color: rgba(255, 255, 255, 0.5);
// // // // //   }
  
// // // // //   &:focus {
// // // // //     background: rgba(255, 255, 255, 0.2);
// // // // //     border: 1px solid var(--color-primary);
// // // // //     box-shadow: 0 0 8px var(--color-primary);
// // // // //     outline: none;
// // // // //   }
// // // // // `;
// // // // // const Select = styled.select`
// // // // //   width: 100%;
// // // // //   padding: 15px;
// // // // //   margin: 10px 0;
// // // // //   font-size: 1em;
// // // // //   font-weight: 500;
// // // // //   color: #f2f2f2;
// // // // //   background: rgba(255, 255, 255, 0.08);
// // // // //   border: 2px solid transparent;
// // // // //   border-radius: 10px;
// // // // //   backdrop-filter: blur(8px);
// // // // //   transition: all 0.3s ease;
// // // // //   cursor: pointer;

// // // // //   /* Gradient border effect */
// // // // //   background-image: 
// // // // //     linear-gradient(to right, rgba(255,255,255,0.08), rgba(255,255,255,0.08)), 
// // // // //     // linear-gradient(120deg, #5d7cfb, #00d4ff, #5d7cfb);
// // // // //   background-origin: border-box;
// // // // //   background-clip: padding-box, border-box;

// // // // //   /* Dropdown arrow */
// // // // //   appearance: none;
// // // // //   background-repeat: no-repeat;
// // // // //   background-position: right 15px center;
// // // // //   background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%23f2f2f2'%3e%3cpath d='M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z'/%3e%3c/svg%3e");

// // // // //   &:hover {
// // // // //     // transform: scale(1.02);
// // // // //     // background-image:
// // // // //     //   linear-gradient(to right, rgba(255,255,255,0.12), rgba(255,255,255,0.12)), 
// // // // //     //   linear-gradient(120deg, #00d4ff, #5d7cfb, #00d4ff);
// // // // //     // box-shadow: 0 0 15px rgba(93, 124, 251, 0.4);
// // // // //   }

// // // // //   &:focus {
// // // // //     outline: none;
// // // // //     border: 2px solid transparent;
// // // // //     background-image:
// // // // //       linear-gradient(to right, rgba(255,255,255,0.15), rgba(255,255,255,0.15)), 
// // // // //     //   linear-gradient(120deg, #00d4ff, #5d7cfb, #00d4ff);
// // // // //     // box-shadow: 0 0 18px rgba(0, 212, 255, 0.4);
// // // // //   }

// // // // //   option {
// // // // //     background-color: #1a1a2e;
// // // // //     color: #e0e0e0;
// // // // //     padding: 12px;
// // // // //     border: none;
// // // // //   }
// // // // // `;


// // // // // const SubmitButton = styled.button`
// // // // //   background: var(--color-primary);
// // // // //   color: white; 
// // // // //   padding: 15px 25px;
// // // // //   border: none;
// // // // //   border-radius: 10px;
// // // // //   margin-top: 30px;
// // // // //   font-size: 1.1em;
// // // // //   width: 100%;
// // // // //   font-weight: bold;
// // // // //   cursor: pointer;
// // // // //   box-shadow: 0 0 15px rgba(93, 124, 251, 0.5);
// // // // //   transition: all 0.3s ease-in-out;
  
// // // // //   &:hover {
// // // // //     background: var(--color-secondary); 
// // // // //     box-shadow: 0 0 20px var(--color-secondary);
// // // // //     transform: translateY(-2px);
// // // // //     color: var(--color-card-bg); 
// // // // //   }
// // // // // `;

// // // // // const LoginLink = styled.a`
// // // // //     color: var(--color-primary); 
// // // // //     text-decoration: none;
// // // // //     font-weight: bold;
    
// // // // //     &:hover {
// // // // //         text-decoration: underline;
// // // // //     }
// // // // // `;


// // // // // const Signup = () => {
// // // // //     const navigate = useNavigate();

// // // // //     const [formData, setFormData] = useState({
// // // // //         name: '',
// // // // //         rollNumber: '', 
// // // // //         email: '',
// // // // //         department: '',
// // // // //         semester: '',
// // // // //         password: '',
// // // // //         confirmPassword: '',
// // // // //     });
    
// // // // //     const handleChange = (e) => {
// // // // //         const { name, value } = e.target;
// // // // //         setFormData(prev => ({ ...prev, [name]: value }));
// // // // //     };

// // // // //     const handleSubmit = (e) => {
// // // // //         e.preventDefault();
        
// // // // //         if (formData.password !== formData.confirmPassword) {
// // // // //             alert("Password aur Confirm Password match nahi kar rahe!");
// // // // //             return;
// // // // //         }

// // // // //         if (!formData.department || !formData.semester) {
// // // // //             alert("Kripya Department aur Semester dono chunein.");
// // // // //             return;
// // // // //         }

// // // // //         console.log("Signup Data Submitted:", formData);
        
// // // // //         // Simulating successful signup response from Spring Boot
// // // // //         setTimeout(() => {
// // // // //             alert("Registration Successful! Ab aap login kar sakte hain.");
// // // // //             navigate('/login'); 
// // // // //         }, 1000); 
// // // // //     };

// // // // //     return (
// // // // //         <FormContainer>
// // // // //             <SplitCardWrapper>
// // // // //                 {/* --- 1. LEFT SIDE: MOTIVATIONAL MESSAGE --- */}
// // // // //                 <LeftMotivationBox>
// // // // //                     <h1 style={{ color: 'var(--color-background)' }}>Start Your Journey 🎓</h1>
// // // // //                     <p style={{ fontSize: '1.2em' }}>
// // // // //                         "Apni knowledge ka imtehan lene ke liye register karein. <br/> 
// // // // //                         Future ka aagaaz yahin se hota hai!"
// // // // //                     </p>
// // // // //                     <p style={{ marginTop: '30px' }}>
// // // // //                         **Laar Campus (Badin) Student Registration**
// // // // //                     </p>
// // // // //                 </LeftMotivationBox>

// // // // //                 {/* --- 2. RIGHT SIDE: SIGNUP FORM --- */}
// // // // //                 <RightSignupForm>
// // // // //                     <h2>✨ Naye Student's Registration</h2>
// // // // //                     <p></p>
// // // // //                     <form onSubmit={handleSubmit}>
                        
// // // // //                         {/* 1. Name Input */}
// // // // //                         <Input 
// // // // //                             type="text" 
// // // // //                             name="name"
// // // // //                             placeholder="Full Name" 
// // // // //                             required 
// // // // //                             value={formData.name}
// // // // //                             onChange={handleChange}
// // // // //                         />
                        
// // // // //                         {/* 2. Roll Number Input (Full Width) */}
// // // // //                         <FormRow className="full-width">
// // // // //                             <Input 
// // // // //                                 type="text" 
// // // // //                                 name="rollNumber"
// // // // //                                 placeholder="Roll Number (e.g., 2K23/BLCS/18)" 
// // // // //                                 required 
// // // // //                                 value={formData.rollNumber}
// // // // //                                 onChange={handleChange}
// // // // //                             />
// // // // //                         </FormRow>

// // // // //                         {/* 3. Email Input */}
// // // // //                         <Input 
// // // // //                             type="email" 
// // // // //                             name="email"
// // // // //                             placeholder="Valid Email Address" 
// // // // //                             required 
// // // // //                             value={formData.email}
// // // // //                             onChange={handleChange}
// // // // //                         />

// // // // //                         {/* 4. Department and Semester Dropdowns */}
// // // // //                         <FormRow>
// // // // //                             {/* Department Dropdown */}
// // // // //                             <Select
// // // // //                                 name="department"
// // // // //                                 required
// // // // //                                 value={formData.department}
// // // // //                                 onChange={handleChange}
// // // // //                             >
// // // // //                                 <option value="" disabled>-- Department Chunein --</option>
// // // // //                                 {DEPT_OPTIONS.map((dept) => (
// // // // //                                     <option key={dept} value={dept}>
// // // // //                                         {dept}
// // // // //                                     </option>
// // // // //                                 ))}
// // // // //                             </Select>
                            
// // // // //                             {/* Semester Dropdown */}
// // // // //                             <Select
// // // // //                                 name="Semester"
// // // // //                                 required
// // // // //                                 value={formData.semester}
// // // // //                                 onChange={handleChange}
// // // // //                             >
// // // // //                                 <option value="" disabled>-- Semester Chunein --</option>
// // // // //                                 {SEMESTER_OPTIONS.map((semester) => (
// // // // //                                     <option key={semester} value={semester}>
// // // // //                                         {semester}
// // // // //                                     </option>
// // // // //                                 ))}
// // // // //                             </Select>
// // // // //                         </FormRow>

// // // // //                         {/* 5. Password and Confirm Password */}
// // // // //                         <FormRow>
// // // // //                             <Input 
// // // // //                                 type="password" 
// // // // //                                 name="password"
// // // // //                                 placeholder="New Password (Min 6 chars)" 
// // // // //                                 required 
// // // // //                                 value={formData.password}
// // // // //                                 onChange={handleChange}
// // // // //                                 minLength="6"
// // // // //                             />
// // // // //                             <Input 
// // // // //                                 type="password" 
// // // // //                                 name="confirmPassword"
// // // // //                                 placeholder="Confirm Password" 
// // // // //                                 required 
// // // // //                                 value={formData.confirmPassword}
// // // // //                                 onChange={handleChange}
// // // // //                                 minLength="6"
// // // // //                             />
// // // // //                         </FormRow>

// // // // //                         <SubmitButton type="submit">Register & Access Portal</SubmitButton>
// // // // //                     </form>
                    
// // // // //                     <p style={{ marginTop: '30px', fontSize: '0.9em' }}>
// // // // //                         Pehle se account hai? <LoginLink href="/login">Login Karein</LoginLink>
// // // // //                     </p>
// // // // //                 </RightSignupForm>
// // // // //             </SplitCardWrapper>
// // // // //         </FormContainer>
// // // // //     );
// // // // // };

// // // // // export default Signup;

// // // // // ... baaki imports aur styled components ...

// // // // const Signup = () => {
// // // //     const navigate = useNavigate();

// // // //     // 💡 FIX APPLIED HERE: Initial values ko empty string ("") se hata kar null rakha gaya hai.
// // // //     // Ya phir, aap isko seedha mat define karein, React khud undefined/null maanega
// // // //     const [formData, setFormData] = useState({
// // // //         name: '',
// // // //         rollNumber: '',
// // // //         email: '',
// // // //         department: '', // Ya toh "" ya "" ko hata dein
// // // //         semester: '',   // Ya toh "" ya "" ko hata dein
// // // //         password: '',
// // // //         confirmPassword: '',
// // // //     });
    
// // // //     const handleChange = (e) => {
// // // //         const { name, value } = e.target;
// // // //         setFormData(prev => ({ ...prev, [name]: value }));
// // // //     };

// // // //     const handleSubmit = (e) => {
// // // //         e.preventDefault();
        
// // // //         // ... validation logic (same as before) ...
// // // //         if (formData.password !== formData.confirmPassword) {
// // // //             alert("Password aur Confirm Password match nahi kar rahe!");
// // // //             return;
// // // //         }

// // // //         if (!formData.department || !formData.semester) {
// // // //             alert("Kripya Department aur Semester dono chunein.");
// // // //             return;
// // // //         }

// // // //         console.log("Signup Data Submitted:", formData);
        
// // // //         // Simulating successful signup response from Spring Boot
// // // //         setTimeout(() => {
// // // //             alert("Registration Successful! Ab aap login kar sakte hain.");
// // // //             navigate('/login'); 
// // // //         }, 1000); 
// // // //     };

// // // //     return (
// // // //         // ... baaki JSX structure (FormContainer, SplitCardWrapper, etc.) ...
// // // //         <FormContainer>
// // // //             <SplitCardWrapper>
// // // //                 {/* ... LeftMotivationBox ... */}
// // // //                 <RightSignupForm>
// // // //                     {/* ... form elements ... */}
// // // //                     <form onSubmit={handleSubmit}>
                        
// // // //                         {/* 1. Name Input */}
// // // //                         <Input 
// // // //                             type="text" 
// // // //                             name="name"
// // // //                             placeholder="Poora Naam" 
// // // //                             required 
// // // //                             value={formData.name}
// // // //                             onChange={handleChange}
// // // //                         />

// // // //                         {/* 2. Roll Number Input */}
// // // //                         <FormRow className="full-width">
// // // //                             <Input 
// // // //                                 type="text" 
// // // //                                 name="rollNumber"
// // // //                                 placeholder="Roll Number (e.g., 2K23/BLCS/18)" 
// // // //                                 required 
// // // //                                 value={formData.rollNumber}
// // // //                                 onChange={handleChange}
// // // //                             />
// // // //                         </FormRow>

// // // //                         {/* 3. Email Input */}
// // // //                         <Input 
// // // //                             type="email" 
// // // //                             name="email"
// // // //                             placeholder="Valid Email Address" 
// // // //                             required 
// // // //                             value={formData.email}
// // // //                             onChange={handleChange}
// // // //                         />

// // // //                         {/* 4. Department and Semester Dropdowns */}
// // // //                         <FormRow>
// // // //                             {/* Department Dropdown */}
// // // //                             <Select
// // // //                                 name="department"
// // // //                                 required
// // // //                                 value={formData.department} // Value is "" initially
// // // //                                 onChange={handleChange}
// // // //                             >
// // // //                                 {/* 💡 Value empty hai, state bhi empty hai, yahi masla karta hai */}
// // // //                                 <option value="" disabled>-- Department Chunein --</option> 
// // // //                                 {DEPT_OPTIONS.map((dept) => (
// // // //                                     <option key={dept} value={dept}>{dept}</option>
// // // //                                 ))}
// // // //                             </Select>
                            
// // // //                             {/* Semester Dropdown */}
// // // //                             <Select
// // // //                                 name="semester"
// // // //                                 required
// // // //                                 value={formData.semester} // Value is "" initially
// // // //                                 onChange={handleChange}
// // // //                             >
// // // //                                 <option value="" disabled>-- Semester Chunein --</option>
// // // //                                 {SEMESTER_OPTIONS.map((semester) => (
// // // //                                     <option key={semester} value={semester}>{semester}</option>
// // // //                                 ))}
// // // //                             </Select>
// // // //                         </FormRow>

// // // //                         {/* ... Password fields and Submit Button ... */}
// // // //                         <FormRow>
// // // //                             <Input type="password" name="password" placeholder="Naya Password (Min 6 chars)" required value={formData.password} onChange={handleChange} minLength="6" />
// // // //                             <Input type="password" name="confirmPassword" placeholder="Confirm Password" required value={formData.confirmPassword} onChange={handleChange} minLength="6" />
// // // //                         </FormRow>

// // // //                         <SubmitButton type="submit">Register & Access Portal</SubmitButton>
// // // //                     </form>
                    
// // // //                     <p style={{ marginTop: '30px', fontSize: '0.9em' }}>
// // // //                         Pehle se account hai? <LoginLink href="/login">Login Karein</LoginLink>
// // // //                     </p>
// // // //                 </RightSignupForm>
// // // //             </SplitCardWrapper>
// // // //         </FormContainer>
// // // //     );
// // // // };

// // // // export default Signup;

// // // import React, { useState } from 'react';
// // // import styled, { keyframes } from 'styled-components';
// // // import { useNavigate, Link } from 'react-router-dom'; // useNavigate aur Link dono zaroori hain

// // // // --- Static Data ---
// // // const SEMESTER_OPTIONS = Array.from({ length: 8 }, (_, i) => `${i + 1}${i === 0 ? 'st' : i === 1 ? 'nd' : i === 2 ? 'rd' : 'th'} Semester`);
// // // const DEPT_OPTIONS = ["English", "Computer Science", "Finance", "Accounting", "BBA"];

// // // // --- Animations ---
// // // const pulseGlow = keyframes`
// // //   0%, 100% { box-shadow: 0 0 15px var(--color-primary), 0 0 5px var(--color-secondary); }
// // //   50% { box-shadow: 0 0 25px var(--color-primary), 0 0 10px var(--color-secondary); }
// // // `;

// // // // --- Styled Components ---

// // // const FormContainer = styled.div`
// // //   display: flex;
// // //   justify-content: center;
// // //   align-items: center;
// // //   min-height: 100vh;
// // //   background: linear-gradient(135deg, #0f0f20 0%, #1a1a2e 100%); 
// // // `;

// // // const SplitCardWrapper = styled.div`
// // //   display: grid;
// // //   grid-template-columns: 1fr 1.2fr;
// // //   width: 90%;
// // //   max-width: 1100px; 
// // //   min-height: 600px;
  
// // //   background: rgba(44, 44, 75, 0.5); 
// // //   border-radius: var(--border-radius-lg);
// // //   border: 2px solid var(--color-primary); 
// // //   box-shadow: 0 0 30px rgba(93, 124, 251, 0.4); 
// // //   backdrop-filter: blur(10px);
// // //   overflow: hidden;
// // //   animation: ${pulseGlow} 3s infinite alternate;

// // //   @media (max-width: 850px) {
// // //     grid-template-columns: 1fr; 
// // //     min-height: auto;
// // //     max-width: 450px;
// // //   }
// // // `;

// // // const LeftMotivationBox = styled.div`
// // //   background: var(--color-primary); 
// // //   display: flex;
// // //   flex-direction: column;
// // //   justify-content: center;
// // //   align-items: center;
// // //   padding: 40px;
// // //   text-align: center;
// // //   color: white; 
  
// // //   h1 {
// // //     font-size: 2.5em;
// // //     margin-bottom: 20px;
// // //     color: var(--color-background); 
// // //   }
// // //   p {
// // //       color: var(--color-background); 
// // //       font-weight: 600;
// // //   }

// // //   @media (max-width: 850px) {
// // //     display: none;
// // //   }
// // // `;

// // // const RightSignupForm = styled.div`
// // //   padding: 40px; 
// // //   text-align: center;
// // //   overflow-y: auto; 

// // //   h2 {
// // //     color: var(--color-secondary); 
// // //     text-shadow: 0 0 5px var(--color-secondary);
// // //     margin-bottom: 5px;
// // //   }
// // //   p {
// // //     color: var(--color-text-light);
// // //     margin-bottom: 20px;
// // //   }
// // // `;

// // // const FormRow = styled.div`
// // //     display: flex;
// // //     gap: 15px;

// // //     & > input, & > select {
// // //         width: 50%;
// // //     }

// // //     &.full-width > input, &.full-width > select {
// // //         width: 100%;
// // //     }

// // //     @media (max-width: 600px) {
// // //         flex-direction: column;
// // //         & > input, & > select {
// // //             width: 100%;
// // //         }
// // //     }
// // // `;

// // // const Input = styled.input`
// // //   width: 100%;
// // //   padding: 15px;
// // //   margin: 10px 0; 
// // //   border: none;
// // //   background: rgba(255, 255, 255, 0.1);
// // //   color: var(--color-text-light);
// // //   border-radius: 8px;
// // //   font-size: 1em;
  
// // //   &::placeholder {
// // //     color: rgba(255, 255, 255, 0.5);
// // //   }
  
// // //   &:focus {
// // //     background: rgba(255, 255, 255, 0.2);
// // //     border: 1px solid var(--color-primary);
// // //     box-shadow: 0 0 8px var(--color-primary);
// // //     outline: none;
// // //   }
// // // `;

// // // const Select = styled.select`
// // //     ${Input} 
// // //     padding: 15px;
// // //     margin: 10px 0;
    
// // //     appearance: none; 
// // //     cursor: pointer;
    
// // //     background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%23e0e0e0'%3e%3cpath d='M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z'/%3e%3c/svg%3e");
// // //     background-repeat: no-repeat;
// // //     background-position: right 15px center;
// // //     padding-right: 40px;

// // //     border: 1px solid rgba(255, 255, 255, 0.1); 

// // //     &:focus {
// // //         border: 1px solid var(--color-secondary);
// // //         box-shadow: 0 0 8px var(--color-secondary);
// // //         outline: none;
// // //     }

// // //     option {
// // //         background-color: var(--color-card-bg); 
// // //         color: var(--color-text-light);
// // //         padding: 10px;
// // //     }
// // // `;


// // // const SubmitButton = styled.button`
// // //   background: var(--color-primary);
// // //   color: white; 
// // //   padding: 15px 25px;
// // //   border: none;
// // //   border-radius: 10px;
// // //   margin-top: 30px;
// // //   font-size: 1.1em;
// // //   width: 100%;
// // //   font-weight: bold;
// // //   cursor: pointer;
// // //   box-shadow: 0 0 15px rgba(93, 124, 251, 0.5);
// // //   transition: all 0.3s ease-in-out;
  
// // //   &:hover {
// // //     background: var(--color-secondary); 
// // //     box-shadow: 0 0 20px var(--color-secondary);
// // //     transform: translateY(-2px);
// // //     color: var(--color-card-bg); 
// // //   }
// // // `;

// // // // FIX: LoginLink ko styled(Link) se define karte hain.
// // // const LoginLink = styled(Link)` 
// // //     color: var(--color-primary); 
// // //     text-decoration: none;
// // //     font-weight: bold;
    
// // //     &:hover {
// // //         text-decoration: underline;
// // //     }
// // // `;


// // // const Signup = () => {
// // //     const navigate = useNavigate();

// // //     const [formData, setFormData] = useState({
// // //         name: '',
// // //         rollNumber: '',
// // //         email: '',
// // //         department: '',
// // //         semester: '',
// // //         password: '',
// // //         confirmPassword: '',
// // //     });
    
// // //     const handleChange = (e) => {
// // //         const { name, value } = e.target;
// // //         setFormData(prev => ({ ...prev, [name]: value }));
// // //     };

// // //     const handleSubmit = (e) => {
// // //         e.preventDefault();
        
// // //         if (formData.password !== formData.confirmPassword) {
// // //             alert("Password aur Confirm Password match nahi kar rahe!");
// // //             return;
// // //         }

// // //         if (!formData.department || !formData.semester) {
// // //             alert("Kripya Department aur Semester dono chunein.");
// // //             return;
// // //         }

// // //         console.log("Signup Data Submitted:", formData);
        
// // //         // Simulating successful signup response from Spring Boot
// // //         setTimeout(() => {
// // //             alert("Registration Successful! Ab aap login kar sakte hain.");
// // //             navigate('/login'); 
// // //         }, 1000); 
// // //     };

// // //     return (
// // //         <FormContainer>
// // //             <SplitCardWrapper>
// // //                 {/* --- 1. LEFT SIDE: MOTIVATIONAL MESSAGE --- */}
// // //                 <LeftMotivationBox>
// // //                     <h1 style={{ color: 'var(--color-background)' }}>Start Your Journey 🎓</h1>
// // //                     <p style={{ fontSize: '1.2em' }}>
// // //                         "Apni knowledge ka imtehan lene ke liye register karein. <br/> 
// // //                         Future ka aagaaz yahin se hota hai!"
// // //                     </p>
// // //                     <p style={{ marginTop: '30px' }}>
// // //                         **Laar Campus (Badin) Student Registration**
// // //                     </p>
// // //                 </LeftMotivationBox>

// // //                 {/* --- 2. RIGHT SIDE: SIGNUP FORM --- */}
// // //                 <RightSignupForm>
// // //                     <h2>✨ Naye Student Ka Registration</h2>
// // //                     <p>Apni poori jaankari dakhil karein</p>
// // //                     <form onSubmit={handleSubmit}>
                        
// // //                         {/* 1. Name Input */}
// // //                         <Input 
// // //                             type="text" 
// // //                             name="name"
// // //                             placeholder="Poora Naam" 
// // //                             required 
// // //                             value={formData.name}
// // //                             onChange={handleChange}
// // //                         />

// // //                         {/* 2. Roll Number Input (Full Width) */}
// // //                         <FormRow className="full-width">
// // //                             <Input 
// // //                                 type="text" 
// // //                                 name="rollNumber"
// // //                                 placeholder="Roll Number (e.g., 2K23/BLCS/18)" 
// // //                                 required 
// // //                                 value={formData.rollNumber}
// // //                                 onChange={handleChange}
// // //                             />
// // //                         </FormRow>

// // //                         {/* 3. Email Input */}
// // //                         <Input 
// // //                             type="email" 
// // //                             name="email"
// // //                             placeholder="Valid Email Address" 
// // //                             required 
// // //                             value={formData.email}
// // //                             onChange={handleChange}
// // //                         />

// // //                         {/* 4. Department and Semester Dropdowns */}
// // //                         <FormRow>
// // //                             {/* Department Dropdown */}
// // //                             <Select
// // //                                 name="department"
// // //                                 required
// // //                                 value={formData.department}
// // //                                 onChange={handleChange}
// // //                             >
// // //                                 <option value="" disabled>-- Department Chunein --</option>
// // //                                 {DEPT_OPTIONS.map((dept) => (
// // //                                     <option key={dept} value={dept}>
// // //                                         {dept}
// // //                                     </option>
// // //                                 ))}
// // //                             </Select>
                            
// // //                             {/* Semester Dropdown */}
// // //                             <Select
// // //                                 name="semester"
// // //                                 required
// // //                                 value={formData.semester}
// // //                                 onChange={handleChange}
// // //                             >
// // //                                 <option value="" disabled>-- Semester Chunein --</option>
// // //                                 {SEMESTER_OPTIONS.map((semester) => (
// // //                                     <option key={semester} value={semester}>
// // //                                         {semester}
// // //                                     </option>
// // //                                 ))}
// // //                             </Select>
// // //                         </FormRow>

// // //                         {/* 5. Password and Confirm Password */}
// // //                         <FormRow>
// // //                             <Input 
// // //                                 type="password" 
// // //                                 name="password"
// // //                                 placeholder="Naya Password (Min 6 chars)" 
// // //                                 required 
// // //                                 value={formData.password}
// // //                                 onChange={handleChange}
// // //                                 minLength="6"
// // //                             />
// // //                             <Input 
// // //                                 type="password" 
// // //                                 name="confirmPassword"
// // //                                 placeholder="Confirm Password" 
// // //                                 required 
// // //                                 value={formData.confirmPassword}
// // //                                 onChange={handleChange}
// // //                                 minLength="6"
// // //                             />
// // //                         </FormRow>

// // //                         <SubmitButton type="submit">Register & Access Portal</SubmitButton>
// // //                     </form>
                    
// // //                     <p style={{ marginTop: '30px', fontSize: '0.9em' }}>
// // //                         Pehle se account hai? <LoginLink to="/login">Login Karein</LoginLink> {/* 💡 FIX: href ki jagah 'to' use kiya */}
// // //                     </p>
// // //                 </RightSignupForm>
// // //             </SplitCardWrapper>
// // //         </FormContainer>
// // //     );
// // // };

// // // export default Signup;

// // // import React, { useState } from 'react';
// // // import styled, { keyframes } from 'styled-components';
// // // import { useNavigate, Link } from 'react-router-dom';

// // // // --- Static Data ---
// // // const SEMESTER_OPTIONS = Array.from({ length: 8 }, (_, i) => `${i + 1}${i === 0 ? 'st' : i === 1 ? 'nd' : i === 2 ? 'rd' : 'th'} Semester`);
// // // const DEPT_OPTIONS = ["English", "Computer Science", "Finance", "Accounting", "BBA"];

// // // // --- Animations (Delay Removed) ---
// // // const pulseGlow = keyframes`
// // //   0%, 100% { box-shadow: 0 0 15px var(--color-primary), 0 0 5px var(--color-secondary); }
// // //   50% { box-shadow: 0 0 25px var(--color-primary), 0 0 10px var(--color-secondary); }
// // // `;

// // // // --- Styled Components ---

// // // const FormContainer = styled.div`
// // //   display: flex;
// // //   justify-content: center;
// // //   align-items: center;
// // //   min-height: 100vh;
// // //   background: linear-gradient(135deg, #0f0f20 0%, #1a1a2e 100%); 
// // // `;

// // // const SplitCardWrapper = styled.div`
// // //   display: grid;
// // //   grid-template-columns: 1fr 1.2fr;
// // //   width: 90%;
// // //   max-width: 1100px; 
// // //   min-height: 600px;
  
// // //   background: rgba(44, 44, 75, 0.5); 
// // //   border-radius: var(--border-radius-lg);
// // //   border: 2px solid var(--color-primary); 
// // //   box-shadow: 0 0 30px rgba(93, 124, 251, 0.4); 
// // //   backdrop-filter: blur(10px);
// // //   overflow: hidden;
// // //   animation: ${pulseGlow} 3s infinite alternate; /* Main card animation delay rakha hai, yeh design ka hissa hai */

// // //   @media (max-width: 850px) {
// // //     grid-template-columns: 1fr; 
// // //     min-height: auto;
// // //     max-width: 450px;
// // //   }
// // // `;

// // // const LeftMotivationBox = styled.div`
// // //   background: var(--color-primary); 
// // //   display: flex;
// // //   flex-direction: column;
// // //   justify-content: center;
// // //   align-items: center;
// // //   padding: 40px;
// // //   text-align: center;
// // //   color: white; 
  
// // //   h1 {
// // //     font-size: 2.5em;
// // //     margin-bottom: 20px;
// // //     color: var(--color-background); 
// // //   }
// // //   p {
// // //       color: var(--color-background); 
// // //       font-weight: 600;
// // //   }

// // //   @media (max-width: 850px) {
// // //     display: none;
// // //   }
// // // `;

// // // const RightSignupForm = styled.div`
// // //   padding: 40px; 
// // //   text-align: center;
// // //   overflow-y: auto; 

// // //   h2 {
// // //     color: var(--color-secondary); 
// // //     text-shadow: 0 0 5px var(--color-secondary);
// // //     margin-bottom: 5px;
// // //   }
// // //   p {
// // //     color: var(--color-text-light);
// // //     margin-bottom: 20px;
// // //   }
// // // `;

// // // const FormRow = styled.div`
// // //     display: flex;
// // //     gap: 15px;

// // //     & > input, & > select {
// // //         width: 50%;
// // //         /* 💡 FIX: Input aur Select dono par transition delay ko kam ya khatam kar diya hai */
// // //         transition: all 0.2s ease; 
// // //     }

// // //     &.full-width > input, &.full-width > select {
// // //         width: 100%;
// // //     }

// // //     @media (max-width: 600px) {
// // //         flex-direction: column;
// // //         & > input, & > select {
// // //             width: 100%;
// // //         }
// // //     }
// // // `;

// // // // Input base styling
// // // const Input = styled.input`
// // //   width: 100%;
// // //   padding: 15px;
// // //   margin: 10px 0; 
// // //   border: none;
// // //   background: rgba(255, 255, 255, 0.1);
// // //   color: var(--color-text-light);
// // //   border-radius: 8px;
// // //   font-size: 1em;
// // //   /* 💡 FIX: Transition time 0.2s kiya */
// // //   transition: all 0.2s ease;
  
// // //   &::placeholder {
// // //     color: rgba(255, 255, 255, 0.5);
// // //   }
  
// // //   &:focus {
// // //     background: rgba(255, 255, 255, 0.2);
// // //     border: 1px solid var(--color-primary);
// // //     box-shadow: 0 0 8px var(--color-primary);
// // //     outline: none;
// // //   }
// // // `;

// // // // FIX: Dropdown (Select tag) ki behtar styling
// // // const Select = styled.select`
// // //     ${Input} 
// // //     padding: 15px;
// // //     margin: 10px 0;
    
// // //     appearance: none; 
// // //     cursor: pointer;
    
// // //     /* Custom Arrow ka SVG */
// // //     background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%23e0e0e0'%3e%3cpath d='M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z'/%3e%3c/svg%3e");
// // //     background-repeat: no-repeat;
// // //     background-position: right 15px center;
// // //     padding-right: 40px;

// // //     /* FIX: Border aur Focus ko Input ki tarah Primary Color se match kiya */
// // //     border: 1px solid rgba(255, 255, 255, 0.1); 

// // //     &:focus {
// // //         border: 1px solid var(--color-primary); /* Primary color border */
// // //         box-shadow: 0 0 8px var(--color-primary);
// // //         outline: none;
// // //     }

// // //     option {
// // //         background-color: var(--color-card-bg); 
// // //         color: var(--color-text-light);
// // //         padding: 10px;
// // //     }
// // // `;


// // // const SubmitButton = styled.button`
// // //   background: var(--color-primary);
// // //   color: white; 
// // //   padding: 15px 25px;
// // //   border: none;
// // //   border-radius: 10px;
// // //   margin-top: 30px;
// // //   font-size: 1.1em;
// // //   width: 100%;
// // //   font-weight: bold;
// // //   cursor: pointer;
// // //   box-shadow: 0 0 15px rgba(93, 124, 251, 0.5);
// // //   /* 💡 FIX: Transition time 0.2s kiya */
// // //   transition: all 0.2s ease;
  
// // //   &:hover {
// // //     background: var(--color-secondary); 
// // //     box-shadow: 0 0 20px var(--color-secondary);
// // //     transform: translateY(-2px);
// // //     color: var(--color-card-bg); 
// // //   }
// // // `;

// // // const LoginLink = styled(Link)` 
// // //     color: var(--color-primary); 
// // //     text-decoration: none;
// // //     font-weight: bold;
    
// // //     &:hover {
// // //         text-decoration: underline;
// // //     }
// // // `;


// // // const Signup = () => {
// // //     const navigate = useNavigate();

// // //     const [formData, setFormData] = useState({
// // //         name: '',
// // //         rollNumber: '',
// // //         email: '',
// // //         department: '',
// // //         semester: '',
// // //         password: '',
// // //         confirmPassword: '',
// // //     });
    
// // //     const handleChange = (e) => {
// // //         const { name, value } = e.target;
// // //         setFormData(prev => ({ ...prev, [name]: value }));
// // //     };

// // //     const handleSubmit = (e) => {
// // //         e.preventDefault();
        
// // //         if (formData.password !== formData.confirmPassword) {
// // //             alert("Password aur Confirm Password match nahi kar rahe!");
// // //             return;
// // //         }

// // //         if (!formData.department || !formData.semester) {
// // //             alert("Kripya Department aur Semester dono chunein.");
// // //             return;
// // //         }

// // //         console.log("Signup Data Submitted:", formData);
        
// // //         // Success Redirection
// // //         setTimeout(() => {
// // //             alert("Registration Successful! Ab aap login kar sakte hain.");
// // //             navigate('/login'); 
// // //         }, 500); // Transition ko quick kiya
// // //     };

// // //     return (
// // //         <FormContainer>
// // //             <SplitCardWrapper>
// // //                 {/* --- 1. LEFT SIDE: MOTIVATIONAL MESSAGE --- */}
// // //                 <LeftMotivationBox>
// // //                     <h1 style={{ color: 'var(--color-background)' }}>Start Your Journey 🎓</h1>
// // //                     <p style={{ fontSize: '1.2em' }}>
// // //                         "Apni knowledge ka imtehan lene ke liye register karein. <br/> 
// // //                         Future ka aagaaz yahin se hota hai!"
// // //                     </p>
// // //                     <p style={{ marginTop: '30px' }}>
// // //                         **Laar Campus (Badin) Student Registration**
// // //                     </p>
// // //                 </LeftMotivationBox>

// // //                 {/* --- 2. RIGHT SIDE: SIGNUP FORM --- */}
// // //                 <RightSignupForm>
// // //                     <h2>✨ Naye Student Ka Registration</h2>
// // //                     <p>Apni poori jaankari dakhil karein</p>
// // //                     <form onSubmit={handleSubmit}>
                        
// // //                         {/* Name Input */}
// // //                         <Input 
// // //                             type="text" 
// // //                             name="name"
// // //                             placeholder="Poora Naam" 
// // //                             required 
// // //                             value={formData.name}
// // //                             onChange={handleChange}
// // //                         />

// // //                         {/* Roll Number Input (Full Width) */}
// // //                         <FormRow className="full-width">
// // //                             <Input 
// // //                                 type="text" 
// // //                                 name="rollNumber"
// // //                                 placeholder="Roll Number (e.g., 2K23/BLCS/18)" 
// // //                                 required 
// // //                                 value={formData.rollNumber}
// // //                                 onChange={handleChange}
// // //                             />
// // //                         </FormRow>

// // //                         {/* Email Input */}
// // //                         <Input 
// // //                             type="email" 
// // //                             name="email"
// // //                             placeholder="Valid Email Address" 
// // //                             required 
// // //                             value={formData.email}
// // //                             onChange={handleChange}
// // //                         />

// // //                         {/* Department and Semester Dropdowns */}
// // //                         <FormRow>
// // //                             {/* Department Dropdown */}
// // //                             <Select
// // //                                 name="department"
// // //                                 required
// // //                                 value={formData.department}
// // //                                 onChange={handleChange}
// // //                             >
// // //                                 <option value="" disabled>-- Department Chunein --</option>
// // //                                 {DEPT_OPTIONS.map((dept) => (
// // //                                     <option key={dept} value={dept}>
// // //                                         {dept}
// // //                                     </option>
// // //                                 ))}
// // //                             </Select>
                            
// // //                             {/* Semester Dropdown */}
// // //                             <Select
// // //                                 name="semester"
// // //                                 required
// // //                                 value={formData.semester}
// // //                                 onChange={handleChange}
// // //                             >
// // //                                 <option value="" disabled>-- Semester Chunein --</option>
// // //                                 {SEMESTER_OPTIONS.map((semester) => (
// // //                                     <option key={semester} value={semester}>
// // //                                         {semester}
// // //                                     </option>
// // //                                 ))}
// // //                             </Select>
// // //                         </FormRow>

// // //                         {/* Password and Confirm Password */}
// // //                         <FormRow>
// // //                             <Input 
// // //                                 type="password" 
// // //                                 name="password"
// // //                                 placeholder="Naya Password (Min 6 chars)" 
// // //                                 required 
// // //                                 value={formData.password}
// // //                                 onChange={handleChange}
// // //                                 minLength="6"
// // //                             />
// // //                             <Input 
// // //                                 type="password" 
// // //                                 name="confirmPassword"
// // //                                 placeholder="Confirm Password" 
// // //                                 required 
// // //                                 value={formData.confirmPassword}
// // //                                 onChange={handleChange}
// // //                                 minLength="6"
// // //                             />
// // //                         </FormRow>

// // //                         <SubmitButton type="submit">Register & Access Portal</SubmitButton>
// // //                     </form>
                    
// // //                     <p style={{ marginTop: '30px', fontSize: '0.9em' }}>
// // //                         Pehle se account hai? <LoginLink to="/login">Login Karein</LoginLink>
// // //                     </p>
// // //                 </RightSignupForm>
// // //             </SplitCardWrapper>
// // //         </FormContainer>
// // //     );
// // // };

// // // export default Signup;

// // import React, { useState } from 'react';
// // import styled, { keyframes } from 'styled-components';
// // import { useNavigate, Link } from 'react-router-dom';

// // // --- Static Data ---
// // const SEMESTER_OPTIONS = Array.from({ length: 8 }, (_, i) => `${i + 1}${i === 0 ? 'st' : i === 1 ? 'nd' : i === 2 ? 'rd' : 'th'} Semester`);
// // const DEPT_OPTIONS = ["English", "Computer Science", "Finance", "Accounting", "BBA"];

// // // --- Animations ---
// // const pulseGlow = keyframes`
// //   0%, 100% { box-shadow: 0 0 15px rgba(0,0,0,0.1), 0 0 5px var(--color-secondary); }
// //   50% { box-shadow: 0 0 20px rgba(0,0,0,0.2), 0 0 8px var(--color-secondary); }
// // `;

// // // --- Styled Components ---

// // const FormContainer = styled.div`
// //   display: flex;
// //   justify-content: center;
// //   align-items: center;
// //   min-height: 100vh;
// //   background: linear-gradient(135deg, var(--color-background) 0%, #34495e 100%); 
// //   padding: 20px;
// // `;

// // const SplitCardWrapper = styled.div`
// //   display: grid;
// //   grid-template-columns: 1fr 1.2fr;
// //   width: 90%;
// //   max-width: 1100px; 
// //   min-height: 600px;
  
// //   background: var(--color-card-bg); 
// //   border-radius: var(--border-radius-lg);
// //   box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
// //   overflow: hidden;
// //   animation: none; 

// //   @media (max-width: 850px) {
// //     grid-template-columns: 1fr; 
// //     min-height: auto;
// //     max-width: 450px;
// //   }
// // `;

// // const LeftMotivationBox = styled.div`
// //   background: var(--color-primary); 
// //   display: flex;
// //   flex-direction: column;
// //   justify-content: center;
// //   align-items: center;
// //   padding: 40px;
// //   text-align: center;
// //   color: white; 
  
// //   h1 {
// //     font-size: 2.5em;
// //     margin-bottom: 20px;
// //     color: white; 
// //   }
// //   p {
// //       color: #ecf0f1; 
// //       font-weight: 400;
// //   }

// //   @media (max-width: 850px) {
// //     display: none;
// //   }
// // `;

// // const RightSignupForm = styled.div`
// //   padding: 40px; 
// //   text-align: center;
// //   overflow-y: auto; 
// //   background: var(--color-card-bg);

// //   h2 {
// //     color: var(--color-secondary); 
// //     text-shadow: none;
// //     margin-bottom: 5px;
// //   }
// //   p {
// //     color: var(--color-text-light);
// //     margin-bottom: 20px;
// //   }
// // `;

// // const FormRow = styled.div`
// //     display: flex;
// //     gap: 15px;

// //     & > input, & > select {
// //         width: 50%;
// //         transition: all 0.2s ease; 
// //     }

// //     &.full-width > input, &.full-width > select {
// //         width: 100%;
// //     }

// //     @media (max-width: 600px) {
// //         flex-direction: column;
// //         & > input, & > select {
// //             width: 100%;
// //         }
// //     }
// // `;

// // // Input base styling
// // const Input = styled.input`
// //   width: 100%;
// //   padding: 15px;
// //   margin: 10px 0; 
// //   border: 1px solid #5d7c9a; 
// //   background: var(--color-background); 
// //   color: var(--color-text-light);
// //   border-radius: 8px;
// //   font-size: 1em;
// //   transition: all 0.2s ease;
  
// //   &::placeholder {
// //     color: #95a5a6;
// //   }
  
// //   &:focus {
// //     background: #34495e;
// //     border: 1px solid var(--color-primary); 
// //     box-shadow: 0 0 5px rgba(76, 175, 80, 0.5);
// //     outline: none;
// //   }
// // `;

// // // FIX: Select styling ko Input se 100% match kiya, koi alag property nahi
// // const Select = styled.select`
// //     /* Input ki saari properties yahan manually set karte hain taaki consistency rahe */
// //     width: 100%;
// //     padding: 15px;
// //     margin: 10px 0;
// //     border: 1px solid #5d7c9a; /* Input border se match */
// //     background: var(--color-background); /* Input background se match */
// //     color: var(--color-text-light);
// //     border-radius: 8px;
// //     font-size: 1em;
// //     transition: all 0.2s ease;

// //     /* Dropdown specific overrides */
// //     appearance: none; 
// //     cursor: pointer;
    
// //     /* Custom Arrow ka SVG */
// //     background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%23ecf0f1'%3e%3cpath d='M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z'/%3e%3c/svg%3e");
// //     background-repeat: no-repeat;
// //     background-position: right 15px center;
// //     padding-right: 40px;

// //     /* Focus State: Input ke jaisa */
// //     &:focus {
// //         background: #34495e;
// //         border: 1px solid var(--color-primary);
// //         box-shadow: 0 0 5px rgba(76, 175, 80, 0.5);
// //         outline: none;
// //     }

// //     option {
// //         background-color: var(--color-card-bg); 
// //         color: var(--color-text-light);
// //     }
// // `;


// // const SubmitButton = styled.button`
// //   background: var(--color-primary);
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
// //     background: #388e3c; 
// //     box-shadow: 0 6px 20px rgba(76, 175, 80, 0.6);
// //     transform: translateY(-2px);
// //   }
// // `;

// // const LoginLink = styled(Link)` 
// //     color: var(--color-secondary); 
// //     text-decoration: none;
// //     font-weight: bold;
// //     transition: color 0.2s;
    
// //     &:hover {
// //         color: var(--color-primary); 
// //         text-decoration: underline;
// //     }
// // `;


// // const Signup = () => {
// //     const navigate = useNavigate();

// //     const [formData, setFormData] = useState({
// //         name: '',
// //         rollNumber: '',
// //         email: '',
// //         department: '',
// //         semester: '',
// //         password: '',
// //         confirmPassword: '',
// //     });
    
// //     const handleChange = (e) => {
// //         const { name, value } = e.target;
// //         setFormData(prev => ({ ...prev, [name]: value }));
// //     };

// //     const handleSubmit = (e) => {
// //         e.preventDefault();
        
// //         if (formData.password !== formData.confirmPassword) {
// //             alert("Password aur Confirm Password match nahi kar rahe!");
// //             return;
// //         }

// //         if (!formData.department || !formData.semester) {
// //             alert("Kripya Department aur Semester dono chunein.");
// //             return;
// //         }

// //         console.log("Signup Data Submitted:", formData);
        
// //         // Success Redirection
// //         setTimeout(() => {
// //             alert("Registration Successful! Ab aap login kar sakte hain.");
// //             navigate('/login'); 
// //         }, 500); 
// //     };

// //     return (
// //         <FormContainer>
// //             <SplitCardWrapper>
// //                 {/* --- 1. LEFT SIDE: MOTIVATIONAL MESSAGE (Green Branding) --- */}
// //                 <LeftMotivationBox>
// //                     <h1 style={{ color: 'white' }}>Start Your Journey 🎓</h1>
// //                     <p style={{ fontSize: '1.2em' }}>
// //                         "Apni knowledge ka imtehan lene ke liye register karein. <br/> 
// //                         Future ka aagaaz yahin se hota hai!"
// //                     </p>
// //                     <p style={{ marginTop: '30px' }}>
// //                         **Laar Campus (Badin) Student Registration**
// //                     </p>
// //                 </LeftMotivationBox>

// //                 {/* --- 2. RIGHT SIDE: SIGNUP FORM --- */}
// //                 <RightSignupForm>
// //                     <h2>✨ Naye Student Ka Registration</h2>
// //                     <p>Apni poori jaankari dakhil karein</p>
// //                     <form onSubmit={handleSubmit}>
                        
// //                         {/* Name Input */}
// //                         <Input 
// //                             type="text" 
// //                             name="name"
// //                             placeholder="Poora Naam" 
// //                             required 
// //                             value={formData.name}
// //                             onChange={handleChange}
// //                         />

// //                         {/* Roll Number Input (Full Width) */}
// //                         <FormRow className="full-width">
// //                             <Input 
// //                                 type="text" 
// //                                 name="rollNumber"
// //                                 placeholder="Roll Number (e.g., 2K23/BLCS/18)" 
// //                                 required 
// //                                 value={formData.rollNumber}
// //                                 onChange={handleChange}
// //                             />
// //                         </FormRow>

// //                         {/* Email Input */}
// //                         <Input 
// //                             type="email" 
// //                             name="email"
// //                             placeholder="Valid Email Address" 
// //                             required 
// //                             value={formData.email}
// //                             onChange={handleChange}
// //                         />

// //                         {/* Department and Semester Dropdowns */}
// //                         <FormRow>
// //                             {/* Department Dropdown */}
// //                             <Select
// //                                 name="department"
// //                                 required
// //                                 value={formData.department}
// //                                 onChange={handleChange}
// //                             >
// //                                 <option value="" disabled>-- Department Chunein --</option>
// //                                 {DEPT_OPTIONS.map((dept) => (
// //                                     <option key={dept} value={dept}>
// //                                         {dept}
// //                                     </option>
// //                                 ))}
// //                             </Select>
                            
// //                             {/* Semester Dropdown */}
// //                             <Select
// //                                 name="semester"
// //                                 required
// //                                 value={formData.semester}
// //                                 onChange={handleChange}
// //                             >
// //                                 <option value="" disabled>-- Semester Chunein --</option>
// //                                 {SEMESTER_OPTIONS.map((semester) => (
// //                                     <option key={semester} value={semester}>
// //                                         {semester}
// //                                     </option>
// //                                 ))}
// //                             </Select>
// //                         </FormRow>

// //                         {/* Password and Confirm Password */}
// //                         <FormRow>
// //                             <Input 
// //                                 type="password" 
// //                                 name="password"
// //                                 placeholder="Naya Password (Min 6 chars)" 
// //                                 required 
// //                                 value={formData.password}
// //                                 onChange={handleChange}
// //                                 minLength="6"
// //                             />
// //                             <Input 
// //                                 type="password" 
// //                                 name="confirmPassword"
// //                                 placeholder="Confirm Password" 
// //                                 required 
// //                                 value={formData.confirmPassword}
// //                                 onChange={handleChange}
// //                                 minLength="6"
// //                             />
// //                         </FormRow>

// //                         <SubmitButton type="submit">Register & Access Portal</SubmitButton>
// //                     </form>
                    
// //                     <p style={{ marginTop: '30px', fontSize: '0.9em' }}>
// //                         Pehle se account hai? <LoginLink to="/login">Login Karein</LoginLink>
// //                     </p>
// //                 </RightSignupForm>
// //             </SplitCardWrapper>
// //         </FormContainer>
// //     );
// // };

// // export default Signup;

// import React, { useState } from 'react';
// import styled, { keyframes } from 'styled-components';
// import { useNavigate, Link } from 'react-router-dom'; // 💡 Zaroori Imports

// // --- Static Data ---
// const SEMESTER_OPTIONS = Array.from({ length: 8 }, (_, i) => `${i + 1}${i === 0 ? 'st' : i === 1 ? 'nd' : i === 2 ? 'rd' : 'th'} Semester`);
// const DEPT_OPTIONS = ["English", "Computer Science", "Finance", "Accounting", "BBA"];

// // --- Animations ---
// const pulseGlow = keyframes`
//   0%, 100% { box-shadow: 0 0 15px rgba(0,0,0,0.1), 0 0 5px var(--color-secondary); }
//   50% { box-shadow: 0 0 20px rgba(0,0,0,0.2), 0 0 8px var(--color-secondary); }
// `;

// // --- Styled Components ---

// const FormContainer = styled.div`
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   min-height: 100vh;
//   background: linear-gradient(135deg, var(--color-background) 0%, #34495e 100%); 
//   padding: 20px;
// `;

// const SplitCardWrapper = styled.div`
//   display: grid;
//   grid-template-columns: 1fr 1.2fr;
//   width: 90%;
//   max-width: 1100px; 
//   min-height: 600px;
  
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
//     color: white; 
//   }
//   p {
//       color: #ecf0f1; 
//       font-weight: 400;
//   }

//   @media (max-width: 850px) {
//     display: none;
//   }
// `;

// const RightSignupForm = styled.div`
//   padding: 40px; 
//   text-align: center;
//   overflow-y: auto; 
//   background: var(--color-card-bg);

//   h2 {
//     color: var(--color-secondary); 
//     text-shadow: none;
//     margin-bottom: 5px;
//   }
//   p {
//     color: var(--color-text-light);
//     margin-bottom: 20px;
//   }
// `;

// const FormRow = styled.div`
//     display: flex;
//     gap: 15px;

//     & > input, & > select {
//         width: 50%;
//         transition: all 0.2s ease; 
//     }

//     &.full-width > input, &.full-width > select {
//         width: 100%;
//     }

//     @media (max-width: 600px) {
//         flex-direction: column;
//         & > input, & > select {
//             width: 100%;
//         }
//     }
// `;

// // Input base styling
// const Input = styled.input`
//   width: 100%;
//   padding: 15px;
//   margin: 10px 0; 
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

// // Select styling
// const Select = styled.select`
//     width: 100%;
//     padding: 15px;
//     margin: 10px 0;
//     border: 1px solid #5d7c9a; 
//     background: var(--color-background); 
//     color: var(--color-text-light);
//     border-radius: 8px;
//     font-size: 1em;
//     transition: all 0.2s ease;

//     appearance: none; 
//     cursor: pointer;
    
//     background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%23ecf0f1'%3e%3cpath d='M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z'/%3e%3c/svg%3e");
//     background-repeat: no-repeat;
//     background-position: right 15px center;
//     padding-right: 40px;

//     &:focus {
//         border: 1px solid var(--color-primary);
//         box-shadow: 0 0 5px rgba(76, 175, 80, 0.5);
//         outline: none;
//     }

//     option {
//         background-color: var(--color-card-bg); 
//         color: var(--color-text-light);
//     }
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

// // FIX: LoginLink ko styled(Link) se define kiya
// const LoginLink = styled(Link)` 
//     color: var(--color-primary); 
//     text-decoration: none;
//     font-weight: bold;
//     transition: color 0.2s;
    
//     &:hover {
//         color: var(--color-primary); 
//         text-decoration: underline;
//     }
// `;


// const Signup = () => {
//     const navigate = useNavigate(); // 💡 Hook top level par call hua hai

//     const [formData, setFormData] = useState({
//         name: '',
//         rollNumber: '',
//         email: '',
//         department: '',
//         semester: '',
//         password: '',
//         confirmPassword: '',
//     });
    
//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData(prev => ({ ...prev, [name]: value }));
//     };

//     const handleSubmit = (e) => {
//         e.preventDefault();
        
//         if (formData.password !== formData.confirmPassword) {
//             alert("Password aur Confirm Password match nahi kar rahe!");
//             return;
//         }

//         if (!formData.department || !formData.semester) {
//             alert("Kripya Department aur Semester dono chunein.");
//             return;
//         }

//         console.log("Signup Data Submitted:", formData);
        
//         // Success Redirection
//         setTimeout(() => {
//             alert("Registration Successful! Ab aap login kar sakte hain.");
//             navigate('/login'); // navigate hook use kiya
//         }, 500); 
//     };

//     return (
//         <FormContainer>
//             <SplitCardWrapper>
//                 {/* --- 1. LEFT SIDE: MOTIVATIONAL MESSAGE --- */}
//                 <LeftMotivationBox>
//                     <h1 style={{ color: 'white' }}>Start Your Journey 🎓</h1>
//                     <p style={{ fontSize: '1.2em' }}>
//                         "Apni knowledge ka imtehan lene ke liye register karein. <br/> 
//                         Future ka aagaaz yahin se hota hai!"
//                     </p>
//                     <p style={{ marginTop: '30px' }}>
//                         **Laar Campus (Badin) Student Registration**
//                     </p>
//                 </LeftMotivationBox>

//                 {/* --- 2. RIGHT SIDE: SIGNUP FORM --- */}
//                 <RightSignupForm>
//                     <h2>✨ Naye Student Ka Registration</h2>
//                     <p>Apni poori jaankari dakhil karein</p>
//                     <form onSubmit={handleSubmit}>
                        
//                         {/* Name Input */}
//                         <Input 
//                             type="text" 
//                             name="name"
//                             placeholder="Poora Naam" 
//                             required 
//                             value={formData.name}
//                             onChange={handleChange}
//                         />

//                         {/* Roll Number Input (Full Width) */}
//                         <FormRow className="full-width">
//                             <Input 
//                                 type="text" 
//                                 name="rollNumber"
//                                 placeholder="Roll Number (e.g., 2K23/BLCS/18)" 
//                                 required 
//                                 value={formData.rollNumber}
//                                 onChange={handleChange}
//                             />
//                         </FormRow>

//                         {/* Email Input */}
//                         <Input 
//                             type="email" 
//                             name="email"
//                             placeholder="Valid Email Address" 
//                             required 
//                             value={formData.email}
//                             onChange={handleChange}
//                         />

//                         {/* Department and Semester Dropdowns */}
//                         <FormRow>
//                             {/* Department Dropdown */}
//                             <Select
//                                 name="department"
//                                 required
//                                 value={formData.department}
//                                 onChange={handleChange}
//                             >
//                                 <option value="" disabled>-- Department Chunein --</option>
//                                 {DEPT_OPTIONS.map((dept) => (
//                                     <option key={dept} value={dept}>
//                                         {dept}
//                                     </option>
//                                 ))}
//                             </Select>
                            
//                             {/* Semester Dropdown */}
//                             <Select
//                                 name="semester"
//                                 required
//                                 value={formData.semester}
//                                 onChange={handleChange}
//                             >
//                                 <option value="" disabled>-- Semester Chunein --</option>
//                                 {SEMESTER_OPTIONS.map((semester) => (
//                                     <option key={semester} value={semester}>
//                                         {semester}
//                                     </option>
//                                 ))}
//                             </Select>
//                         </FormRow>

//                         {/* Password and Confirm Password */}
//                         <FormRow>
//                             <Input 
//                                 type="password" 
//                                 name="password"
//                                 placeholder="Naya Password (Min 6 chars)" 
//                                 required 
//                                 value={formData.password}
//                                 onChange={handleChange}
//                                 minLength="6"
//                             />
//                             <Input 
//                                 type="password" 
//                                 name="confirmPassword"
//                                 placeholder="Confirm Password" 
//                                 required 
//                                 value={formData.confirmPassword}
//                                 onChange={handleChange}
//                                 minLength="6"
//                             />
//                         </FormRow>

//                         <SubmitButton type="submit">Register & Access Portal</SubmitButton>
//                     </form>
                    
//                     <p style={{ marginTop: '30px', fontSize: '0.9em' }}>
//                         Pehle se account hai? <LoginLink to="/login">Login Karein</LoginLink> {/* 💡 FIX: 'to' prop use kiya */}
//                     </p>
//                 </RightSignupForm>
//             </SplitCardWrapper>
//         </FormContainer>
//     );
// };

// export default Signup;

// frontend/src/components/Signup.jsx

// ... (Baaki imports aur static data same rahega) ...
// frontend/src/components/Signup.jsx

import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
// ZAROORI FIX: useNavigate aur Link ko import karna zaroori hai
import { useNavigate, Link } from 'react-router-dom'; 
import axios from 'axios'; 

// --- Static Data ---
const SEMESTER_OPTIONS = Array.from({ length: 8 }, (_, i) => `${i + 1}${i === 0 ? 'st' : i === 1 ? 'nd' : i === 2 ? 'rd' : 'th'} Semester`);
const DEPT_OPTIONS = ["English", "Computer Science", "Finance", "Accounting", "BBA"];
const API_BASE_URL = 'http://localhost:5000/api/users'; 

// --- Styled Components (Aapka diya hua code) ---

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
    grid-template-columns: 1fr 1.2fr;
    width: 90%;
    max-width: 1100px; 
    min-height: 600px;
    
    background: var(--color-card-bg); 
    border-radius: var(--border-radius-lg);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    overflow: hidden;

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
    color: white; 
    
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

const RightSignupForm = styled.div`
    padding: 40px; 
    text-align: center;
    overflow-y: auto; 
    background: var(--color-card-bg);

    h2 {
        color: var(--color-secondary); 
        text-shadow: none;
        margin-bottom: 5px;
    }
    p {
        color: var(--color-text-light);
        margin-bottom: 20px;
    }
`;

const FormRow = styled.div`
    display: flex;
    gap: 15px;

    & > input, & > select {
        width: 50%;
        transition: all 0.2s ease; 
    }

    &.full-width > input, &.full-width > select {
        width: 100%;
    }

    @media (max-width: 600px) {
        flex-direction: column;
        & > input, & > select {
            width: 100%;
        }
    }
`;

// Input base styling
const Input = styled.input`
    width: 100%;
    padding: 15px;
    margin: 10px 0; 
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

// Select styling
const Select = styled.select`
    width: 100%;
    padding: 15px;
    margin: 10px 0;
    border: 1px solid #5d7c9a; 
    background: var(--color-background); 
    color: var(--color-text-light);
    border-radius: 8px;
    font-size: 1em;
    transition: all 0.2s ease;

    appearance: none; 
    cursor: pointer;
    
    background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%23ecf0f1'%3e%3cpath d='M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z'/%3e%3c/svg%3e");
    background-repeat: no-repeat;
    background-position: right 15px center;
    padding-right: 40px;

    &:focus {
        border: 1px solid var(--color-primary);
        box-shadow: 0 0 5px rgba(76, 175, 80, 0.5);
        outline: none;
    }

    option {
        background-color: var(--color-card-bg); 
        color: var(--color-text-light);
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

// FIX: LoginLink ko styled(Link) se define kiya
const LoginLink = styled(Link)` 
    color: var(--color-primary); 
    text-decoration: none;
    font-weight: bold;
    transition: color 0.2s;
    
    &:hover {
        color: var(--color-primary); 
        text-decoration: underline;
    }
`;

// --- Component Logic Start ---
const Signup = () => {
    const navigate = useNavigate(); 

    const [formData, setFormData] = useState({
        name: '',
        rollNumber: '',
        email: '',
        department: '',
        semester: '',
        password: '',
        confirmPassword: '',
    });
    
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); 
        
        if (formData.password !== formData.confirmPassword) {
            setError("Password aur Confirm Password match nahi kar rahe!");
            return;
        }

        if (!formData.department || !formData.semester) {
            setError("Kripya Department aur Semester dono chunein.");
            return;
        }

        setLoading(true);

        try {
            // BACKEND API CALL
            const { name, rollNumber, email, department, semester, password } = formData;
            
            await axios.post(`${API_BASE_URL}/signup`, {
                name,
                rollNumber,
                email,
                department,
                semester,
                password,
            });

            // Registration successful
            alert("Registration Successful! Ab aap login kar sakte hain.");
            navigate('/login'); 

        } catch (err) {
            const errorMessage = err.response && err.response.data && err.response.data.message
                ? err.response.data.message
                : 'Registration failed. Roll Number ya Email pehle se maujood ho sakta hai.';
            
            setError(errorMessage);
            console.error(errorMessage);

        } finally {
            setLoading(false);
        }
    };

    return (
        <FormContainer>
            <SplitCardWrapper>
                {/* --- 1. LEFT SIDE: MOTIVATIONAL MESSAGE --- */}
                <LeftMotivationBox>
                    <h1 style={{ color: 'white' }}>Start Your Journey 🎓</h1>
                    <p style={{ fontSize: '1.2em' }}>
                        "Apni knowledge ka imtehan lene ke liye register karein. <br/> 
                        Future ka aagaaz yahin se hota hai!"
                    </p>
                    <p style={{ marginTop: '30px' }}>
                        **Laar Campus (Badin) Student Registration**
                    </p>
                </LeftMotivationBox>

                {/* --- 2. RIGHT SIDE: SIGNUP FORM --- */}
                <RightSignupForm>
                    <h2>✨ Naye Student Ka Registration</h2>
                    <p>Apni poori jaankari dakhil karein</p>
                    
                    {/* Error aur Loading Indicators */}
                    {error && <p style={{ color: '#e74c3c', fontWeight: 'bold' }}>{error}</p>}
                    {loading && <p style={{ color: '#2ecc71' }}>Registering...</p>}

                    <form onSubmit={handleSubmit}>
                        
                        {/* Name Input */}
                        <Input 
                            type="text" 
                            name="name"
                            placeholder="Poora Naam" 
                            required 
                            value={formData.name}
                            onChange={handleChange}
                        />

                        {/* Roll Number Input (Full Width) */}
                        <FormRow className="full-width">
                            <Input 
                                type="text" 
                                name="rollNumber"
                                placeholder="Roll Number (e.g., 2K23/BLCS/18)" 
                                required 
                                value={formData.rollNumber}
                                onChange={handleChange}
                            />
                        </FormRow>

                        {/* Email Input */}
                        <Input 
                            type="email" 
                            name="email"
                            placeholder="Valid Email Address" 
                            required 
                            value={formData.email}
                            onChange={handleChange}
                        />

                        {/* Department and Semester Dropdowns */}
                        <FormRow>
                            {/* Department Dropdown */}
                            <Select
                                name="department"
                                required
                                value={formData.department}
                                onChange={handleChange}
                            >
                                <option value="" disabled>-- Department Chunein --</option>
                                {DEPT_OPTIONS.map((dept) => (
                                    <option key={dept} value={dept}>
                                        {dept}
                                    </option>
                                ))}
                            </Select>
                            
                            {/* Semester Dropdown */}
                            <Select
                                name="semester"
                                required
                                value={formData.semester}
                                onChange={handleChange}
                            >
                                <option value="" disabled>-- Semester Chunein --</option>
                                {SEMESTER_OPTIONS.map((semester) => (
                                    <option key={semester} value={semester}>
                                        {semester}
                                    </option>
                                ))}
                            </Select>
                        </FormRow>

                        {/* Password and Confirm Password */}
                        <FormRow>
                            <Input 
                                type="password" 
                                name="password"
                                placeholder="Naya Password (Min 6 chars)" 
                                required 
                                value={formData.password}
                                onChange={handleChange}
                                minLength="6"
                            />
                            <Input 
                                type="password" 
                                name="confirmPassword"
                                placeholder="Confirm Password" 
                                required 
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                minLength="6"
                            />
                        </FormRow>

                        <SubmitButton type="submit" disabled={loading}>
                            {loading ? 'REGISTERING...' : 'Register & Access Portal'}
                        </SubmitButton>
                    </form>
                    
                    <p style={{ marginTop: '30px', fontSize: '0.9em' }}>
                        Pehle se account hai? <LoginLink to="/login">Login Karein</LoginLink>
                    </p>
                </RightSignupForm>
            </SplitCardWrapper>
        </FormContainer>
    );
};

export default Signup;