
import React, { useState, useMemo } from 'react';
import { Student, Topper } from '../types';
import { DEPARTMENTS, SUBJECTS } from '../constants';
import { Award, Book, Building, Star } from './icons/Icons';

interface SuperAdminViewProps {
  students: Student[];
}

type LeaderboardType = 'college' | 'department' | 'subject';

const calculateToppers = (students: Student[], department?: string, subjectId?: string): Topper[] => {
    let filteredStudents = students;

    if (department) {
        filteredStudents = students.filter(s => s.department === department);
    }
    
    return filteredStudents
        .map(student => {
            let score = 0;
            let relevantInfo = '';
            if (subjectId) {
                let totalMarks = 0;
                let count = 0;
                student.performance.forEach(sem => {
                    const subjectPerf = sem.subjects.find(sub => sub.subjectId === subjectId);
                    if (subjectPerf) {
                        totalMarks += (subjectPerf.marks.ci1 + subjectPerf.marks.ci2 + subjectPerf.marks.ci3);
                        count++;
                    }
                });
                score = count > 0 ? (totalMarks / (count*3)) : 0;
                relevantInfo = `Avg: ${score.toFixed(2)}`;
            } else {
                score = student.performance[student.performance.length - 1]?.cgpa || 0;
                relevantInfo = `CGPA: ${score.toFixed(2)}`;
            }
            return { ...student, score, relevantInfo };
        })
        .filter(s => s.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 10)
        .map((s, index) => ({ ...s, rank: index + 1 }));
};

const Leaderboard: React.FC<{ title: string, toppers: Topper[], icon: React.ReactNode }> = ({ title, toppers, icon }) => (
    <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden shadow-lg flex flex-col h-full">
        <h3 className="text-lg font-bold p-4 border-b border-slate-700 flex items-center gap-3 text-white bg-slate-700/30">
          {icon} 
          <span className="truncate">{title}</span>
        </h3>
        <ul className="divide-y divide-slate-700 flex-1 overflow-y-auto max-h-[500px]">
            {toppers.length > 0 ? toppers.map(topper => (
                <li key={topper.id} className="flex items-center justify-between p-4 hover:bg-slate-700/50 transition-colors animate-in slide-in-from-right-2 duration-300">
                    <div className="flex items-center gap-4">
                        <span className={`font-black text-xl w-8 text-center ${topper.rank === 1 ? 'text-yellow-400' : topper.rank === 2 ? 'text-slate-300' : topper.rank === 3 ? 'text-orange-400' : 'text-slate-600'}`}>{topper.rank}</span>
                        <div>
                            <p className="font-semibold text-white truncate max-w-[120px] sm:max-w-none">{topper.name}</p>
                            <p className="text-xs text-slate-500 uppercase tracking-tighter">{topper.department} • {topper.registerNumber}</p>
                        </div>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-green-400 text-sm sm:text-base">{topper.relevantInfo}</span>
                      <p className="text-[10px] text-slate-500 uppercase">Current Top</p>
                    </div>
                </li>
            )) : <li className="p-8 text-center text-slate-500 italic">No academic data available for this category.</li>}
        </ul>
    </div>
);

const SuperAdminView: React.FC<SuperAdminViewProps> = ({ students }) => {
    const [selectedDept, setSelectedDept] = useState(DEPARTMENTS[0]);
    const [selectedSubject, setSelectedSubject] = useState(SUBJECTS['CSE'][0].id);

    const collegeToppers = useMemo(() => calculateToppers(students), [students]);
    const departmentToppers = useMemo(() => calculateToppers(students, selectedDept), [students, selectedDept]);
    const subjectToppers = useMemo(() => calculateToppers(students, undefined, selectedSubject), [students, selectedSubject]);

    const availableSubjects = useMemo(() => Object.values(SUBJECTS).flat(), []);
    
    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="space-y-4">
                    <div className="bg-blue-600/10 border border-blue-500/20 p-4 rounded-xl flex items-center gap-3">
                      <Award className="w-8 h-8 text-blue-400" />
                      <div>
                        <h4 className="font-bold text-white text-sm">Overall Excellence</h4>
                        <p className="text-xs text-slate-400">Tracking top performance across the entire college.</p>
                      </div>
                    </div>
                    <Leaderboard title="College Leaderboard" toppers={collegeToppers} icon={<Star className="w-6 h-6 text-yellow-400" />} />
                </div>

                <div className="space-y-4">
                    <div className="bg-slate-800 rounded-xl border border-slate-700 p-4 shadow-md">
                        <label htmlFor="dept-select" className="text-xs font-bold text-slate-500 uppercase mb-2 block tracking-widest">Select Department</label>
                        <select id="dept-select" value={selectedDept} onChange={e => setSelectedDept(e.target.value)}
                            className="w-full bg-slate-700 border border-slate-600 p-2.5 rounded-lg text-white font-semibold outline-none focus:ring-2 focus:ring-blue-500">
                            {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                    </div>
                    <Leaderboard title={`${selectedDept} Leaders`} toppers={departmentToppers} icon={<Building className="w-6 h-6 text-blue-400" />}/>
                </div>

                <div className="space-y-4">
                    <div className="bg-slate-800 rounded-xl border border-slate-700 p-4 shadow-md">
                        <label htmlFor="subject-select" className="text-xs font-bold text-slate-500 uppercase mb-2 block tracking-widest">Select Subject Performance</label>
                        <select id="subject-select" value={selectedSubject} onChange={e => setSelectedSubject(e.target.value)}
                            className="w-full bg-slate-700 border border-slate-600 p-2.5 rounded-lg text-white font-semibold outline-none focus:ring-2 focus:ring-green-500">
                            {availableSubjects.map(s => <option key={s.id} value={s.id}>{s.name} ({s.code})</option>)}
                        </select>
                    </div>
                    <Leaderboard title="Subject Mastery" toppers={subjectToppers} icon={<Book className="w-6 h-6 text-green-400" />} />
                </div>
            </div>
        </div>
    );
};

export default SuperAdminView;
