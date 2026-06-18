import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { mockStorage } from '../data/mockData';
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
  PlacementDrive,
  Role
} from '../types';

// ──────────────────────────────────────────────
// Axios API Base CONFIG
// Backend runs at http://localhost:8000
// All backend routes are prefixed with /api/v1
// ──────────────────────────────────────────────
const API_BASE_URL = (import.meta as any).env.VITE_API_URL || 'http://localhost:8000';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach bearer token if set
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('spms_auth_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ──────────────────────────────────────────────
// JWT helper – decode token payload from backend
// ──────────────────────────────────────────────
interface JwtPayload {
  id: string;
  email: string;
  role: string;
  name?: string;
  exp?: number;
}

function userFromToken(token: string, fallbackRole: Role): User {
  try {
    const decoded = jwtDecode<JwtPayload>(token);
    return {
      id: decoded.id || 'unknown',
      name: decoded.name || (decoded.email ? decoded.email.split('@')[0] : 'User'),
      email: decoded.email || '',
      role: (decoded.role?.charAt(0).toUpperCase() + decoded.role?.slice(1)) as Role || fallbackRole,
    };
  } catch {
    return {
      id: 'unknown',
      name: 'User',
      email: '',
      role: fallbackRole,
    };
  }
}

// ──────────────────────────────────────────────
// AUTH SERVICE
// Backend: POST /api/v1/auth/login  { email, password }
//          POST /api/v1/auth/register { email, password, role }
// ──────────────────────────────────────────────
export const authService = {
  login: async (email: string, role: Role, password?: string): Promise<{ user: User; token: string }> => {
    try {
      const response = await apiClient.post('/api/v1/auth/login', { 
        email, 
        password: password || 'password' // fallback for dev
      });
      const token = response.data.access_token;
      const user = userFromToken(token, role);
      localStorage.setItem('spms_auth_token', token);
      return { user, token };
    } catch (e) {
      console.warn('[authService.login] Backend call failed, falling back to mock:', e);
      // Fallback Mock Logic
      const users = mockStorage.getUsers();
      const userMatched = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.role === role);
      
      if (userMatched) {
        mockStorage.setCurrentUser(userMatched);
        return { user: userMatched, token: 'mock-jwt-token-string' };
      }
      
      const newUser: User = { id: `u-${Date.now()}`, name: email.split('@')[0], email, role };
      mockStorage.addUser(newUser);
      mockStorage.setCurrentUser(newUser);
      return { user: newUser, token: 'mock-jwt-token-string' };
    }
  },

  register: async (name: string, email: string, role: Role, password?: string, profileDetail?: string): Promise<{ user: User }> => {
    try {
      const response = await apiClient.post('/api/v1/auth/register', { 
        email, 
        password: password || 'password',
        role: role.toLowerCase(),
        full_name: name,
        profile_detail: profileDetail || ''
      });
      const user: User = { 
        id: response.data?.data?.[0]?.id || `u-${Date.now()}`, 
        name, 
        email, 
        role 
      };
      return { user };
    } catch (e) {
      console.error('[authService.register] Backend registration failed:', e);
      throw e;
    }
  }
};

// ──────────────────────────────────────────────
// STUDENT SERVICE
// Backend: POST /api/v1/students/profile
//          GET  /api/v1/students/profile
//          PUT  /api/v1/students/profile
// ──────────────────────────────────────────────
export const studentService = {
  getAll: async (): Promise<StudentProfile[]> => {
    // No backend endpoint to list all students — use mock
    return Promise.resolve(mockStorage.getStudents());
  },
  
  getById: async (id: string): Promise<StudentProfile | undefined> => {
    try {
      const response = await apiClient.get('/api/v1/students/profile');
      return response.data?.data;
    } catch (e) {
      console.warn('[studentService.getById] Backend call failed, falling back to mock:', e);
      const students = mockStorage.getStudents();
      return Promise.resolve(students.find(s => s.id === id));
    }
  },

  update: async (profile: StudentProfile): Promise<StudentProfile> => {
    try {
      const response = await apiClient.put('/api/v1/students/profile', profile);
      return response.data?.data || profile;
    } catch (e) {
      console.warn('[studentService.update] Backend call failed, falling back to mock:', e);
      mockStorage.updateStudent(profile);
      return Promise.resolve(profile);
    }
  }
};

// ──────────────────────────────────────────────
// COMPANY SERVICE
// Backend: POST /api/v1/placement/company (create)
// No GET all companies endpoint — mock fallback
// ──────────────────────────────────────────────
export const companyService = {
  getAll: async (): Promise<Company[]> => {
    // No backend list endpoint for companies yet — use mock
    return Promise.resolve(mockStorage.getCompanies());
  },
  
  add: async (company: Company): Promise<Company> => {
    try {
      const response = await apiClient.post('/api/v1/placement/company', company);
      return response.data || company;
    } catch (e) {
      console.warn('[companyService.add] Backend call failed, falling back to mock:', e);
      mockStorage.addCompany(company);
      return Promise.resolve(company);
    }
  },

  update: async (company: Company): Promise<Company> => {
    // No backend update endpoint — use mock
    mockStorage.updateCompany(company);
    return Promise.resolve(company);
  }
};

