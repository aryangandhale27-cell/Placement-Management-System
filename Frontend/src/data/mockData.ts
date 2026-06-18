import {
  User,
  StudentProfile,
  Company,
  Job,
  Application,
  Interview,
  Assessment,
  Question,
  DocumentRecord,
  AttendanceRecord,
  AppNotification,
  PlacementDrive
} from '../types';

// Default Mock Data
const defaultUsers: User[] = [
  { id: 'u-1', name: 'Dr. Rajesh Kumar', email: 'admin@spms.edu', role: 'Admin', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150' },
  { id: 'u-2', name: 'Aarav Patel', email: 'aarav@student.edu', role: 'Student', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150' },
  { id: 'u-3', name: 'Neha Sharma', email: 'neha@trainer.edu', role: 'Trainer', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150' },
  { id: 'u-4', name: 'Siddharth Mehra', email: 'sid@techcorp.com', role: 'Recruiter', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150', companyId: 'c-1' }
];

const defaultStudents: StudentProfile[] = [
  {
    id: 's-1',
    name: 'Aarav Patel',
    email: 'aarav@student.edu',
    usn: '1RV22CS001',
    branch: 'Computer Science',
    cgpa: 9.1,
    attendancePercent: 88,
    assessmentScore: 84,
    eligibilityStatus: 'Eligible',
    skills: ['React', 'TypeScript', 'Node.js', 'SQL', 'FastAPI'],
    backlogs: 0,
    phone: '+91 98765 43210',
    resumeName: 'Aarav_Patel_Resume.pdf'
  },
  {
    id: 's-2',
    name: 'Priya Nair',
    email: 'priya@student.edu',
    usn: '1RV22CS042',
    branch: 'Computer Science',
    cgpa: 8.7,
    attendancePercent: 92,
    assessmentScore: 78,
    eligibilityStatus: 'Eligible',
    skills: ['Python', 'SQL', 'Django', 'React'],
    backlogs: 0,
    phone: '+91 98765 43211',
    resumeName: 'Priya_Nair_CV.pdf'
  },
  {
    id: 's-3',
    name: 'Rohan Deshmukh',
    email: 'rohan@student.edu',
    usn: '1RV22EC012',
    branch: 'Electronics',
    cgpa: 7.2,
    attendancePercent: 74,
    assessmentScore: 62,
    eligibilityStatus: 'Eligible',
    skills: ['C++', 'Embedded C', 'MATLAB'],
    backlogs: 0,
    phone: '+91 98765 43212'
  },
  {
    id: 's-4',
    name: 'Anjali Gupta',
    email: 'anjali@student.edu',
    usn: '1RV22IS015',
    branch: 'Information Science',
    cgpa: 9.5,
    attendancePercent: 96,
    assessmentScore: 91,
    eligibilityStatus: 'Eligible',
    skills: ['Java', 'Spring Boot', 'AWS', 'Docker'],
    backlogs: 0,
    phone: '+91 98765 43213',
    resumeName: 'Anjali_Cloud_Eng.pdf'
  },
  {
    id: 's-5',
    name: 'Vikram Singh',
    email: 'vikram@student.edu',
    usn: '1RV22ME004',
    branch: 'Mechanical',
    cgpa: 5.8,
    attendancePercent: 65,
    assessmentScore: 48,
    eligibilityStatus: 'Not Eligible',
    skills: ['CAD', 'Solidworks'],
    backlogs: 2,
    phone: '+91 98765 43214'
  }
];

const defaultCompanies: Company[] = [
  {
    id: 'c-1',
    name: 'TechCorp Solutions',
    logo: '💼',
    industry: 'Software & Technology',
    status: 'Approved',
    description: 'A global company crafting cloud orchestration, AI-driven automation systems, and high performance data analytics products.',
    contactEmail: 'hr@techcorp.com',
    location: 'Bangalore, India',
    website: 'https://techcorp.com'
  },
  {
    id: 'c-2',
    name: 'HyperScale Systems',
    logo: '🚀',
    industry: 'Cloud Architecture & SaaS',
    status: 'Approved',
    description: 'HyperScale designs low-latency communication structures, scalable storage, and high-performance server components.',
    contactEmail: 'careers@hyperscale.io',
    location: 'Hyderabad, India',
    website: 'https://hyperscale.io'
  },
  {
    id: 'c-3',
    name: 'Apex Finance Systems',
    logo: '📈',
    industry: 'FinTech & Analytics',
    status: 'Approved',
    description: 'Leading quantitative investment systems, high-frequency transaction engines, and robust security portfolios.',
    contactEmail: 'recruitment@apexfin.com',
    location: 'Mumbai, India',
    website: 'https://apexfin.com'
  },
  {
    id: 'c-4',
    name: 'CyberDefend Labs',
    logo: '🛡️',
    industry: 'Cybersecurity',
    status: 'Pending',
    description: 'Specialists in server fortification, penetration simulation, automated risk defense systems, and network security routing.',
    contactEmail: 'apply@cyberdefend.net',
    location: 'Pune, India',
    website: 'https://cyberdefend.net'
  }
];

const defaultJobs: Job[] = [
  {
    id: 'j-1',
    title: 'Associate Software Engineer - Cloud Full Stack',
    companyId: 'c-1',
    companyName: 'TechCorp Solutions',
    description: 'We are seeking an software engineer to build server API flows and modern React frontends. You will work on real-world cloud application servers utilizing FastAPI, TypeScript, and Docker orchestrations.',
    requirements: ['React', 'TypeScript', 'Node.js', 'FastAPI or Express', 'SQL basics'],
    salaryPackage: '12 LPA',
    location: 'Bangalore / Remote',
    postedDate: '2026-06-10',
    status: 'Open',
    eligibilityCriteria: {
      minCGPA: 7.5,
      allowedBranches: ['Computer Science', 'Information Science', 'Electronics'],
      maxBacklogs: 0
    }
  },
  {
    id: 'j-2',
    title: 'Cloud Infrastructure & DevOps Engineer Intern',
    companyId: 'c-2',
    companyName: 'HyperScale Systems',
    description: 'Work with the infrastructure engineering team supporting auto-scaling groups, Kubernetes deployments, and automated testing rigs. Great opportunity to learn AWS and Terraform.',
    requirements: ['Linux basics', 'Python or bash scripting', 'Docker', 'Basic Networking concepts'],
    salaryPackage: '8 LPA',
    location: 'Hyderabad, India',
    postedDate: '2026-06-12',
    status: 'Open',
    eligibilityCriteria: {
      minCGPA: 8.0,
      allowedBranches: ['Computer Science', 'Information Science'],
      maxBacklogs: 0
    }
  },
  {
    id: 'j-3',
    title: 'Quantitative Dev & Systems Analyst',
    companyId: 'c-3',
    companyName: 'Apex Finance Systems',
    description: 'Develop and maintain high frequency trading algorithms and core mathematical pipeline tooling under the guidance of our lead analysts.',
    requirements: ['Python', 'C++', 'Data Structures & Algorithms', 'Statistics & probability'],
    salaryPackage: '18 LPA',
    location: 'Mumbai, India',
    postedDate: '2026-06-14',
    status: 'Open',
    eligibilityCriteria: {
      minCGPA: 9.0,
      allowedBranches: ['Computer Science', 'Information Science', 'Electronics'],
      maxBacklogs: 0
    }
  }
];

const defaultApplications: Application[] = [
  {
    id: 'a-1',
    jobId: 'j-1',
    jobTitle: 'Associate Software Engineer - Cloud Full Stack',
    companyName: 'TechCorp Solutions',
    studentId: 's-1',
    studentName: 'Aarav Patel',
    studentCGPA: 9.1,
    studentBranch: 'Computer Science',
    appliedDate: '2026-06-11',
    status: 'Shortlisted',
    feedback: 'Excellent problem solving skills. Shortlisted for Technical Interview'
  },
  {
    id: 'a-2',
    jobId: 'j-2',
    jobTitle: 'Cloud Infrastructure & DevOps Engineer Intern',
    companyName: 'HyperScale Systems',
    studentId: 's-1',
    studentName: 'Aarav Patel',
    studentCGPA: 9.1,
    studentBranch: 'Computer Science',
    appliedDate: '2026-06-13',
    status: 'Applied'
  },
  {
    id: 'a-3',
    jobId: 'j-1',
    jobTitle: 'Associate Software Engineer - Cloud Full Stack',
    companyName: 'TechCorp Solutions',
    studentId: 's-2',
    studentName: 'Priya Nair',
    studentCGPA: 8.7,
    studentBranch: 'Computer Science',
    appliedDate: '2026-06-11',
    status: 'Assessment',
    feedback: 'Assessment scheduled on June 18.'
  },
  {
    id: 'a-4',
    jobId: 'j-3',
    jobTitle: 'Quantitative Dev & Systems Analyst',
    companyName: 'Apex Finance Systems',
    studentId: 's-4',
    studentName: 'Anjali Gupta',
    studentCGPA: 9.5,
    studentBranch: 'Information Science',
    appliedDate: '2026-06-15',
    status: 'Technical Round',
    feedback: 'Scored 95% in coding assessment. Scheduled for Lead Architect round.'
  }
];

const defaultInterviews: Interview[] = [
  {
    id: 'i-1',
    applicationId: 'a-1',
    jobId: 'j-1',
    jobTitle: 'Associate Software Engineer - Cloud Full Stack',
    companyName: 'TechCorp Solutions',
    studentName: 'Aarav Patel',
    studentId: 's-1',
    roundName: 'System Design & React Walkthrough',
    dateTime: '2026-06-19T11:00',
    mode: 'Online',
    linkOrVenue: 'https://meet.google.com/abc-defg-hij',
    status: 'Scheduled'
  },
  {
    id: 'i-2',
    applicationId: 'a-4',
    jobId: 'j-3',
    jobTitle: 'Quantitative Dev & Systems Analyst',
    companyName: 'Apex Finance Systems',
    studentName: 'Anjali Gupta',
    studentId: 's-4',
    roundName: 'Advanced DSA & Operating Systems',
    dateTime: '2026-06-18T14:30',
    mode: 'Online',
    linkOrVenue: 'https://zoom.us/j/9876543210',
    status: 'Scheduled'
  }
];

const defaultAssessments: Assessment[] = [
  {
    id: 'as-1',
    title: 'Data Structures and Algorithms Elite',
    totalQuestions: 15,
    durationMinutes: 45,
    batch: '2026 CS & IS',
    status: 'Active',
    createdAt: '2026-06-05',
    averageScore: 78
  },
  {
    id: 'as-2',
    title: 'Cloud Architectures & Web Basics',
    totalQuestions: 20,
    durationMinutes: 60,
    batch: '2026 All Branches',
    status: 'Active',
    createdAt: '2026-06-10',
    averageScore: 68
  },
  {
    id: 'as-3',
    title: 'Microcontroller Programming & IoT',
    totalQuestions: 15,
    durationMinutes: 30,
    batch: '2026 Electronics',
    status: 'Draft',
    createdAt: '2026-06-14'
  }
];

const defaultQuestions: Question[] = [
  {
    id: 'q-1',
    assessmentId: 'as-1',
    questionText: 'Which data structure is best suited to check matching brackets/parentheses in an expression?',
    options: ['Queue', 'Stack', 'Doubly Linked List', 'Binary Tree'],
    correctAnswer: 'Stack'
  },
  {
    id: 'q-2',
    assessmentId: 'as-1',
    questionText: 'What is the average time complexity of searching an element in a Balanced Binary Search Tree?',
    options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'],
    correctAnswer: 'O(log n)'
  },
  {
    id: 'q-3',
    assessmentId: 'as-2',
    questionText: 'Which HTTP method is considered idempotent and is traditionally used to replace an entire resource payload?',
    options: ['POST', 'PUT', 'PATCH', 'GET'],
    correctAnswer: 'PUT'
  }
];

const defaultDocuments: DocumentRecord[] = [
  {
    id: 'doc-1',
    studentId: 's-1',
    type: 'resume',
    name: 'Aarav_Patel_Resume.pdf',
    uploadDate: '2026-06-08',
    status: 'Approved',
    size: '1.2 MB'
  },
  {
    id: 'doc-2',
    studentId: 's-1',
    type: 'certificate',
    name: 'AWS_Cloud_Practioner_Licence.pdf',
    uploadDate: '2026-06-10',
    status: 'Approved',
    size: '850 KB'
  },
  {
    id: 'doc-3',
    studentId: 's-1',
    type: 'marksheet',
    name: 'Semester_6_Official_Transcript.pdf',
    uploadDate: '2026-06-14',
    status: 'Pending',
    size: '2.4 MB'
  },
  {
    id: 'doc-4',
    studentId: 's-2',
    type: 'resume',
    name: 'Priya_Nair_CV.pdf',
    uploadDate: '2026-06-09',
    status: 'Approved',
    size: '1.1 MB'
  }
];

const defaultAttendance: AttendanceRecord[] = [
  { id: 'att-1', studentId: 's-1', studentName: 'Aarav Patel', usn: '1RV22CS001', branch: 'Computer Science', date: '2026-06-17', status: 'Present' },
  { id: 'att-2', studentId: 's-2', studentName: 'Priya Nair', usn: '1RV22CS042', branch: 'Computer Science', date: '2026-06-17', status: 'Present' },
  { id: 'att-3', studentId: 's-3', studentName: 'Rohan Deshmukh', usn: '1RV22EC012', branch: 'Electronics', date: '2026-06-17', status: 'Absent' },
  { id: 'att-4', studentId: 's-4', studentName: 'Anjali Gupta', usn: '1RV22IS015', branch: 'Information Science', date: '2026-06-17', status: 'Present' },
  { id: 'att-5', studentId: 's-5', studentName: 'Vikram Singh', usn: '1RV22ME004', branch: 'Mechanical', date: '2026-06-17', status: 'Absent' }
];

const defaultNotifications: AppNotification[] = [
  {
    id: 'n-1',
    title: 'New Placement Drive Launched',
    content: 'Apex Finance Systems is visiting next week for a direct recruitment drive. Verify eligibility criteria.',
    type: 'placement',
    date: '2026-06-14',
    read: false
  },
  {
    id: 'n-2',
    title: 'Interview Round Scheduled',
    content: 'Your system design session with TechCorp hr panel is set for June 19, 11:00 AM.',
    type: 'interview',
    date: '2026-06-15',
    read: false
  },
  {
    id: 'n-3',
    title: 'Upcoming Mock Assessment',
    content: 'Cloud Architecture & Web Basics Mock assessment has been scheduled by Trainer Neha Sharma.',
    type: 'assessment',
    date: '2026-06-16',
    read: true
  }
];

const defaultDrives: PlacementDrive[] = [
  { id: 'dr-1', title: 'TechCorp Engineering Pool', companyName: 'TechCorp Solutions', driveDate: '2026-06-21', venue: 'CS Dep Seminar Hall', status: 'Upcoming', registeredCount: 42, selectedCount: 0 },
  { id: 'dr-2', title: 'Apex Fin Quantitative Pool', companyName: 'Apex Finance Systems', driveDate: '2026-06-25', venue: 'Main Auditorium', status: 'Upcoming', registeredCount: 18, selectedCount: 0 },
  { id: 'dr-3', title: 'HyperScale Campus Hire 2026', companyName: 'HyperScale Systems', driveDate: '2026-06-15', venue: 'Virtual', status: 'Ongoing', registeredCount: 85, selectedCount: 0 }
];

// Localstorage state manager helper class
class MockStorage {
  private get<T>(key: string, defaults: T[]): T[] {
    const data = localStorage.getItem(`spms_${key}`);
    return data ? JSON.parse(data) : defaults;
  }

  private set<T>(key: string, data: T[]): void {
    localStorage.setItem(`spms_${key}`, JSON.stringify(data));
  }

  // Active User session simulation
  getCurrentUser(): User {
    const user = localStorage.getItem('spms_current_user');
    if (user) return JSON.parse(user);
    // default to Student if not set
    return defaultUsers[1]; 
  }

  setCurrentUser(user: User): void {
    localStorage.setItem('spms_current_user', JSON.stringify(user));
  }

  // Users
  getUsers(): User[] { return this.get('users', defaultUsers); }
  addUser(user: User): void { this.set('users', [...this.getUsers(), user]); }

  // Students
  getStudents(): StudentProfile[] { return this.get('students', defaultStudents); }
  addStudent(student: StudentProfile): void { this.set('students', [...this.getStudents(), student]); }
  updateStudent(student: StudentProfile): void {
    const list = this.getStudents();
    const idx = list.findIndex(s => s.id === student.id);
    if (idx !== -1) {
      list[idx] = student;
      this.set('students', list);
    }
  }

  // Companies
  getCompanies(): Company[] { return this.get('companies', defaultCompanies); }
  addCompany(company: Company): void { this.set('companies', [...this.getCompanies(), company]); }
  updateCompany(company: Company): void {
    const list = this.getCompanies();
    const idx = list.findIndex(c => c.id === company.id);
    if (idx !== -1) {
      list[idx] = company;
      this.set('companies', list);
    }
  }

  // Jobs
  getJobs(): Job[] { return this.get('jobs', defaultJobs); }
  addJob(job: Job): void { this.set('jobs', [...this.getJobs(), job]); }
  updateJob(job: Job): void {
    const list = this.getJobs();
    const idx = list.findIndex(j => j.id === job.id);
    if (idx !== -1) {
      list[idx] = job;
      this.set('jobs', list);
    }
  }

  // Applications
  getApplications(): Application[] { return this.get('applications', defaultApplications); }
  addApplication(app: Application): void { this.set('applications', [...this.getApplications(), app]); }
  updateApplication(app: Application): void {
    const list = this.getApplications();
    const idx = list.findIndex(a => a.id === app.id);
    if (idx !== -1) {
      list[idx] = app;
      this.set('applications', list);
    }
  }

  // Interviews
  getInterviews(): Interview[] { return this.get('interviews', defaultInterviews); }
  addInterview(interview: Interview): void { this.set('interviews', [...this.getInterviews(), interview]); }
  updateInterview(interview: Interview): void {
    const list = this.getInterviews();
    const idx = list.findIndex(i => i.id === interview.id);
    if (idx !== -1) {
      list[idx] = interview;
      this.set('interviews', list);
    }
  }

  // Assessments
  getAssessments(): Assessment[] { return this.get('assessments', defaultAssessments); }
  addAssessment(assessment: Assessment): void { this.set('assessments', [...this.getAssessments(), assessment]); }

  // Questions
  getQuestions(): Question[] { return this.get('questions', defaultQuestions); }
  addQuestion(question: Question): void { this.set('questions', [...this.getQuestions(), question]); }

  // Documents
  getDocuments(): DocumentRecord[] { return this.get('documents', defaultDocuments); }
  addDocument(doc: DocumentRecord): void { this.set('documents', [...this.getDocuments(), doc]); }
  updateDocument(doc: DocumentRecord): void {
    const list = this.getDocuments();
    const idx = list.findIndex(d => d.id === doc.id);
    if (idx !== -1) {
      list[idx] = doc;
      this.set('documents', list);
    }
  }

  // Attendance
  getAttendance(): AttendanceRecord[] { return this.get('attendance', defaultAttendance); }
  saveAttendance(records: AttendanceRecord[]): void {
    const currentList = this.getAttendance();
    const updated = [...currentList];
    records.forEach(rec => {
      const idx = updated.findIndex(u => u.studentId === rec.studentId && u.date === rec.date);
      if (idx !== -1) {
        updated[idx] = rec;
      } else {
        updated.push(rec);
      }
    });
    this.set('attendance', updated);
  }

  // Notifications
  getNotifications(): AppNotification[] { return this.get('notifications', defaultNotifications); }
  addNotification(notif: AppNotification): void { this.set('notifications', [...this.getNotifications(), notif]); }
  markNotificationRead(id: string): void {
    const list = this.getNotifications();
    const idx = list.findIndex(n => n.id === id);
    if (idx !== -1) {
      list[idx].read = true;
      this.set('notifications', list);
    }
  }

  // Placement Drives
  getPlacementDrives(): PlacementDrive[] { return this.get('placement_drives', defaultDrives); }
  addPlacementDrive(drive: PlacementDrive): void { this.set('placement_drives', [...this.getPlacementDrives(), drive]); }
}

export const mockStorage = new MockStorage();
export { defaultUsers };
