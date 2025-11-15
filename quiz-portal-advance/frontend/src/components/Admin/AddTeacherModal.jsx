// frontend/src/components/Admin/AddTeacherModal.jsx

import React, { useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';

const MODAL_API = 'http://localhost:5000/api/users/register-teacher';

// --- Styled Components for Modal ---
const ModalOverlay = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.7);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
`;

const ModalContent = styled.div`
    background: var(--color-card-bg);
    padding: 30px;
    border-radius: 10px;
    width: 90%;
    max-width: 450px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.6);
`;

const Input = styled.input`
    width: 100%;
    padding: 10px 15px;
    margin: 10px 0;
    border: 1px solid #5d7c9a;
    background: var(--color-background);
    color: var(--color-text-light);
    border-radius: 6px;
`;

const SubmitButton = styled.button`
    background: var(--color-primary);
    color: white;
    padding: 10px 15px;
    border: none;
    border-radius: 5px;
    font-weight: bold;
    cursor: pointer;
    margin-top: 15px;
    width: 100%;
    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
`;

const CloseButton = styled.button`
    background: transparent;
    color: #e74c3c;
    border: none;
    font-size: 1.5em;
    cursor: pointer;
    position: absolute;
    top: 15px;
    right: 15px;
`;

// --- Main Modal Component ---
const AddTeacherModal = ({ onClose, onTeacherAdded }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('teacher123'); // Default password for simplicity
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await axios.post(MODAL_API, { name, email, password });
            
            alert(`Teacher ${response.data.name} successfully added!`);
            onTeacherAdded(); // Parent component ko refresh ke liye batana
            onClose(); // Modal band karna

        } catch (err) {
            const errorMessage = err.response && err.response.data && err.response.data.message
                ? err.response.data.message
                : 'Teacher ko add karne mein galti hui.';
            
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ModalOverlay onClick={onClose}>
            <ModalContent onClick={e => e.stopPropagation()}> {/* Click outside band ho */}
                <CloseButton onClick={onClose}>&times;</CloseButton>
                <h3 style={{ color: 'var(--color-secondary)', marginBottom: '15px' }}>+ Add New Teacher</h3>
                
                {error && <p style={{ color: '#e74c3c', marginBottom: '10px' }}>{error}</p>}
                
                <form onSubmit={handleSubmit}>
                    <Input 
                        type="text" 
                        placeholder="Poora Naam" 
                        required 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                    <Input 
                        type="email" 
                        placeholder="Official Email" 
                        required 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <Input 
                        type="password" 
                        placeholder="Temporary Password (Default: teacher123)" 
                        required 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        minLength="6"
                    />
                    <SubmitButton type="submit" disabled={loading}>
                        {loading ? 'ADDING...' : 'ADD TEACHER'}
                    </SubmitButton>
                </form>
                <p style={{ fontSize: '0.8em', color: '#95a5a6', marginTop: '10px' }}>
                    **Note:** Password will be hashed and set as '{password}'.
                </p>
            </ModalContent>
        </ModalOverlay>
    );
};

export default AddTeacherModal;