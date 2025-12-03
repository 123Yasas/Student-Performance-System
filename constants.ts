
import { User, UserRole, Student, SubjectPerformance, SemesterPerformance } from './types';

export const USERS: User[] = [
  { id: 'user1', name: 'Yasaswini (Student)', role: UserRole.STUDENT, studentId: 'stu1' },
  { id: 'user2', name: 'Suresh (Admin)', role: UserRole.ADMIN },
  { id: 'user3', name: 'Ramesh (Super Admin)', role: UserRole.SUPER_ADMIN },
  { id: 'user4', name: 'Sujith (Student)', role: UserRole.STUDENT, studentId: 'stu2' },
];

export const DEPARTMENTS = ['CSE', 'ECE', 'MECH', 'CIVIL'];
export const YEARS = [1, 2, 3, 4];
export const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];
export const SECTIONS = ['A', 'B', 'C'];
export const SUBJECTS: { [key: string]: { id: string; name: string; code: string }[] } = {
  CSE: [
    // Sem 1
    { id: 'cse101', name: 'Intro to Programming', code: 'CS101' },
    { id: 'cse102', name: 'Engg. Mathematics I', code: 'MA101' },
    { id: 'cse103', name: 'Engg. Physics', code: 'PH101' },
    // Sem 2
    { id: 'cse201', name: 'Data Structures', code: 'CS201' },
    { id: 'cse202', name: 'Engg. Mathematics II', code: 'MA201' },
    { id: 'cse203', name: 'Digital Principles', code: 'CS203' },
    // Sem 3
    { id: 'cse301', name: 'Algorithms', code: 'CS301' },
    { id: 'cse302', name: 'Operating Systems', code: 'CS302' },
    { id: 'cse303', name: 'Database Management', code: 'CS303' },
     // Sem 4
    { id: 'cse401', name: 'Computer Networks', code: 'CS401' },
    { id: 'cse402', name: 'Software Engineering', code: 'CS402' },
    { id: 'cse403', name: 'Theory of Computation', code: 'CS403' },
  ],
  ECE: [
    // Sem 1
    { id: 'ece101', name: 'Basic Electronics', code: 'EC101' },
    { id: 'ece102', name: 'Engg. Mathematics I', code: 'MA101' },
    { id: 'ece103', name: 'Circuit Theory', code: 'EC103' },
    // Sem 2
    { id: 'ece201', name: 'Digital Circuits', code: 'EC201' },
    { id: 'ece202', name: 'Signals and Systems', code: 'EC202' },
    // Sem 3
    { id: 'ece301', name: 'Analog Electronics', code: 'EC301' },
    { id: 'ece302', name: 'Control Systems', code: 'EC302' },
     // Sem 4
    { id: 'ece401', name: 'Communication Theory', code: 'EC401' },
    { id: 'ece402', name: 'Microprocessors', code: 'EC402' },
  ],
  MECH: [
    { id: 'mech101', name: 'Engg. Mechanics', code: 'ME101' },
    { id: 'mech102', name: 'Thermodynamics', code: 'ME102' },
    { id: 'mech201', name: 'Fluid Mechanics', code: 'ME201' },
    { id: 'mech202', name: 'Strength of Materials', code: 'ME202' },
    { id: 'mech301', name: 'Machine Design', code: 'ME301' },
    { id: 'mech302', name: 'Heat Transfer', code: 'ME302' },
    { id: 'mech401', name: 'Manufacturing Tech', code: 'ME401' },
    { id: 'mech402', name: 'CAD/CAM', code: 'ME402' },
  ],
  CIVIL: [
    { id: 'civil101', name: 'Surveying', code: 'CE101' },
    { id: 'civil102', name: 'Building Materials', code: 'CE102' },
    { id: 'civil201', name: 'Structural Analysis', code: 'CE201' },
    { id: 'civil202', name: 'Geotechnical Engg.', code: 'CE202' },
    { id: 'civil301', name: 'Transportation Engg.', code: 'CE301' },
    { id: 'civil302', name: 'Environmental Engg.', code: 'CE302' },
    { id: 'civil401', name: 'Concrete Structures', code: 'CE401' },
    { id: 'civil402', name: 'Water Resources Engg.', code: 'CE402' },
  ]
};

const generateMarks = () => ({
  ci1: Math.floor(Math.random() * 50) + 50,
  ci2: Math.floor(Math.random() * 50) + 50,
  ci3: Math.floor(Math.random() * 50) + 50,
});

