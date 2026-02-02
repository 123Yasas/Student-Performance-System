
export enum UserRole {
  STUDENT = 'STUDENT',
  ADMIN = 'ADMIN',
  SUPER_ADMIN = 'SUPER_ADMIN',
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  password?: string;
  studentId?: string;
}

export interface Mark {
  ci1: number;
  ci2: number;
  ci3: number;
}

export interface SubjectPerformance {
  subjectId: string;
  subjectName: string;
  subjectCode: string;
  marks: Mark;
  grade: string;
}

export interface SemesterPerformance {
  semester: number;
  subjects: SubjectPerformance[];
  cgpa: number;
  arrears: number;
}

export interface Student {
  id: string;
  name: string;
  registerNumber: string;
  department: string;
  year: number;
  section: string;
  performance: SemesterPerformance[];
}

export interface RankInfo {
  classRank: number;
  departmentRank: number;
  collegeRank: number;
}

export interface Topper extends Student {
  rank: number;
  score: number;
  relevantInfo: string;
}
