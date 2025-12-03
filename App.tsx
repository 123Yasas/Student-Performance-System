
import React, { useState, useMemo } from 'react';
import { UserRole, User, Student } from './types';
import { USERS, STUDENTS } from './constants';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const handleLogin = (userId: string) => {
    const user = USERS.find(u => u.id === userId);
    setCurrentUser(user || null);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const studentData = useMemo(() => {
    if (currentUser?.role === UserRole.STUDENT) {
      return STUDENTS.find(s => s.id === currentUser.studentId) || null;
    }
    return null;
  }, [currentUser]);

  if (!currentUser) {
    return <Login users={USERS} onLogin={handleLogin} />;
  }

  return (
    <Dashboard 
      user={currentUser} 
      studentData={studentData}
      allStudents={STUDENTS}
      onLogout={handleLogout} 
    />
  );
};

export default App;
