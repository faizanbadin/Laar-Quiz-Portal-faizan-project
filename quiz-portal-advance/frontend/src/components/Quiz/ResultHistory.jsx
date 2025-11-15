// frontend/src/components/Quiz/ResultHistory.jsx - FINAL CODE

import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Navigate, Link } from 'react-router-dom';
import axios from 'axios';

const API_RESULTS = 'http://localhost:5000/api/quiz/results/student'; // Backend API

// --- Styled Components ---

const HistoryLayout = styled.div`
    max-width: 1200px;
    margin: 50px auto;
    padding: 40px;
    background: var(--color-card-bg);
    border-radius: var(--border-radius-lg);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
    color: var(--color-text-light);
`;

const StyledTable = styled.table`
    width: 100%;
    border-collapse: collapse;
    margin-top: 20px;

    th, td {
        padding: 12px 15px;
        text-align: left;
        border-bottom: 1px solid #5d7c9a;
    }

    th {
        background-color: var(--color-secondary);
        color: white;
        text-transform: uppercase;
        font-size: 0.9em;
    }
    .pass { color: var(--color-primary); font-weight: bold; }
    .fail { color: #e74c3c; font-weight: bold; }
`;

const ResultHistory = () => {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [userInfo] = useState(JSON.parse(localStorage.getItem('userInfo')));

    useEffect(() => {
        // User login check
        if (!userInfo || userInfo.role !== 'student') {
             setLoading(false);
             return;
        }

        const fetchHistory = async () => {
            try {
                // API Call: Student ID bhej kar results history laana
                const response = await axios.get(`${API_RESULTS}?studentId=${userInfo._id}`);
                setResults(response.data);
                setLoading(false);
            } catch (err) {
                setError('Results history load nahi ho saki. Server ya database check karein.');
                setLoading(false);
            }
        };

        fetchHistory();
    }, [userInfo]);
    
    // Authorization Check
    if (!userInfo || userInfo.role !== 'student') return <Navigate to="/login" replace />;
    if (loading) return <HistoryLayout><p>Loading History...</p></HistoryLayout>;
    if (error) return <HistoryLayout><p style={{color: '#e74c3c'}}>{error}</p></HistoryLayout>;

    return (
        <HistoryLayout>
            <h1 style={{ color: 'var(--color-primary)' }}>My Quiz History</h1>
            <p style={{ marginBottom: '30px' }}>Total Attempts: {results.length}</p>

            <StyledTable>
                <thead>
                    <tr>
                        <th>Quiz Title</th>
                        <th>Subject</th>
                        <th>Score</th>
                        <th>Status</th>
                        <th>Time Taken</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    {results.length === 0 ? (
                        <tr><td colSpan="6" style={{ textAlign: 'center', color: 'orange' }}>Aapne abhi tak koi quiz attempt nahi kiya hai.</td></tr>
                    ) : (
                        results.map(r => {
                            const quizTitle = r.quiz?.title || 'N/A';
                            const subjectName = r.subject?.subjectName || 'N/A';
                            const percentage = ((r.score / r.totalQuestions) * 100).toFixed(0);
                            const isPass = percentage >= 50;

                            return (
                                <tr key={r._id}>
                                    <td>{quizTitle}</td>
                                    <td>{subjectName}</td>
                                    <td>{r.score} / {r.totalQuestions}</td>
                                    <td className={isPass ? 'pass' : 'fail'}>{isPass ? 'PASSED' : 'FAILED'} ({percentage}%)</td>
                                    <td>{r.timeTaken} min</td>
                                    <td>{new Date(r.attemptDate).toLocaleDateString()}</td>
                                </tr>
                            );
                        })
                    )}
                </tbody>
            </StyledTable>
        </HistoryLayout>
    );
};

export default ResultHistory;