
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
                // FIX: Replaced .at(-1) with bracket notation for compatibility.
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
    <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <h3 className="text-lg font-bold p-4 border-b border-slate-700 flex items-center gap-3 text-white">{icon} {title}</h3>
        <ul className="divide-y divide-slate-700">
            {toppers.length > 0 ? toppers.map(topper => (
                <li key={topper.id} className="flex items-center justify-between p-4 hover:bg-slate-700/50">
                    <div className="flex items-center gap-4">
                        <span className={`font-bold text-lg w-8 text-center ${topper.rank <= 3 ? 'text-yellow-400' : ''}`}>{topper.rank}</span>
                        <div>
                            <p className="font-semibold text-white">{topper.name}</p>
                            <p className="text-sm text-slate-400">{topper.department} - Year {topper.year}</p>
                        </div>
                    </div>
                    <span className="font-bold text-green-400">{topper.relevantInfo}</span>
                </li>
            )) : <p className="p-4 text-slate-400">No data available.</p>}
        </ul>
    </div>
);

const SuperAdminView: React.FC<SuperAdminViewProps> = ({ students }) => {
    const [selectedDept, setSelectedDept] = useState(DEPARTMENTS[0]);
    const [selectedSubject, setSelectedSubject] = useState(SUBJECTS['CSE'][0].id);

    const collegeToppers = useMemo(() => calculateToppers(students), [students]);
    const departmentToppers = useMemo(() => calculateToppers(students, selectedDept), [students, selectedDept]);
    const subjectToppers = useMemo(() => calculateToppers(students, undefined, selectedSubject), [students, selectedSubject]);

    const availableSubjects = Object.values(SUBJECTS).flat();
    
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <div className="lg:col-span-1 xl:col-span-1">
                <Leaderboard title="College Toppers" toppers={collegeToppers} icon={<Star className="w-6 h-6 text-yellow-400" />} />
            </div>

            <div className="lg:col-span-1 xl:col-span-1 space-y-6">
                <div className="bg-slate-800 rounded-xl border border-slate-700 p-4">
                    <label htmlFor="dept-select" className="text-sm font-medium text-slate-300 mb-2 block">Select Department</label>
                    <select id="dept-select" value={selectedDept} onChange={e => setSelectedDept(e.target.value)}
                        className="w-full bg-slate-700 p-2 rounded-md">
                        {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                </div>
                <Leaderboard title={`${selectedDept} Department Toppers`} toppers={departmentToppers} icon={<Building className="w-6 h-6 text-blue-400" />}/>
            </div>

            <div className="lg:col-span-2 xl:col-span-1 space-y-6">
                <div className="bg-slate-800 rounded-xl border border-slate-700 p-4">
                    <label htmlFor="subject-select" className="text-sm font-medium text-slate-300 mb-2 block">Select Subject</label>
                    <select id="subject-select" value={selectedSubject} onChange={e => setSelectedSubject(e.target.value)}
                        className="w-full bg-slate-700 p-2 rounded-md">
                        {availableSubjects.map(s => <option key={s.id} value={s.id}>{s.name} ({s.code})</option>)}
                    </select>
                </div>
                <Leaderboard title={`Subject Toppers (${availableSubjects.find(s=>s.id === selectedSubject)?.name})`} toppers={subjectToppers} icon={<Book className="w-6 h-6 text-green-400" />} />
            </div>
        </div>
    );
};

export default SuperAdminView;
