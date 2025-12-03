import React, { useState, useMemo } from 'react';
import { Student, SemesterPerformance } from '../types';
import { DEPARTMENTS, YEARS, SEMESTERS, SECTIONS, SUBJECTS } from '../constants';
import { Edit, Eye, Filter, X } from './icons/Icons';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface AdminViewProps {
  students: Student[];
}

const StudentHistoryModal: React.FC<{ student: Student, onClose: () => void, onUpdate: (student: Student) => void }> = ({ student, onClose, onUpdate }) => {
    const [editableStudent, setEditableStudent] = useState<Student>(JSON.parse(JSON.stringify(student)));
    // FIX: Replaced .at(-1) with bracket notation for compatibility.
    const [activeSem, setActiveSem] = useState(student.performance[student.performance.length - 1]?.semester || 1);

    const handleUpdate = () => {
        onUpdate(editableStudent);
        onClose();
    };
    
    const handleSemesterChange = <K extends keyof Omit<SemesterPerformance, 'subjects'>>(semester: number, field: K, value: SemesterPerformance[K]) => {
        setEditableStudent(prev => ({
            ...prev,
            performance: prev.performance.map(p => p.semester === semester ? {...p, [field]: value} : p)
        }));
    };

    const handleMarkChange = (semester: number, subjectId: string, ci: 'ci1' | 'ci2' | 'ci3', value: string) => {
        setEditableStudent(prev => {
            const newPerformance = prev.performance.map(p => {
                if (p.semester === semester) {
                    const newSubjects = p.subjects.map(s => {
                        if (s.subjectId === subjectId) {
                            return {
                                ...s,
                                marks: {
                                    ...s.marks,
                                    [ci]: parseInt(value, 10) || 0
                                }
                            };
                        }
                        return s;
                    });
                    return { ...p, subjects: newSubjects };
                }
                return p;
            });
            return { ...prev, performance: newPerformance };
        });
    };

    const activeSemData = editableStudent.performance.find(p => p.semester === activeSem);
    const chartData = student.performance.map(p => ({ name: `Sem ${p.semester}`, CGPA: p.cgpa }));

    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
            <div className="bg-slate-800 rounded-xl border border-slate-700 w-full max-w-4xl max-h-[90vh] flex flex-col">
                <div className="flex justify-between items-center p-4 border-b border-slate-700">
                    <h2 className="text-xl font-bold text-white">{student.name}'s History & Marks</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-white"><X className="w-6 h-6"/></button>
                </div>
                <div className="p-6 overflow-y-auto space-y-6">
                    <div className="h-60">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <XAxis dataKey="name" tick={{ fill: '#94a3b8' }} />
                                <YAxis domain={[0, 10]} tick={{ fill: '#94a3b8' }}/>
                                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                                <Line type="monotone" dataKey="CGPA" stroke="#38bdf8" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="flex border-b border-slate-700">
                        {editableStudent.performance.map(p => (
                            <button key={p.semester} onClick={() => setActiveSem(p.semester)}
                                className={`px-4 py-2 text-sm font-medium ${activeSem === p.semester ? 'text-blue-400 border-b-2 border-blue-400' : 'text-slate-400 hover:bg-slate-700/50'}`}>
                                Semester {p.semester}
                            </button>
                        ))}
                    </div>

                    {activeSemData && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm text-slate-400">CGPA</label>
                                    <input type="number" step="0.01" value={activeSemData.cgpa} onChange={e => handleSemesterChange(activeSem, 'cgpa', parseFloat(e.target.value))}
                                    className="w-full bg-slate-700 p-2 rounded-md mt-1 border border-slate-600 focus:ring-blue-500 focus:border-blue-500" />
                                </div>
                                <div>
                                    <label className="text-sm text-slate-400">Arrears</label>
                                    <input type="number" value={activeSemData.arrears} onChange={e => handleSemesterChange(activeSem, 'arrears', parseInt(e.target.value))}
                                    className="w-full bg-slate-700 p-2 rounded-md mt-1 border border-slate-600 focus:ring-blue-500 focus:border-blue-500" />
                                </div>
                            </div>
                            
                            <h4 className="font-semibold text-white mt-4 border-t border-slate-700 pt-4">Subject Marks for Semester {activeSem}</h4>
                             <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left text-slate-400">
                                    <thead className="text-xs text-slate-300 uppercase bg-slate-700">
                                        <tr>
                                            <th scope="col" className="px-4 py-3">Subject</th>
                                            <th scope="col" className="px-4 py-3 text-center">CI 1</th>
                                            <th scope="col" className="px-4 py-3 text-center">CI 2</th>
                                            <th scope="col" className="px-4 py-3 text-center">CI 3</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {activeSemData.subjects.map(sub => (
                                            <tr key={sub.subjectId} className="bg-slate-800 border-b border-slate-700">
                                                <th scope="row" className="px-4 py-3 font-medium text-white whitespace-nowrap">{sub.subjectName} ({sub.subjectCode})</th>
                                                <td className="px-2 py-2"><input type="number" value={sub.marks.ci1} onChange={e => handleMarkChange(activeSem, sub.subjectId, 'ci1', e.target.value)} className="w-20 text-center bg-slate-700 p-2 rounded-md border border-slate-600 focus:ring-blue-500 focus:border-blue-500" /></td>
                                                <td className="px-2 py-2"><input type="number" value={sub.marks.ci2} onChange={e => handleMarkChange(activeSem, sub.subjectId, 'ci2', e.target.value)} className="w-20 text-center bg-slate-700 p-2 rounded-md border border-slate-600 focus:ring-blue-500 focus:border-blue-500" /></td>
                                                <td className="px-2 py-2"><input type="number" value={sub.marks.ci3} onChange={e => handleMarkChange(activeSem, sub.subjectId, 'ci3', e.target.value)} className="w-20 text-center bg-slate-700 p-2 rounded-md border border-slate-600 focus:ring-blue-500 focus:border-blue-500" /></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
                <div className="p-4 border-t border-slate-700 flex justify-end gap-4">
                     <button onClick={onClose} className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded-lg">Cancel</button>
                     <button onClick={handleUpdate} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg">Save Changes</button>
                </div>
            </div>
        </div>
    );
};


const AdminView: React.FC<AdminViewProps> = ({ students: initialStudents }) => {
  const [students, setStudents] = useState(initialStudents);
  const [filters, setFilters] = useState({ department: '', year: '', semester: '', section: '', subject: '' });
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const allSubjects = useMemo(() => {
    const subjects = Object.values(SUBJECTS).flat();
    // Get unique subjects by ID
    return subjects.filter((subject, index, self) =>
      index === self.findIndex((s) => s.id === subject.id)
    );
  }, []);

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };
  
  const clearFilters = () => setFilters({ department: '', year: '', semester: '', section: '', subject: '' });

  const filteredStudents = useMemo(() => {
    return students.filter(s => 
      (!filters.department || s.department === filters.department) &&
      (!filters.year || s.year === parseInt(filters.year)) &&
      (!filters.section || s.section === filters.section) &&
      (!filters.semester || s.performance.some(p => p.semester === parseInt(filters.semester))) &&
      (!filters.subject || s.performance.some(p => p.subjects.some(sub => sub.subjectId === filters.subject)))
    );
  }, [students, filters]);

  const handleUpdateStudent = (updatedStudent: Student) => {
    setStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));
  };


  return (
    <div className="space-y-6">
      <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-white"><Filter className="w-5 h-5"/> Filters</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <select name="department" value={filters.department} onChange={handleFilterChange} className="bg-slate-700 p-2 rounded-md">
            <option value="">All Departments</option>
            {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          <select name="year" value={filters.year} onChange={handleFilterChange} className="bg-slate-700 p-2 rounded-md">
            <option value="">All Years</option>
            {YEARS.map(y => <option key={y} value={y}>Year {y}</option>)}
          </select>
          <select name="semester" value={filters.semester} onChange={handleFilterChange} className="bg-slate-700 p-2 rounded-md">
            <option value="">All Semesters</option>
            {SEMESTERS.map(s => <option key={s} value={s}>Sem {s}</option>)}
          </select>
          <select name="section" value={filters.section} onChange={handleFilterChange} className="bg-slate-700 p-2 rounded-md">
            <option value="">All Sections</option>
            {SECTIONS.map(s => <option key={s} value={s}>Section {s}</option>)}
          </select>
           <select name="subject" value={filters.subject} onChange={handleFilterChange} className="bg-slate-700 p-2 rounded-md">
            <option value="">All Subjects</option>
            {allSubjects.map(s => <option key={s.id} value={s.id}>{s.name} ({s.code})</option>)}
          </select>
          <button onClick={clearFilters} className="bg-slate-600 hover:bg-slate-500 rounded-md flex items-center justify-center gap-2">
            <X className="w-4 h-4" /> Clear
          </button>
        </div>
      </div>
      
      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-400">
                <thead className="text-xs text-slate-300 uppercase bg-slate-700">
                    <tr>
                        <th scope="col" className="px-6 py-3">Name</th>
                        <th scope="col" className="px-6 py-3">Reg. No.</th>
                        <th scope="col" className="px-6 py-3">Dept.</th>
                        <th scope="col" className="px-6 py-3">Year</th>
                        <th scope="col" className="px-6 py-3">Latest CGPA</th>
                        <th scope="col" className="px-6 py-3">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredStudents.map(student => (
                        <tr key={student.id} className="bg-slate-800 border-b border-slate-700 hover:bg-slate-700/50">
                            <th scope="row" className="px-6 py-4 font-medium text-white whitespace-nowrap">{student.name}</th>
                            <td className="px-6 py-4">{student.registerNumber}</td>
                            <td className="px-6 py-4">{student.department}</td>
                            <td className="px-6 py-4">{student.year}</td>
                            {/* FIX: Replaced .at(-1) with bracket notation for compatibility. */}
                            <td className="px-6 py-4 font-bold text-white">{student.performance[student.performance.length - 1]?.cgpa.toFixed(2) || 'N/A'}</td>
                            <td className="px-6 py-4">
                                <button onClick={() => setSelectedStudent(student)} className="font-medium text-blue-400 hover:underline flex items-center gap-1">
                                    <Eye className="w-4 h-4"/> View / Edit
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>

      {selectedStudent && (
        <StudentHistoryModal 
          student={selectedStudent} 
          onClose={() => setSelectedStudent(null)}
          onUpdate={handleUpdateStudent}
        />
      )}
    </div>
  );
};

export default AdminView;