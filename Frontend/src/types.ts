export type Role = 'Admin' | 'Student' | 'Trainer' | 'Recruiter';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  companyId?: string; // for Recruiter
}

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  usn: string;
  branch: string;
  cgpa: number;
  attendancePercent: number;
  assessmentScore: number; // average %
  eligibilityStatus: 'Eligible' | 'Not Eligible';
  resumeUrl?: string;
  resumeName?: string;
  skills: string[];
  backlogs: number;
  phone: string;
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  industry: string;
  status: 'Approved' | 'Pending' | 'Rejected';
  description: string;
  contactEmail: string;
  location: string;
  website: string;
}

export interface Job {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  description: string;
  requirements: string[];
  salaryPackage: string; // e.g. "12 LPA"
  location: string;
  postedDate: string;
  status: 'Open' | 'Closed';
  eligibilityCriteria: {
    minCGPA: number;
    allowedBranches: string[];
    maxBacklogs: number;
  };
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  studentId: string;
  studentName: string;
  studentCGPA: number;
  studentBranch: string;
  appliedDate: string;
  status: 'Applied' | 'Shortlisted' | 'Assessment' | 'Technical Round' | 'HR Round' | 'Selected' | 'Rejected';
  feedback?: string;
}

export interface Interview {
  id: string;
  applicationId: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  studentName: string;
  studentId: string;
  roundName: string; // "Technical Round", "HR Round" etc
  dateTime: string;
  mode: 'Online' | 'Offline';
  linkOrVenue: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  feedback?: string;
}

export interface Assessment {
  id: string;
  title: string;
  totalQuestions: number;
  durationMinutes: number;
  batch: string;
  status: 'Active' | 'Draft';
  createdAt: string;
  averageScore?: number;
}

export interface Question {
  id: string;
  assessmentId: string;
  questionText: string;
  options: string[];
  correctAnswer: string;
}

export interface DocumentRecord {
  id: string;
  studentId: string;
  type: 'resume' | 'certificate' | 'marksheet';
  name: string;
  uploadDate: string;
  status: 'Approved' | 'Pending' | 'Rejected';
  size?: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  usn: string;
  branch: string;
  date: string;
  status: 'Present' | 'Absent';
}

export interface AppNotification {
  id: string;
  title: string;
  content: string;
  type: 'placement' | 'interview' | 'application' | 'assessment' | 'system';
  date: string;
  read: boolean;
}

export interface PlacementDrive {
  id: string;
  title: string;
  companyName: string;
  driveDate: string;
  venue: string;
  status: 'Upcoming' | 'Ongoing' | 'Completed';
  registeredCount: number;
  selectedCount: number;
}