const originalStudents: Student[] = [
  {
    id: 'stu1',
    name: 'Yasaswini',
    registerNumber: 'CSE001',
    department: 'CSE',
    year: 2,
    section: 'A',
    performance: [
      { semester: 1, subjects: [
        { subjectId: 'cse101', subjectName: 'Intro to Programming', subjectCode: 'CS101', marks: generateMarks() },
        { subjectId: 'cse102', subjectName: 'Engg. Mathematics I', subjectCode: 'MA101', marks: generateMarks() },
        { subjectId: 'cse103', subjectName: 'Engg. Physics', subjectCode: 'PH101', marks: generateMarks() },
      ], cgpa: 8.8, arrears: 0 },
      { semester: 2, subjects: [
        { subjectId: 'cse201', subjectName: 'Data Structures', subjectCode: 'CS201', marks: generateMarks() },
        { subjectId: 'cse202', subjectName: 'Engg. Mathematics II', subjectCode: 'MA201', marks: generateMarks() },
        { subjectId: 'cse203', subjectName: 'Digital Principles', subjectCode: 'CS203', marks: generateMarks() },
      ], cgpa: 9.1, arrears: 0 },
      { semester: 3, subjects: [
        { subjectId: 'cse301', subjectName: 'Algorithms', subjectCode: 'CS301', marks: generateMarks() },
        { subjectId: 'cse302', subjectName: 'Operating Systems', subjectCode: 'CS302', marks: generateMarks() },
        { subjectId: 'cse303', subjectName: 'Database Management', subjectCode: 'CS303', marks: generateMarks() },
      ], cgpa: 9.4, arrears: 0 },
    ],
  },
  {
    id: 'stu2',
    name: 'Sujith',
    registerNumber: 'CSE002',
    department: 'CSE',
    year: 2,
    section: 'A',
    performance: [
        { semester: 1, subjects: [
          { subjectId: 'cse101', subjectName: 'Intro to Programming', subjectCode: 'CS101', marks: generateMarks() },
          { subjectId: 'cse102', subjectName: 'Engg. Mathematics I', subjectCode: 'MA101', marks: generateMarks() },
        ], cgpa: 8.5, arrears: 0 },
        { semester: 2, subjects: [
          { subjectId: 'cse201', subjectName: 'Data Structures', subjectCode: 'CS201', marks: generateMarks() },
          { subjectId: 'cse203', subjectName: 'Digital Principles', subjectCode: 'CS203', marks: generateMarks() },
        ], cgpa: 8.9, arrears: 0 },
        { semester: 3, subjects: [
          { subjectId: 'cse301', subjectName: 'Algorithms', subjectCode: 'CS301', marks: generateMarks() },
        ], cgpa: 9.2, arrears: 0 },
    ],
  },
  {
    id: 'stu3',
    name: 'Shalini',
    registerNumber: 'CSE003',
    department: 'CSE',
    year: 2,
    section: 'B',
    performance: [
        { semester: 1, subjects: [
            { subjectId: 'cse101', subjectName: 'Intro to Programming', subjectCode: 'CS101', marks: generateMarks() },
          ], cgpa: 8.2, arrears: 1 },
        { semester: 2, subjects: [
            { subjectId: 'cse201', subjectName: 'Data Structures', subjectCode: 'CS201', marks: generateMarks() },
            { subjectId: 'cse202', subjectName: 'Engg. Mathematics II', subjectCode: 'MA201', marks: generateMarks() },
          ], cgpa: 8.5, arrears: 0 },
        { semester: 3, subjects: [
            { subjectId: 'cse301', subjectName: 'Algorithms', subjectCode: 'CS301', marks: generateMarks() },
            { subjectId: 'cse302', subjectName: 'Operating Systems', subjectCode: 'CS302', marks: generateMarks() },
          ], cgpa: 8.8, arrears: 0 },
    ],
  },
  {
    id: 'stu4',
    name: 'Karthik',
    registerNumber: 'ECE001',
    department: 'ECE',
    year: 1,
    section: 'A',
    performance: [
        { semester: 1, subjects: [
            { subjectId: 'ece101', subjectName: 'Basic Electronics', subjectCode: 'EC101', marks: generateMarks() },
            { subjectId: 'ece102', subjectName: 'Engg. Mathematics I', subjectCode: 'MA101', marks: generateMarks() },
            { subjectId: 'ece103', subjectName: 'Circuit Theory', subjectCode: 'EC103', marks: generateMarks() },
          ], cgpa: 9.0, arrears: 0 },
    ],
  },
    {
    id: 'stu5',
    name: 'Vaishnavi',
    registerNumber: 'ECE002',
    department: 'ECE',
    year: 1,
    section: 'A',
    performance: [
        { semester: 1, subjects: [
            { subjectId: 'ece101', subjectName: 'Basic Electronics', subjectCode: 'EC101', marks: generateMarks() },
            { subjectId: 'ece103', subjectName: 'Circuit Theory', subjectCode: 'EC103', marks: generateMarks() },
          ], cgpa: 9.5, arrears: 0 },
    ],
  },
];


