
import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Student, RankInfo } from '../types';
import { Award, BookOpen, BarChart2 } from './icons/Icons';
import { GRADE_POINTS } from '../constants';

interface StudentViewProps {
  student: Student;
  allStudents: Student[];
}

// Helper function to calculate ranks for the student across different levels
const calculateRanks = (student: Student, allStudents: Student[]): RankInfo => {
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
  const [activeSem, setActiveSem] = useState(student.performance[student.performance.length - 1]?.semester || 1);
  
  const ranks = useMemo(() => calculateRanks(student, allStudents), [student, allStudents]);
  const activeSemData = student.performance.find(p => p.semester === activeSem);

  const chartData = student.performance.map(p => ({
    name: `Sem ${p.semester}`,
    CGPA: p.cgpa,
  }));

  return (
    <div className="space-y-6">
      {/* Top Rank Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex items-center gap-4 group hover:border-blue-500/50 transition-colors">
            <div className="p-3 bg-yellow-400/10 rounded-lg group-hover:scale-110 transition-transform">
              <Award className="w-8 h-8 text-yellow-400" />
            </div>
            <div>
                <p className="text-slate-400 text-sm font-medium">Class Rank</p>
                <p className="text-3xl font-black text-white">{ranks.classRank}</p>
            </div>
        </div>
         <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex items-center gap-4 group hover:border-blue-500/50 transition-colors">
            <div className="p-3 bg-slate-400/10 rounded-lg group-hover:scale-110 transition-transform">
              <Award className="w-8 h-8 text-slate-300" />
            </div>
            <div>
                <p className="text-slate-400 text-sm font-medium">Dept. Rank</p>
                <p className="text-3xl font-black text-white">{ranks.departmentRank}</p>
            </div>
        </div>
         <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex items-center gap-4 group hover:border-blue-500/50 transition-colors">
            <div className="p-3 bg-blue-400/10 rounded-lg group-hover:scale-110 transition-transform">
              <Award className="w-8 h-8 text-blue-400" />
            </div>
            <div>
                <p className="text-slate-400 text-sm font-medium">College Rank</p>
                <p className="text-3xl font-black text-white">{ranks.collegeRank}</p>
            </div>
        </div>
      </div>

      {/* Progress Chart */}
      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
        <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
          <BarChart2 className="w-5 h-5 text-blue-400" />
          Academic Progress (CGPA)
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: '#94a3b8' }} />
              <YAxis domain={[0, 10]} tick={{ fill: '#94a3b8' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                itemStyle={{ color: '#38bdf8' }}
              />
              <Legend />
              <Line type="monotone" dataKey="CGPA" stroke="#38bdf8" strokeWidth={3} dot={{ r: 6, fill: '#38bdf8' }} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Semester Details */}
      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden shadow-xl">
        <div className="p-4 border-b border-slate-700 bg-slate-700/30 flex flex-wrap gap-2">
          {student.performance.map(p => (
            <button
              key={p.semester}
              onClick={() => setActiveSem(p.semester)}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeSem === p.semester ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' : 'bg-slate-700 text-slate-400 hover:bg-slate-600'}`}
            >
              Sem {p.semester}
            </button>
          ))}
        </div>
        
        {activeSemData && (
          <div className="p-6 space-y-6">
            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[200px] bg-slate-900/50 p-4 rounded-lg border border-slate-700/50">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Semester CGPA</p>
                <p className="text-2xl font-black text-blue-400">{activeSemData.cgpa.toFixed(2)}</p>
              </div>
              <div className="flex-1 min-w-[200px] bg-slate-900/50 p-4 rounded-lg border border-slate-700/50">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Arrears</p>
                <p className={`text-2xl font-black ${activeSemData.arrears > 0 ? 'text-red-400' : 'text-green-400'}`}>{activeSemData.arrears}</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-slate-400">
                <thead className="text-xs text-slate-300 uppercase bg-slate-700/50">
                  <tr>
                    <th className="px-6 py-3">Subject</th>
                    <th className="px-6 py-3 text-center">Grade</th>
                    <th className="px-6 py-3 text-center">Subject Score</th>
                  </tr>
                </thead>
                <tbody>
                  {activeSemData.subjects.map((sub, idx) => {
                    const avgMarks = (sub.marks.ci1 + sub.marks.ci2 + sub.marks.ci3) / 3;
                    const score = ((avgMarks / 10) + (GRADE_POINTS[sub.grade] || 0)) / 2;
                    return (
                      <tr key={idx} className="border-b border-slate-700 last:border-0 hover:bg-slate-700/20">
                        <td className="px-6 py-4">
                          <div className="font-semibold text-white">{sub.subjectName}</div>
                          <div className="text-xs text-slate-500">{sub.subjectCode}</div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${sub.grade === 'U' ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                            {sub.grade}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center font-bold text-slate-300">
                          {score.toFixed(2)}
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
    </div>
  );
};

export default StudentView;
