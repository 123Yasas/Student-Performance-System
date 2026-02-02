
import React, { useState, useMemo } from 'react';
import { Student, SemesterPerformance, SubjectPerformance } from '../types';
import { DEPARTMENTS, YEARS, SEMESTERS, SECTIONS, SUBJECTS, GRADES, GRADE_POINTS } from '../constants';
import { Eye, Filter, X } from './icons/Icons';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface AdminViewProps {
  students: Student[];
  onUpdateStudent: (student: Student) => void;
}

type SortKey = 'name' | 'registerNumber' | 'department' | 'year' | 'cgpa';
type SortOrder = 'asc' | 'desc';

const StudentHistoryModal: React.FC<{ student: Student, onClose: () => void, onUpdate: (student: Student) => void }> = ({ student, onClose, onUpdate }) => {
    const [editableStudent, setEditableStudent] = useState<Student>(JSON.parse(JSON.stringify(student)));
    const [activeSem, setActiveSem] = useState(student.performance[student.performance.length - 1]?.semester || 1);

    const recalculateAllCumulativeCGPAs = (performance: SemesterPerformance[]) => {
        const sortedPerf = [...performance].sort((a, b) => a.semester - b.semester);
        const allSubjectsSoFar: SubjectPerformance[] = [];
        
        return sortedPerf.map(p => {
            allSubjectsSoFar.push(...p.subjects);
            const totalPoints = allSubjectsSoFar.reduce((acc, sub) => {
                const cieAvg = (sub.marks.ci1 + sub.marks.ci2 + sub.marks.ci3) / 3;
                const gradePoint = GRADE_POINTS[sub.grade] || 0;
                return acc + ((cieAvg / 10) + gradePoint) / 2;
            }, 0);
            
            const cumulativeCGPA = allSubjectsSoFar.length > 0 ? totalPoints / allSubjectsSoFar.length : 0;
            const arrearsCount = p.subjects.filter(s => s.grade === 'U').length;

            return {
                ...p,
                cgpa: parseFloat(cumulativeCGPA.toFixed(2)),
                arrears: arrearsCount
            };
        });
    };

    const handleUpdate = () => {
        onUpdate(editableStudent);
        onClose();
    };
    
    const handleMarkOrGradeChange = (semester: number, subjectId: string, updates: { ci1?: number, ci2?: number, ci3?: number, grade?: string }) => {
        setEditableStudent(prev => {
            const updatedPerformance = prev.performance.map(p => {
                if (p.semester === semester) {
                    const newSubjects = p.subjects.map(s => {
                        if (s.subjectId === subjectId) {
                            return {
                                ...s,
                                marks: {
                                    ...s.marks,
                                    ci1: updates.ci1 !== undefined ? updates.ci1 : s.marks.ci1,
                                    ci2: updates.ci2 !== undefined ? updates.ci2 : s.marks.ci2,
                                    ci3: updates.ci3 !== undefined ? updates.ci3 : s.marks.ci3,
                                },
                                grade: updates.grade !== undefined ? updates.grade : s.grade
                            };
                        }
                        return s;
                    });
                    return { ...p, subjects: newSubjects };
                }
                return p;
            });

            return { 
                ...prev, 
                performance: recalculateAllCumulativeCGPAs(updatedPerformance)
            };
        });
    };

    const activeSemData = editableStudent.performance.find(p => p.semester === activeSem);
    const chartData = editableStudent.performance.map(p => ({ name: `Sem ${p.semester}`, CGPA: p.cgpa }));

    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
            <div className="bg-slate-800 rounded-xl border border-slate-700 w-full max-w-5xl max-h-[90vh] flex flex-col shadow-2xl">
                <div className="flex justify-between items-center p-4 border-b border-slate-700">
                    <h2 className="text-xl font-bold text-white">{student.name}'s Academic Record</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors"><X className="w-6 h-6"/></button>
                </div>
                <div className="p-6 overflow-y-auto space-y-6">
                    <div className="h-48">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                                <XAxis dataKey="name" tick={{ fill: '#94a3b8' }} />
                                <YAxis domain={[0, 10]} tick={{ fill: '#94a3b8' }}/>
                                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                                <Line type="monotone" dataKey="CGPA" stroke="#38bdf8" strokeWidth={2} dot={{ fill: '#38bdf8' }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="flex flex-wrap gap-2 border-b border-slate-700 pb-2">
                        {editableStudent.performance.map(p => (
                            <button key={p.semester} onClick={() => setActiveSem(p.semester)}
                                className={`px-4 py-2 text-sm font-semibold rounded-t-lg transition-all ${activeSem === p.semester ? 'bg-slate-700 text-blue-400 border-b-2 border-blue-400' : 'text-slate-400 hover:bg-slate-700/50'}`}>
                                Semester {p.semester}
                            </button>
                        ))}
                    </div>

                    {activeSemData && (
                        <div className="space-y-4 animate-in fade-in duration-300">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-slate-700/30 p-4 rounded-lg border border-slate-700">
                                    <label className="text-xs uppercase tracking-wider font-bold text-slate-500">Cumulative CGPA (Sem 1 to {activeSem})</label>
                                    <div className="w-full bg-slate-900/50 p-2 rounded-md mt-1 border border-slate-600 text-blue-400 font-black text-xl">
                                        {activeSemData.cgpa.toFixed(2)}
                                    </div>
                                    <p className="text-[10px] text-slate-500 mt-1 italic">* Total average across all semesters up to sem {activeSem}</p>
                                </div>
                                <div className="bg-slate-700/30 p-4 rounded-lg border border-slate-700">
                                    <label className="text-xs uppercase tracking-wider font-bold text-slate-500">Arrears in Semester {activeSem}</label>
                                    <div className="w-full bg-slate-900/50 p-2 rounded-md mt-1 border border-slate-600 text-red-400 font-black text-xl">
                                        {activeSemData.arrears}
                                    </div>
                                    <p className="text-[10px] text-slate-500 mt-1 italic">* Number of 'U' grades in this semester</p>
                                </div>
                            </div>
                            
                            <h4 className="font-semibold text-white mt-4 flex items-center gap-2">Performance Breakdown - Sem {activeSem}</h4>
                             <div className="overflow-x-auto rounded-lg border border-slate-700">
                                <table className="w-full text-sm text-left text-slate-400">
                                    <thead className="text-xs text-slate-300 uppercase bg-slate-700/50">
                                        <tr>
                                            <th scope="col" className="px-4 py-3">Subject</th>
                                            <th scope="col" className="px-4 py-3 text-center">CI 1</th>
                                            <th scope="col" className="px-4 py-3 text-center">CI 2</th>
                                            <th scope="col" className="px-4 py-3 text-center">CI 3</th>
                                            <th scope="col" className="px-4 py-3 text-center">Grade</th>
                                            <th scope="col" className="px-4 py-3 text-center">Subject Score</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {activeSemData.subjects.map(sub => {
                                            const subCieAvg = (sub.marks.ci1 + sub.marks.ci2 + sub.marks.ci3) / 3;
                                            const subScore = ((subCieAvg / 10) + (GRADE_POINTS[sub.grade] || 0)) / 2;
                                            return (
                                                <tr key={sub.subjectId} className="bg-slate-800 border-b border-slate-700 last:border-none">
                                                    <th scope="row" className="px-4 py-3 font-medium text-white whitespace-nowrap">
                                                      <div className="flex flex-col">
                                                        <span className="truncate max-w-[150px]">{sub.subjectName}</span>
                                                        <span className="text-xs text-slate-500">{sub.subjectCode}</span>
                                                      </div>
                                                    </th>
                                                    <td className="px-2 py-2 text-center">
                                                        <input type="number" value={sub.marks.ci1} onChange={e => handleMarkOrGradeChange(activeSem, sub.subjectId, { ci1: parseInt(e.target.value) || 0 })} className="w-14 text-center bg-slate-700 p-1 rounded border border-slate-600 focus:ring-2 focus:ring-blue-500 outline-none" />
                                                    </td>
                                                    <td className="px-2 py-2 text-center">
                                                        <input type="number" value={sub.marks.ci2} onChange={e => handleMarkOrGradeChange(activeSem, sub.subjectId, { ci2: parseInt(e.target.value) || 0 })} className="w-14 text-center bg-slate-700 p-1 rounded border border-slate-600 focus:ring-2 focus:ring-blue-500 outline-none" />
                                                    </td>
                                                    <td className="px-2 py-2 text-center">
                                                        <input type="number" value={sub.marks.ci3} onChange={e => handleMarkOrGradeChange(activeSem, sub.subjectId, { ci3: parseInt(e.target.value) || 0 })} className="w-14 text-center bg-slate-700 p-1 rounded border border-slate-600 focus:ring-2 focus:ring-blue-500 outline-none" />
                                                    </td>
                                                    <td className="px-2 py-2 text-center">
                                                        <select value={sub.grade} onChange={e => handleMarkOrGradeChange(activeSem, sub.subjectId, { grade: e.target.value })} className="bg-slate-700 p-1 rounded border border-slate-600 focus:ring-2 focus:ring-blue-500 outline-none text-white text-xs">
                                                            {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
                                                        </select>
                                                    </td>
                                                    <td className="px-4 py-2 text-center font-bold text-green-400">
                                                        {subScore.toFixed(2)}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
                <div className="p-4 border-t border-slate-700 flex justify-end gap-3 bg-slate-800/80">
                     <button onClick={onClose} className="px-5 py-2 rounded-lg text-slate-300 hover:bg-slate-700 font-semibold transition-colors">Cancel</button>
                     <button onClick={handleUpdate} className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded-lg shadow-lg shadow-blue-900/20 transition-all">Save Records</button>
                </div>
            </div>
        </div>
    );
};


const AdminView: React.FC<AdminViewProps> = ({ students, onUpdateStudent }) => {
  const [filters, setFilters] = useState({ department: '', year: '', semester: '', section: '', subject: '', search: '' });
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [sortConfig, setSortConfig] = useState<{ key: SortKey; order: SortOrder }>({ key: 'cgpa', order: 'desc' });

  const allSubjects = useMemo(() => {
    const subjects = Object.values(SUBJECTS).flat();
    return subjects.filter((subject, index, self) =>
      index === self.findIndex((s) => s.id === subject.id)
    );
  }, []);

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };
  
  const clearFilters = () => setFilters({ department: '', year: '', semester: '', section: '', subject: '', search: '' });

  const handleSort = (key: SortKey) => {
    setSortConfig(prev => ({
      key,
      order: prev.key === key && prev.order === 'desc' ? 'asc' : 'desc'
    }));
  };

  const filteredAndSortedStudents = useMemo(() => {
    const filtered = students.filter(s => 
      (!filters.department || s.department === filters.department) &&
      (!filters.year || s.year === parseInt(filters.year)) &&
      (!filters.section || s.section === filters.section) &&
      (!filters.semester || s.performance.some(p => p.semester === parseInt(filters.semester))) &&
      (!filters.subject || s.performance.some(p => p.subjects.some(sub => sub.subjectId === filters.subject))) &&
      (!filters.search || s.name.toLowerCase().includes(filters.search.toLowerCase()) || s.registerNumber.toLowerCase().includes(filters.search.toLowerCase()))
    );

    return filtered.sort((a, b) => {
      let valA: any, valB: any;
      
      switch (sortConfig.key) {
        case 'name': valA = a.name; valB = b.name; break;
        case 'registerNumber': valA = a.registerNumber; valB = b.registerNumber; break;
        case 'department': valA = a.department; valB = b.department; break;
        case 'year': valA = a.year; valB = b.year; break;
        case 'cgpa': 
          valA = a.performance[a.performance.length - 1]?.cgpa || 0;
          valB = b.performance[b.performance.length - 1]?.cgpa || 0;
          break;
        default: return 0;
      }

      if (valA < valB) return sortConfig.order === 'asc' ? -1 : 1;
      if (valA > valB) return sortConfig.order === 'asc' ? 1 : -1;
      return 0;
    });
  }, [students, filters, sortConfig]);

  const SortIndicator = ({ column }: { column: SortKey }) => {
    if (sortConfig.key !== column) return <span className="text-slate-600">↕</span>;
    return <span>{sortConfig.order === 'asc' ? '↑' : '↓'}</span>;
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
        <h3 className="font-bold text-lg mb-6 flex items-center gap-2 text-white"><Filter className="w-5 h-5 text-blue-400"/> Filter & Search Students</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
           <div className="lg:col-span-2">
            <input 
              type="text" 
              name="search" 
              placeholder="Search name or register number..." 
              value={filters.search} 
              onChange={handleFilterChange}
              className="w-full bg-slate-700 border border-slate-600 p-2.5 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <select name="department" value={filters.department} onChange={handleFilterChange} className="bg-slate-700 border border-slate-600 p-2.5 rounded-lg text-white">
            <option value="">All Departments</option>
            {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          <select name="year" value={filters.year} onChange={handleFilterChange} className="bg-slate-700 border border-slate-600 p-2.5 rounded-lg text-white">
            <option value="">All Years</option>
            {YEARS.map(y => <option key={y} value={y}>Year {y}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <select name="semester" value={filters.semester} onChange={handleFilterChange} className="bg-slate-700 border border-slate-600 p-2 rounded-lg text-white text-sm">
            <option value="">All Semesters</option>
            {SEMESTERS.map(s => <option key={s} value={s}>Sem {s}</option>)}
          </select>
          <select name="section" value={filters.section} onChange={handleFilterChange} className="bg-slate-700 border border-slate-600 p-2 rounded-lg text-white text-sm">
            <option value="">All Sections</option>
            {SECTIONS.map(s => <option key={s} value={s}>Section {s}</option>)}
          </select>
           <select name="subject" value={filters.subject} onChange={handleFilterChange} className="bg-slate-700 border border-slate-600 p-2 rounded-lg text-white text-sm col-span-2">
            <option value="">Filter by Subject Enrollment</option>
            {allSubjects.map(s => <option key={s.id} value={s.id}>{s.name} ({s.code})</option>)}
          </select>
        </div>
        <div className="flex justify-end mt-4">
          <button onClick={clearFilters} className="text-sm bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
            <X className="w-4 h-4" /> Reset Filters
          </button>
        </div>
      </div>
      
      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-400">
                <thead className="text-xs text-slate-300 uppercase bg-slate-700/80">
                    <tr>
                        <th scope="col" className="px-6 py-4 cursor-pointer hover:text-white" onClick={() => handleSort('name')}>
                          Name <SortIndicator column="name" />
                        </th>
                        <th scope="col" className="px-6 py-4 cursor-pointer hover:text-white" onClick={() => handleSort('registerNumber')}>
                          Reg. No. <SortIndicator column="registerNumber" />
                        </th>
                        <th scope="col" className="px-6 py-4 cursor-pointer hover:text-white" onClick={() => handleSort('department')}>
                          Dept. <SortIndicator column="department" />
                        </th>
                        <th scope="col" className="px-6 py-4 cursor-pointer hover:text-white" onClick={() => handleSort('year')}>
                          Year <SortIndicator column="year" />
                        </th>
                        <th scope="col" className="px-6 py-4 cursor-pointer hover:text-white text-center bg-slate-600/20" onClick={() => handleSort('cgpa')}>
                          Latest Cumulative CGPA <SortIndicator column="cgpa" />
                        </th>
                        <th scope="col" className="px-6 py-4">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredAndSortedStudents.map(student => (
                        <tr key={student.id} className="bg-slate-800 border-b border-slate-700 hover:bg-slate-700/40 transition-colors group">
                            <th scope="row" className="px-6 py-4 font-medium text-white whitespace-nowrap">{student.name}</th>
                            <td className="px-6 py-4">{student.registerNumber}</td>
                            <td className="px-6 py-4">{student.department}</td>
                            <td className="px-6 py-4">{student.year}</td>
                            <td className="px-6 py-4 text-center font-black text-blue-400 text-base bg-blue-500/5">
                              {student.performance[student.performance.length - 1]?.cgpa.toFixed(2) || 'N/A'}
                            </td>
                            <td className="px-6 py-4">
                                <button onClick={() => setSelectedStudent(student)} className="font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors">
                                    <Eye className="w-4 h-4"/> View / Edit
                                </button>
                            </td>
                        </tr>
                    ))}
                    {filteredAndSortedStudents.length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-6 py-12 text-center text-slate-500 italic">No students found matching current filters.</td>
                      </tr>
                    )}
                </tbody>
            </table>
        </div>
      </div>

      {selectedStudent && (
        <StudentHistoryModal 
          student={selectedStudent} 
          onClose={() => setSelectedStudent(null)}
          onUpdate={onUpdateStudent}
        />
      )}
    </div>
  );
};

export default AdminView;
