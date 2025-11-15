
// frontend/src/components/Admin/AdminDashboard.jsx - FINAL COMPLETE CODE

import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { Navigate } from 'react-router-dom';

// Import Modal (Make sure AddTeacherModal.jsx file is created in the same folder)
import AddTeacherModal from './AddTeacherModal'; 

// --- API Endpoints ---
const USER_STATS_API = 'http://localhost:5000/api/users/counts';
const SUBJECT_STATS_API = 'http://localhost:5000/api/subjects/counts';
const USER_API_BASE = 'http://localhost:5000/api/users'; // Delete/Edit/Fetch ke liye
const TEACHER_API_ALL = USER_API_BASE + '/all?role=teacher';
const STUDENT_API_ALL = USER_API_BASE + '/all?role=student';
const SUBJECT_API_ALL = 'http://localhost:5000/api/subjects/all';
const ASSIGN_API = 'http://localhost:5000/api/subjects/assign';

// --- Global Data Options (Jo Signup/Filters mein use hote hain) ---
const DEPT_OPTIONS = ["English", "Computer Science", "Finance", "Accounting", "BBA"];
const SEMESTER_OPTIONS = Array.from({ length: 8 }, (_, i) => 
    `${i + 1}${i === 0 ? 'st' : i === 1 ? 'nd' : i === 2 ? 'rd' : 'th'} Semester`
);


// --- Styled Components ---

const DashboardLayout = styled.div`
    max-width: 1200px;
    margin: 50px auto;
    padding: 40px;
    background: var(--color-card-bg);
    border-radius: var(--border-radius-lg);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
`;

const TabsContainer = styled.div`
    display: flex;
    margin-bottom: 30px;
    border-bottom: 2px solid #5d7c9a;
    overflow-x: auto; 
    gap: 10px;
`;

const TabButton = styled.button`
    flex-shrink: 0; 
    padding: 15px 25px;
    border: none;
    background: ${props => props.$isActive ? 'var(--color-primary)' : 'transparent'};
    color: ${props => props.$isActive ? 'white' : 'var(--color-text-light)'};
    font-weight: bold;
    cursor: pointer;
    border-radius: 8px 8px 0 0;
    border-bottom: 3px solid ${props => props.$isActive ? 'var(--color-secondary)' : 'transparent'};
    transition: all 0.2s ease;
`;

const StatsGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
    margin-bottom: 40px;
`;

const StatCard = styled.div`
    background: var(--color-background);
    padding: 25px;
    border-radius: 8px;
    border-left: 5px solid ${props => props.$color};
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);

    h3 { color: ${props => props.$color}; margin-bottom: 5px; }
    p { font-size: 2em; font-weight: bold; color: var(--color-text-light); }
`;

const TableWrapper = styled.div`
    overflow-x: auto;
    background: var(--color-background);
    border-radius: 8px;
    padding: 15px;
`;

const StyledTable = styled.table`
    width: 100%;
    border-collapse: collapse;

    th, td {
        padding: 12px 15px;
        text-align: left;
        border-bottom: 1px solid #5d7c9a;
        color: var(--color-text-light);
    }

    th {
        background-color: var(--color-secondary);
        color: white;
        text-transform: uppercase;
        font-size: 0.9em;
    }
`;

const ActionButton = styled.button`
    padding: 6px 12px;
    margin-right: 5px;
    border-radius: 4px;
    border: none;
    cursor: pointer;
    background: ${props => props.$edit ? 'var(--color-primary)' : '#e74c3c'};
    color: white;
    font-size: 0.8em;
    &:hover { opacity: 0.8; }
`;

const Input = styled.input`
    padding: 10px 15px;
    border-radius: 8px;
    border: 1px solid #5d7c9a;
    background: var(--color-background);
    color: var(--color-text-light);
    font-size: 1em;
    width: 100%;
    max-width: 400px;
