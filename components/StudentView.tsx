
import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Student, RankInfo } from '../types';
// FIX: Removed unused and non-existent icon imports 'ChevronDown' and 'ChevronsRight'.
import { Award, BookOpen, BarChart2 } from './icons/Icons';

interface StudentViewProps {
  student: Student;
  allStudents: Student[];
}

const calculateRanks = (student: Student, allStudents: Student[]): RankInfo => {
    // FIX: Replaced .at(-1) with bracket notation for compatibility.
    const getScore = (s: Student) => s.performance[s.performance.length - 1]?.cgpa || 0;

    const collegeStudents = [...allStudents].sort((a, b) => getScore(b) - getScore(a));
    const departmentStudents = collegeStudents.filter(s => s.department === student.department);
    const classStudents = departmentStudents.filter(s => s.year === student.year && s.section === student.section);

    return {
        collegeRank: collegeStudents.findIndex(s => s.id === student.id) + 1,
        departmentRank: departmentStudents.findIndex(s => s.id === student.id) + 1,
        classRank: classStudents.findIndex(s => s.id === student.id) + 1,
    };
};

const StudentView: React.FC<StudentViewProps> = ({ student, allStudents }) => {
  // FIX: Replaced .at(-1) with bracket notation for compatibility.
  const [activeSem, setActiveSem] = useState(student.performance[student.performance.length - 1]?.semester || 1);
  
  const ranks = useMemo(() => calculateRanks(student, allStudents), [student, allStudents]);
  const activeSemData = student.performance.find(p => p.semester === activeSem);

  const chartData = student.performance.map(p => ({
    name: `Sem ${p.semester}`,
    CGPA: p.cgpa,
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex items-center gap-4">
            <Award className="w-10 h-10 text-yellow-400" />
            <div>
                <p className="text-slate-400 text-sm">Class Rank</p>
                <p className="text-2xl font-bold text-white">{ranks.classRank}</p>
            </div>
        </div>
         <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex items-center gap-4">
            <Award className="w-10 h-10 text-slate-300" />
            <div>
                <p className="text-slate-400 text-sm">Department Rank</p>
                <p className="text-2xl font-bold text-white">{ranks.departmentRank}</p>
            </div>
        </div>
         <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex items-center gap-4">
            <Award className="w-10 h-10 text-orange-400" />
            <div>
                <p className="text-slate-400 text-sm">College Rank</p>
                <p className="text-2xl font-bold text-white">{ranks.collegeRank}</p>
            </div>
        </div>
      </div>

      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><BarChart2 className="w-6 h-6 text-blue-400" /> Performance History</h2>
        <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="name" tick={{ fill: '#94a3b8' }} />
                    <YAxis domain={[0, 10]} tick={{ fill: '#94a3b8' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }} />
                    <Legend />
                    <Line type="monotone" dataKey="CGPA" stroke="#38bdf8" strokeWidth={2} activeDot={{ r: 8 }} />
                </LineChart>
            </ResponsiveContainer>
        </div>
      </div>
      
      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <div className="p-6">
             <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><BookOpen className="w-6 h-6 text-green-400" /> Semester Details</h2>
            <div className="flex items-center gap-4 mb-4 border-b border-slate-700 pb-4">
                 <label htmlFor="sem-select" className="text-slate-400">Select Semester:</label>
                <select id="sem-select" value={activeSem} onChange={e => setActiveSem(Number(e.target.value))} className="bg-slate-700 border border-slate-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 p-2">
                    {student.performance.map(p => <option key={p.semester} value={p.semester}>Semester {p.semester}</option>)}
                </select>
            </div>
            {activeSemData && (
                 <div className="space-y-4">
                    <div className="flex justify-between items-center text-lg">
                        <span className="font-semibold text-slate-300">CGPA: <span className="text-green-400 font-bold">{activeSemData.cgpa.toFixed(2)}</span></span>
                        <span className="font-semibold text-slate-300">Arrears: <span className="text-red-400 font-bold">{activeSemData.arrears}</span></span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-slate-400">
                            <thead className="text-xs text-slate-300 uppercase bg-slate-700">
                                <tr>
                                    <th scope="col" className="px-6 py-3">Subject Code</th>
                                    <th scope="col" className="px-6 py-3">Subject Name</th>
                                    <th scope="col" className="px-6 py-3 text-center">CI 1</th>
                                    <th scope="col" className="px-6 py-3 text-center">CI 2</th>
                                    <th scope="col" className="px-6 py-3 text-center">CI 3</th>
                                    <th scope="col" className="px-6 py-3 text-center">Average</th>
                                </tr>
                            </thead>
                            <tbody>
                                {activeSemData.subjects.map(sub => {
                                    const avg = ((sub.marks.ci1 + sub.marks.ci2 + sub.marks.ci3) / 3).toFixed(2);
                                    return (
                                    <tr key={sub.subjectId} className="bg-slate-800 border-b border-slate-700 hover:bg-slate-700/50">
                                        <td className="px-6 py-4">{sub.subjectCode}</td>
                                        <th scope="row" className="px-6 py-4 font-medium text-white whitespace-nowrap">{sub.subjectName}</th>
                                        <td className="px-6 py-4 text-center">{sub.marks.ci1}</td>
                                        <td className="px-6 py-4 text-center">{sub.marks.ci2}</td>
                                        <td className="px-6 py-4 text-center">{sub.marks.ci3}</td>
                                        <td className="px-6 py-4 text-center font-bold text-white">{avg}</td>
                                    </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default StudentView;