// ──────────────────────────────────────────────
// JOB SERVICE
// Backend: GET  /api/v1/placement/jobs
//          POST /api/v1/placement/job
// ──────────────────────────────────────────────
export const jobService = {
  getAll: async (): Promise<Job[]> => {
    try {
      const response = await apiClient.get('/api/v1/placement/jobs');
      return response.data || [];
    } catch (e) {
      console.warn('[jobService.getAll] Backend call failed, falling back to mock:', e);
      return Promise.resolve(mockStorage.getJobs());
    }
  },

  add: async (job: Job): Promise<Job> => {
    try {
      const response = await apiClient.post('/api/v1/placement/job', job);
      return response.data || job;
    } catch (e) {
      console.warn('[jobService.add] Backend call failed, falling back to mock:', e);
      mockStorage.addJob(job);
      return Promise.resolve(job);
    }
  }
};

// ──────────────────────────────────────────────
// APPLICATION SERVICE
// Backend: POST /api/v1/placement/apply
//          PUT  /api/v1/placement/application/{id}
//          GET  /api/v1/placement/my-applications
// ──────────────────────────────────────────────
export const applicationService = {
  getAll: async (): Promise<Application[]> => {
    try {
      const response = await apiClient.get('/api/v1/placement/my-applications');
      return response.data || [];
    } catch (e) {
      console.warn('[applicationService.getAll] Backend call failed, falling back to mock:', e);
      return Promise.resolve(mockStorage.getApplications());
    }
  },

  add: async (app: Application): Promise<Application> => {
    try {
      const response = await apiClient.post('/api/v1/placement/apply', {
        job_id: app.jobId,
      });
      return response.data || app;
    } catch (e) {
      console.warn('[applicationService.add] Backend call failed, falling back to mock:', e);
      mockStorage.addApplication(app);
      return Promise.resolve(app);
    }
  },

  update: async (app: Application): Promise<Application> => {
    try {
      const response = await apiClient.put(`/api/v1/placement/application/${app.id}`, {
        status: app.status,
        feedback: app.feedback,
      });
      return response.data || app;
    } catch (e) {
      console.warn('[applicationService.update] Backend call failed, falling back to mock:', e);
      mockStorage.updateApplication(app);
      return Promise.resolve(app);
    }
  }
};

// ──────────────────────────────────────────────
// INTERVIEW SERVICE
// Backend: POST /api/v1/interviews/
//          GET  /api/v1/interviews/student/{student_id}
//          POST /api/v1/interviews/feedback
// ──────────────────────────────────────────────
export const interviewService = {
  getAll: async (): Promise<Interview[]> => {
    // No "get all interviews" endpoint — use mock
    return Promise.resolve(mockStorage.getInterviews());
  },

  add: async (interview: Interview): Promise<Interview> => {
    try {
      const response = await apiClient.post('/api/v1/interviews/', {
        application_id: interview.applicationId,
        round_name: interview.roundName,
        date_time: interview.dateTime,
        mode: interview.mode,
        link_or_venue: interview.linkOrVenue,
      });
      return response.data || interview;
    } catch (e) {
      console.warn('[interviewService.add] Backend call failed, falling back to mock:', e);
      mockStorage.addInterview(interview);
      return Promise.resolve(interview);
    }
  },

  update: async (interview: Interview): Promise<Interview> => {
    // No backend update endpoint — use mock
    mockStorage.updateInterview(interview);
    return Promise.resolve(interview);
  }
};

// ──────────────────────────────────────────────
// ASSESSMENT SERVICE
// Backend: POST /api/v1/assessments/
//          GET  /api/v1/assessments/{id}/questions
//          POST /api/v1/assessments/questions
//          POST /api/v1/assessments/submit
//          GET  /api/v1/assessments/performance/{student_id}
// ──────────────────────────────────────────────
export const assessmentService = {
  getAll: async (): Promise<Assessment[]> => {
    // No "get all assessments" endpoint — use mock
    return Promise.resolve(mockStorage.getAssessments());
  },

  add: async (assessment: Assessment): Promise<Assessment> => {
    try {
      const response = await apiClient.post('/api/v1/assessments/', {
        title: assessment.title,
        total_questions: assessment.totalQuestions,
        duration_minutes: assessment.durationMinutes,
        batch: assessment.batch,
      });
      return response.data || assessment;
    } catch (e) {
      console.warn('[assessmentService.add] Backend call failed, falling back to mock:', e);
      mockStorage.addAssessment(assessment);
      return Promise.resolve(assessment);
    }
  },

  getQuestions: async (assessmentId: string): Promise<Question[]> => {
    try {
      const response = await apiClient.get(`/api/v1/assessments/${assessmentId}/questions`);
      return response.data || [];
    } catch (e) {
      console.warn('[assessmentService.getQuestions] Backend call failed, falling back to mock:', e);
      const questions = mockStorage.getQuestions();
      return Promise.resolve(questions.filter(q => q.assessmentId === assessmentId));
    }
  },

  addQuestion: async (question: Question): Promise<Question> => {
    try {
      const response = await apiClient.post('/api/v1/assessments/questions', {
        assessment_id: question.assessmentId,
        question_text: question.questionText,
        options: question.options,
        correct_answer: question.correctAnswer,
      });
      return response.data || question;
    } catch (e) {
      console.warn('[assessmentService.addQuestion] Backend call failed, falling back to mock:', e);
      mockStorage.addQuestion(question);
      return Promise.resolve(question);
    }
  }
};