`;

const Select = styled.select`
    padding: 8px;
    border-radius: 4px;
    border: 1px solid #5d7c9a;
    background: var(--color-card-bg);
    color: var(--color-text-light);
    cursor: pointer;
    transition: all 0.2s ease;
`;

const FilterContainer = styled.div`
    display: flex;
    gap: 20px;
    margin-bottom: 20px;
    padding: 10px;
    background: var(--color-card-bg);
    border-radius: 8px;
`;


// --- Helper Components (Teacher Management) ---

const TeacherManagement = ({ onOpenModal, onTeacherAdded }) => {
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [forceRefresh, setForceRefresh] = useState(false); // Delete/Add ke baad refresh ke liye

    // --- Fetch Data ---
    const fetchTeachers = async () => {
        try {
            const response = await axios.get(TEACHER_API_ALL); 
            const mappedTeachers = response.data.map(t => ({
                id: t._id, 
                name: t.name,
                email: t.email,
                courses: 'N/A' // Courses count fetching abhi baki hai
            }));
            setTeachers(mappedTeachers);
            setLoading(false);
            onTeacherAdded(); // Stats ko bhi refresh karo
        } catch (err) {
            console.error("Teacher Fetch Error:", err);
            setError("Teachers list not found!");
            setLoading(false);
        }
    };
    
    useEffect(() => {
        fetchTeachers();
    }, [forceRefresh]); 

    // --- Action Handlers ---
    const handleAddTeacher = () => {
        onOpenModal(() => setForceRefresh(prev => !prev)); // Modal kholo aur refresh callback pass karo
    };

    const handleEdit = (teacher) => {
        alert(`Action: ${teacher.name} ke details Edit karne ka form.`);
    };

    const handleDelete = async (userId, name) => {
        if (window.confirm(`Kya aap Teacher ${name} ko hamesha ke liye delete karna chahte hain?`)) {
            try {
                await axios.delete(`${USER_API_BASE}/${userId}`);
                alert(`Teacher ${name} successfully deleted.`);
                setForceRefresh(prev => !prev); // Data refresh trigger karo
            } catch (err) {
                console.error("Delete Failed:", err);
                alert("Teacher ko delete karne mein galti hui.");
            }
        }
    };
    
    if (loading) return <p style={{ color: 'var(--color-secondary)' }}>Loading Teachers...</p>;
    if (error) return <p style={{ color: '#e74c3c' }}>Error: {error}</p>;

    return (
        <>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' }}>
                <ActionButton $edit onClick={handleAddTeacher} style={{ padding: '10px 20px', fontSize: '1em' }}>
                    + Add New Teacher
                </ActionButton>
            </div>

            <TableWrapper>
                <StyledTable>
                    <thead>
                        <tr><th>ID</th><th>Name</th><th>Email</th><th>Courses</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                        {teachers.length === 0 ? (
                            <tr><td colSpan="5" style={{ textAlign: 'center', color: '#f1c40f' }}>No teachers found.</td></tr>
                        ) : (
                            teachers.map(t => (
                                <tr key={t.id}>
                                    <td>{t.id.slice(-4)}</td> 
                                    <td>{t.name}</td>
                                    <td>{t.email}</td>
                                    <td>{t.courses}</td>
                                    <td>
                                        <ActionButton $edit onClick={() => handleEdit(t)}>Edit</ActionButton>
                                        <ActionButton onClick={() => handleDelete(t.id, t.name)}>Delete</ActionButton>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </StyledTable>
            </TableWrapper>
        </>
    );
};


// --- Helper Components (Course Assignment) ---

const CourseAssignment = () => {
    const [allCourses, setAllCourses] = useState([]);
    const [teachersList, setTeachersList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    // Filter States
    const [searchTerm, setSearchTerm] = useState(''); 
    const [filterDept, setFilterDept] = useState('');
    const [filterSem, setFilterSem] = useState('');

    // --- Data Fetching Logic ---
    useEffect(() => {
        const fetchData = async () => {
            try {
                const coursesResponse = await axios.get(SUBJECT_API_ALL);
                const teachersResponse = await axios.get(USER_API_BASE + '/all?role=teacher');
                
                setAllCourses(coursesResponse.data);
                setTeachersList(teachersResponse.data);
                setLoading(false);
            } catch (err) {
                console.error("Assignment Fetch Error:", err);
                setError("Courses ya Teachers list load nahi ho saki.");
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleAssignTeacher = async (subjectId, teacherId) => {
        if (!teacherId) return;

        try {
            const response = await axios.post(ASSIGN_API, { subjectId, teacherId });

            setAllCourses(prevCourses => 
                prevCourses.map(c => 
                    c._id === subjectId ? response.data.subject : c
                )
            );
            alert(`Teacher successfully assigned!`);

        } catch (err) {
            console.error("Assignment Failed:", err);
            alert("Teacher assign karne mein galti hui.");
        }
    };
    
    // --- FILTER LOGIC ---
    const filteredCourses = allCourses.filter(course => {
        const deptMatch = filterDept === '' || course.department === filterDept;
        const semMatch = filterSem === '' || course.semester === filterSem;
        
        const searchMatch = searchTerm === '' || 
                            course.subjectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            (course.assignedTeacher && course.assignedTeacher.name.toLowerCase().includes(searchTerm.toLowerCase()));
        
        return deptMatch && semMatch && searchMatch;
    });


    if (loading) return <p style={{ color: 'var(--color-secondary)' }}>Loading Courses and Teachers...</p>;
    if (error) return <p style={{ color: '#e74c3c' }}>Error: {error}</p>;

    return (
        <>
            <FilterContainer style={{ marginBottom: '30px', background: 'transparent', padding: '0' }}>
                {/* 1. Department Filter */}
                <Select value={filterDept} onChange={(e) => setFilterDept(e.target.value)} style={{ width: '200px' }}>
                    <option value="">-- All Departments --</option>
                    {DEPT_OPTIONS.map(dept => (<option key={dept} value={dept}>{dept}</option>))}
                </Select>

                {/* 2. Semester Filter */}
                <Select value={filterSem} onChange={(e) => setFilterSem(e.target.value)} style={{ width: '200px' }}>
                    <option value="">-- All Semesters --</option>
                    {SEMESTER_OPTIONS.map(sem => (<option key={sem} value={sem}>{sem}</option>))}
                </Select>
                
                {/* 3. Search Box */}
                <Input 
                    type="text"
                    placeholder="Search Subject/Teacher..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ width: '100%', maxWidth: '300px' }}
                />
            </FilterContainer>

            <TableWrapper>
                <StyledTable>
                    <thead>
                        <tr><th>Course Name</th><th>Dept.</th><th>Semester</th><th>Assign Teacher</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                        {filteredCourses.length === 0 ? (
                             <tr><td colSpan="5" style={{ textAlign: 'center', color: 'orange' }}>No courses found matching filters.</td></tr>
                        ) : (
                            filteredCourses.map(c => {
                                const currentTeacher = c.assignedTeacher;
                                const isAssigned = currentTeacher !== null;

                                return (
                                    <tr key={c._id}>
                                        <td>{c.subjectName}</td>
                                        <td>{c.department}</td>
                                        <td>{c.semester}</td>
                                        <td>
                                            <Select 
                                                value={isAssigned ? currentTeacher._id : ""} 
                                                onChange={(e) => handleAssignTeacher(c._id, e.target.value)}
                                                style={{ minWidth: '150px' }}
                                            >
                                                <option value="" disabled>-- Select Teacher --</option>
                                                {teachersList.map(t => (
                                                    <option key={t._id} value={t._id}>
                                                        {t.name}
                                                    </option>
                                                ))}
                                            </Select>
                                        </td>
                                        <td>
                                            <span style={{ 
                                                color: isAssigned ? 'var(--color-primary)' : '#f1c40f', 
                                                fontWeight: 'bold' 
                                            }}>
                                                {isAssigned ? currentTeacher.name : 'Unassigned'}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </StyledTable>
            </TableWrapper>
        </>
    );
};


// --- Helper Components (Student Management) ---

const StudentManagement = () => {
    const [allStudents, setAllStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [forceRefresh, setForceRefresh] = useState(false);
    
    // Filter States
    const [selectedDept, setSelectedDept] = useState('');
    const [selectedSemester, setSelectedSemester] = useState('');

    const USER_API_BASE = 'http://localhost:5000/api/users'; // Delete/Edit ke liye

    // --- Fetch Data ---
    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const response = await axios.get(STUDENT_API_ALL); 
                const studentsWithData = response.data.filter(u => u.rollNumber);
                
                setAllStudents(studentsWithData);
                setLoading(false);
            } catch (err) {
                console.error("Student Fetch Error:", err);
                setError("Student list load nahi ho saki. Server status check karein.");
                setLoading(false);
            }
        };

        fetchStudents();
    }, [forceRefresh]);

    // --- Action Handlers ---
    const handleDelete = async (userId, name) => {
        if (window.confirm(`Kya aap ${name} (Roll No: ${userId.slice(-4)}) ko hamesha ke liye delete karna chahte hain?`)) {
            try {
                await axios.delete(`${USER_API_BASE}/${userId}`);
                alert(`${name} successfully deleted.`);
                setForceRefresh(prev => !prev);
            } catch (err) {
                console.error("Delete Failed:", err);
                alert("Student ko delete karne mein galti hui.");
            }
        }
    };

    const handleEdit = (student) => {
        alert(`Editing functionality for ${student.name} will open a modal for updating data.`);
    };
    
    // --- FILTER LOGIC ---
    const filteredStudents = allStudents.filter(s => {
        const deptMatch = selectedDept === '' || s.department === selectedDept;
        const semesterMatch = selectedSemester === '' || s.semester === selectedSemester;
        
        return deptMatch && semesterMatch;
    });

    if (loading) return <p style={{ color: 'var(--color-secondary)' }}>Loading Students...</p>;
    if (error) return <p style={{ color: '#e74c3c' }}>Error: {error}</p>;

    return (
        <>
            <FilterContainer>
                {/* Department Filter */}
                <Select value={selectedDept} onChange={(e) => setSelectedDept(e.target.value)} style={{ width: '200px' }}>
                    <option value="">-- Filter by Dept. --</option>
                    {DEPT_OPTIONS.map(dept => (<option key={dept} value={dept}>{dept}</option>))}
                </Select>

                {/* Semester Filter */}
                <Select value={selectedSemester} onChange={(e) => setSelectedSemester(e.target.value)} style={{ width: '200px' }}>
                    <option value="">-- Filter by Semester --</option>
                    {SEMESTER_OPTIONS.map(sem => (<option key={sem} value={sem}>{sem}</option>))}
                </Select>
            </FilterContainer>

            <TableWrapper>
                <StyledTable>
                    <thead>
                        <tr><th>Roll No.</th><th>Student Name</th><th>Dept.</th><th>Semester</th><th>Joined Date</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                        {filteredStudents.length === 0 ? (
                            <tr><td colSpan="6" style={{ textAlign: 'center', color: '#f1c40f' }}>No students found matching filters.</td></tr>
                        ) : (
                            filteredStudents.map(s => (
                                <tr key={s.rollNumber}>
                                    <td>{s.rollNumber}</td>
                                    <td>{s.name}</td>
                                    <td>{s.department}</td>
                                    <td>{s.semester}</td>
                                    <td>{new Date(s.createdAt).toLocaleDateString()}</td>
                                    <td>
                                        <ActionButton $edit onClick={() => handleEdit(s)}>Edit</ActionButton>
                                        <ActionButton onClick={() => handleDelete(s._id, s.name)}>Delete</ActionButton>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </StyledTable>
            </TableWrapper>
        </>
    );
};


// --- Main Admin Dashboard ---
const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [stats, setStats] = useState({ totalTeachers: '...', totalStudents: '...', totalCourses: '...' });
    const [loadingStats, setLoadingStats] = useState(true);
    const [showModal, setShowModal] = useState(false); // New state for modal
    const [refreshTrigger, setRefreshTrigger] = useState(false); // New state for modal

    // LIVE STATS FETCHING
    useEffect(() => {
        const fetchStats = async () => {
            try {
                const userResponse = await axios.get(USER_STATS_API);
                const courseResponse = await axios.get(SUBJECT_STATS_API);

                setStats({
                    totalTeachers: userResponse.data.teachers,
                    totalStudents: userResponse.data.students,
                    totalCourses: courseResponse.data.courses,
                });
                setLoadingStats(false);

            } catch (error) {
                console.error("Overview Stats Error:", error);
                setStats({ 
                    totalTeachers: 'ERR', 
                    totalStudents: 'ERR', 
                    totalCourses: 'ERR' 
                });
                setLoadingStats(false);
            }
        };

        fetchStats();
    }, [refreshTrigger]); // refreshTrigger hone par stats dobara load honge

    const handleOpenModal = (onTeacherAddedCallback) => {
        // Modal kholne ka function
        setShowModal(true);
    };

    const handleTeacherAdded = () => {
        // Teacher add hone ke baad stats aur teacher list refresh karne ke liye
        setRefreshTrigger(prev => !prev); 
    };


    const renderContent = () => {
        switch (activeTab) {
            case 'overview':
                return (
                    <StatsGrid>
                        <StatCard $color="#f1c40f">
                            <h3>Total Students</h3>
                            <p>{loadingStats ? '...' : stats.totalStudents}</p>
                        </StatCard>
                        <StatCard $color="var(--color-secondary)">
                            <h3>Total Teachers</h3>
                            <p>{loadingStats ? '...' : stats.totalTeachers}</p>
                        </StatCard>
                        <StatCard $color="var(--color-primary)">
                            <h3>Total Courses</h3>
                            <p>{loadingStats ? '...' : stats.totalCourses}</p>
                        </StatCard>
                    </StatsGrid>
                );
            case 'teachers':
                // onTeacherAdded prop TeacherManagement ko pass kiya
                return <TeacherManagement onOpenModal={handleOpenModal} onTeacherAdded={handleTeacherAdded} />;
            case 'courses':
                return <CourseAssignment />;
            case 'students':
                return <StudentManagement />;
            default:
                return null;
        }
    };

    return (
        <DashboardLayout>
            <h1 style={{ color: 'var(--color-primary)', marginBottom: '30px' }}>👑 Admin Control Panel</h1>

            <TabsContainer>
                <TabButton $isActive={activeTab === 'overview'} onClick={() => setActiveTab('overview')}>Overview</TabButton>
                <TabButton $isActive={activeTab === 'teachers'} onClick={() => setActiveTab('teachers')}>Manage Teachers</TabButton>
                <TabButton $isActive={activeTab === 'courses'} onClick={() => setActiveTab('courses')}>Assign Courses</TabButton>
                <TabButton $isActive={activeTab === 'students'} onClick={() => setActiveTab('students')}>View Students</TabButton>
            </TabsContainer>

            {renderContent()}

            {/* Modal ko hamesha bahar render karein */}
            {showModal && <AddTeacherModal 
                onClose={() => setShowModal(false)} 
                onTeacherAdded={handleTeacherAdded} // Callback pass kiya
            />}
        </DashboardLayout>
    );
};

export default AdminDashboard;
