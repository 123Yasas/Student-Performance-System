
import React from 'react';
import { User, Student, UserRole } from '../types';
import StudentView from './StudentView';
import AdminView from './AdminView';
import SuperAdminView from './SuperAdminView';
import { LogOut } from './icons/Icons';

interface DashboardProps {
  user: User;
  studentData: Student | null;
  allStudents: Student[];
  onUpdateStudent: (student: Student) => void;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, studentData, allStudents, onUpdateStudent, onLogout }) => {
  const renderContent = () => {
    switch (user.role) {
      case UserRole.STUDENT:
        return studentData ? <StudentView student={studentData} allStudents={allStudents} /> : <div>Loading student data...</div>;
      case UserRole.ADMIN:
        return <AdminView students={allStudents} onUpdateStudent={onUpdateStudent} />;
      case UserRole.SUPER_ADMIN:
        return <SuperAdminView students={allStudents} />;
      default:
        return <div>Invalid user role.</div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-300">
      <header className="bg-slate-800/50 backdrop-blur-sm sticky top-0 z-10 border-b border-slate-700">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div>
              <h1 className="text-xl font-bold text-white">
                Performance Dashboard
              </h1>
              <p className="text-sm text-slate-400">Welcome, {studentData ? studentData.name : user.name}</p>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 text-sm bg-red-600/20 hover:bg-red-600/40 text-red-300 font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default Dashboard;