// ──────────────────────────────────────────────
// ATTENDANCE SERVICE
// Backend: POST /attendance/            (mark attendance)
//          GET  /attendance/{student_id} (view records)
//          GET  /attendance/{student_id}/percentage
// Note: attendance routes use /attendance prefix (no /api/v1)
// ──────────────────────────────────────────────
export const attendanceService = {
  getLatest: async (): Promise<AttendanceRecord[]> => {
    // No "get all attendance" endpoint — use mock
    return Promise.resolve(mockStorage.getAttendance());
  },

  save: async (records: AttendanceRecord[]): Promise<AttendanceRecord[]> => {
    try {
      // Backend expects individual records — send each one
      for (const record of records) {
        await apiClient.post('/attendance/', {
          student_id: record.studentId,
          date: record.date,
          status: record.status.toLowerCase(),
        });
      }
      return records;
    } catch (e) {
      console.warn('[attendanceService.save] Backend call failed, falling back to mock:', e);
      mockStorage.saveAttendance(records);
      return Promise.resolve(records);
    }
  }
};

// ──────────────────────────────────────────────
// DOCUMENT SERVICE
// Backend: POST /api/v1/documents/upload (multipart form)
// ──────────────────────────────────────────────
export const documentService = {
  getAll: async (): Promise<DocumentRecord[]> => {
    // No "get all documents" endpoint — use mock
    return Promise.resolve(mockStorage.getDocuments());
  },

  upload: async (studentId: string, type: 'resume' | 'certificate' | 'marksheet', name: string, size?: string): Promise<DocumentRecord> => {
    // The backend expects a multipart form upload which requires a File object.
    // Since the current frontend mock doesn't pass the actual File, we keep mock for now.
    const newDoc: DocumentRecord = {
      id: `doc-${Date.now()}`,
      studentId,
      type,
      name,
      uploadDate: new Date().toISOString().split('T')[0],
      status: 'Pending',
      size: size || '1.0 MB'
    };
    mockStorage.addDocument(newDoc);
    return Promise.resolve(newDoc);
  }
};

// ──────────────────────────────────────────────
// NOTIFICATION SERVICE
// Backend: POST /api/v1/notifications/
//          GET  /api/v1/notifications/
//          PUT  /api/v1/notifications/{id}
// ──────────────────────────────────────────────
export const notificationService = {
  getAll: async (): Promise<AppNotification[]> => {
    try {
      const response = await apiClient.get('/api/v1/notifications/');
      return response.data || [];
    } catch (e) {
      console.warn('[notificationService.getAll] Backend call failed, falling back to mock:', e);
      return Promise.resolve(mockStorage.getNotifications());
    }
  },

  add: async (notif: AppNotification): Promise<AppNotification> => {
    try {
      const response = await apiClient.post('/api/v1/notifications/', notif);
      return response.data || notif;
    } catch (e) {
      console.warn('[notificationService.add] Backend call failed, falling back to mock:', e);
      mockStorage.addNotification(notif);
      return Promise.resolve(notif);
    }
  },

  markRead: async (id: string): Promise<void> => {
    try {
      await apiClient.put(`/api/v1/notifications/${id}`);
    } catch (e) {
      console.warn('[notificationService.markRead] Backend call failed, falling back to mock:', e);
      mockStorage.markNotificationRead(id);
    }
  }
};

// ──────────────────────────────────────────────
// DRIVE SERVICE
// Backend: POST /api/v1/placement/drive (create)
// No GET all drives endpoint — mock fallback
// ──────────────────────────────────────────────
export const driveService = {
  getAll: async (): Promise<PlacementDrive[]> => {
    // No backend list endpoint for drives yet — use mock
    return Promise.resolve(mockStorage.getPlacementDrives());
  },

  add: async (drive: PlacementDrive): Promise<PlacementDrive> => {
    try {
      const response = await apiClient.post('/api/v1/placement/drive', drive);
      return response.data || drive;
    } catch (e) {
      console.warn('[driveService.add] Backend call failed, falling back to mock:', e);
      mockStorage.addPlacementDrive(drive);
      return Promise.resolve(drive);
    }
  }
};