const names = [
  "Shalini", "Yasaswini", "Vaishnavi", "Sujitha", "Nivetha", "Suresh", "Ramesh", "Sujith", "Karthik", "Arun", 
  "Bala", "Deepa", "Divya", "Ganesh", "Harini", "Indhu", "Janani", "Kaviya", "Lakshmi", "Meena", 
  "Nandhini", "Pooja", "Priya", "Rajesh", "Sangeetha", "Saravanan", "Swathi", "Vijay", "Vikram", "Surya", 
  "Anitha", "Geetha", "Mohan", "Kumar", "Santhosh", "Preethi", "Keerthana", "Gayathri", "Dhanush", "Muthu", 
  "Velu", "Murugan", "Senthil", "Selvi", "Revathi", "Malathi", "Chitra", "Uma", "Vani", "Anand",
  "Balaji", "Chandru", "Dinesh", "Elango", "Gokul", "Hari", "Ilaiyaraaja", "Jeeva", "Kamal", "Lokesh",
  "Madhan", "Naveen", "Prabhu", "Raghu", "Sathish", "Thamarai", "Udhay", "Vasanth", "Yuvan", "Aswin"
];

const generatedStudents: Student[] = [];
let studentIdCounter = 6;
const regNumCounters: { [key: string]: number } = { CSE: 4, ECE: 3, MECH: 1, CIVIL: 1 };

const subjectsPerSem = 3; 

for (let i = 0; i < 200; i++) {
    const department = DEPARTMENTS[i % DEPARTMENTS.length];
    const year = YEARS[i % YEARS.length];
    const section = SECTIONS[i % SECTIONS.length];
    const name = names[Math.floor(Math.random() * names.length)];
    
    const performance: SemesterPerformance[] = [];
    let currentCgpa = 6.5 + Math.random() * 2; // Start with a CGPA between 6.5 and 8.5
    const numSemesters = (year - 1) * 2 + (Math.random() > 0.5 ? 2 : 1);

    for (let sem = 1; sem <= numSemesters; sem++) {
        if (sem > 8) break;
        
        currentCgpa += (Math.random() - 0.4) * 0.5; // Fluctuate CGPA
        currentCgpa = Math.max(5, Math.min(10, currentCgpa));

        const deptSubjects = SUBJECTS[department] || [];
        const semSubjects: SubjectPerformance[] = [];
        
        // Take a slice of subjects for the semester to simulate a real curriculum
        const startIndex = ((sem-1) * subjectsPerSem) % deptSubjects.length;
        const availableSemSubjects = [...deptSubjects.slice(startIndex), ...deptSubjects.slice(0, startIndex)].slice(0, subjectsPerSem + Math.floor(Math.random()*2-1));

        for(const sub of availableSemSubjects) {
            semSubjects.push({
                subjectId: sub.id,
                subjectName: sub.name,
                subjectCode: sub.code,
                marks: generateMarks()
            });
        }

        if (semSubjects.length > 0) {
          performance.push({
              semester: sem,
              subjects: semSubjects,
              cgpa: parseFloat(currentCgpa.toFixed(2)),
              arrears: Math.random() < 0.1 ? 1 : 0
          });
        }
    }

    if (performance.length > 0) {
      generatedStudents.push({
          id: `stu${studentIdCounter++}`,
          name: name,
          registerNumber: `${department}${String(regNumCounters[department]++).padStart(3, '0')}`,
          department,
          year,
          section,
          performance,
      });
    }
}

export const STUDENTS: Student[] = [...originalStudents, ...generatedStudents];
