// // frontend/src/components/Quiz/Result.jsx - FINAL COMPLETE CODE

// import React from 'react';
// import styled from 'styled-components';
// import { useLocation, Link } from 'react-router-dom';

// // --- Styled Components ---

// const ResultContainer = styled.div`
//     padding: 50px;
//     text-align: center;
//     color: var(--color-text-light);
//     background: var(--color-background);
//     min-height: 100vh;
// `;

// const ScoreCard = styled.div`
//     margin: 30px auto;
//     padding: 40px 30px;
//     max-width: 450px;
//     background: var(--color-card-bg);
//     border-radius: 15px;
//     box-shadow: 0 5px 20px rgba(0, 0, 0, 0.4);
//     border: 3px solid ${props => props.$isPass ? 'var(--color-primary)' : '#e74c3c'};
// `;

// const FinalScore = styled.p`
//     font-size: 3.5em;
//     font-weight: bold;
//     margin: 20px 0;
//     color: ${props => props.$isPass ? 'var(--color-primary)' : '#e74c3c'};
// `;

// const Result = ({ onRestart }) => {
//     const location = useLocation();
//     const { result } = location.state || {}; 

//     // FINAL FIX: Score aur Total fields ki availability check kar rahe hain
//     if (!result || typeof result.score !== 'number' || typeof result.total !== 'number') {
//         return (
//             <ResultContainer>
//                 <h1 style={{ color: '#e74c3c' }}>Result Data Missing</h1>
//                 <p>Kripya quiz phir se submit karein. Agar masla hal na ho, to server log check karein.</p>
//                 <Link to="/dashboard" style={{ color: 'var(--color-secondary)' }} onClick={onRestart}>Go to Courses Dashboard</Link>
//             </ResultContainer>
//         );
//     }
    
//     const { score, total, time } = result;
//     const percentage = ((score / total) * 100).toFixed(0);
//     const isPass = percentage >= 50; 

//     return (
//         <ResultContainer>
//             <h1 style={{ color: 'var(--color-secondary)' }}>Quiz Attempt Complete!</h1>
            
//             <ScoreCard $isPass={isPass}>
//                 <h2 style={{ color: isPass ? 'var(--color-primary)' : '#e74c3c', marginBottom: '10px' }}>
//                     {isPass ? 'PASS! Congratulations' : 'FAILED / Need Improvement'}
//                 </h2>
                
//                 <FinalScore $isPass={isPass}>{score} / {total}</FinalScore>
                
//                 <p>Score Percentage: **{percentage}%**</p>
//                 <p>Total Questions: {total}</p>
//                 <p>Time Taken: **{time} Minutes**</p>
//             </ScoreCard>

//             <Link to="/dashboard" style={{ color: 'var(--color-primary)', fontWeight: 'bold' }} onClick={onRestart}>
//                 ← Go to Courses Dashboard
//             </Link>
//         </ResultContainer>
//     );
// };

// export default Result;


// frontend/src/components/Quiz/Result.jsx - FINAL COMPLETE CODE (Data Check Fix)

import React from 'react';
import styled from 'styled-components';
import { useLocation, Link } from 'react-router-dom';

// --- Styled Components ---

const ResultContainer = styled.div`
    padding: 50px;
    text-align: center;
    color: var(--color-text-light);
    background: var(--color-background);
    min-height: 100vh;
`;

const ScoreCard = styled.div`
    margin: 30px auto;
    padding: 40px 30px;
    max-width: 450px;
    background: var(--color-card-bg);
    border-radius: 15px;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.4);
    border: 3px solid ${props => props.$isPass ? 'var(--color-primary)' : '#e74c3c'};
`;

const FinalScore = styled.p`
    font-size: 3.5em;
    font-weight: bold;
    margin: 20px 0;
    color: ${props => props.$isPass ? 'var(--color-primary)' : '#e74c3c'};
`;

const Result = ({ onRestart }) => {
    const location = useLocation();
    const { result } = location.state || {}; 

    // FINAL FIX: Score aur Total fields ki availability check kar rahe hain
    // Agar result mein score aur total number hain, tabhi data dikhao
    if (!result || typeof result.score !== 'number' || typeof result.total !== 'number') {
        return (
            <ResultContainer>
                <h1 style={{ color: '#e74c3c' }}>Result Data Missing</h1>
                <p>Please ensure you submitted the quiz correctly. Agar masla hal na ho, to server log check karein.</p>
                <Link to="/dashboard" style={{ color: 'var(--color-secondary)' }} onClick={onRestart}>Go to Courses Dashboard</Link>
            </ResultContainer>
        );
    }
    
    const { score, total, time } = result;
    const percentage = ((score / total) * 100).toFixed(0);
    const isPass = percentage >= 50; // Passing percentage 50% assume kiya

    return (
        <ResultContainer>
            <h1 style={{ color: 'var(--color-secondary)' }}>Quiz Attempt Complete!</h1>
            
            <ScoreCard $isPass={isPass}>
                <h2 style={{ color: isPass ? 'var(--color-primary)' : '#e74c3c', marginBottom: '10px' }}>
                    {isPass ? 'PASS! Congratulations' : 'FAILED / Need Improvement'}
                </h2>
                
                <FinalScore $isPass={isPass}>{score} / {total}</FinalScore>
                
                <p>Score Percentage: **{percentage}%**</p>
                <p>Total Questions: {total}</p>
                <p>Time Taken: **{time} Minutes**</p>
            </ScoreCard>

            <Link to="/dashboard" style={{ color: 'var(--color-primary)', fontWeight: 'bold' }} onClick={onRestart}>
                ← Go to Courses Dashboard
            </Link>
        </ResultContainer>
    );
};

export default Result;