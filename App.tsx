
import React, { useState, useMemo } from 'react';
import { UserRole, User, Student } from './types';
import { USERS, STUDENTS as INITIAL_STUDENTS } from './constants';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [allStudents, setAllStudents] = useState<Student[]>(INITIAL_STUDENTS);

  const handleLogin = (userId: string) => {
    const user = USERS.find(u => u.id === userId);
    setCurrentUser(user || null);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleUpdateStudent = (updatedStudent: Student) => {
    setAllStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));
  };

  const studentData = useMemo(() => {
    if (currentUser?.role === UserRole.STUDENT) {
      return allStudents.find(s => s.id === currentUser.studentId) || null;
    }
    return null;
  }, [currentUser, allStudents]);

  if (!currentUser) {
    return <Login users={USERS} onLogin={handleLogin} />;
  }

  return (
    <Dashboard 
      user={currentUser} 
      studentData={studentData}
      allStudents={allStudents}
      onUpdateStudent={handleUpdateStudent}
      onLogout={handleLogout} 
    />
  );
};

export default App;
