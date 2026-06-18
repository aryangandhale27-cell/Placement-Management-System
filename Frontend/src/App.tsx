import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { Sidebar, Navbar } from './components/dashboard/Navigation';
import { AuthPages } from './pages/auth/AuthPages';
import { useToasts, ToastContainer } from './components/common/UIComponents';
import { mockStorage } from './data/mockData';
import { StudentProfile, User, Role } from './types';
import { notificationService } from './services/api';

// Pages
import { 
  StudentDashboard, StudentProfilePage, StudentJobsPage, 
  StudentApplicationsPage, StudentAssessmentsPage, StudentDocumentsPage 
} from './pages/student/StudentPages';
import { 
  TrainerDashboard, TrainerAttendancePage, TrainerAssessmentsPage, TrainerFeedbackPage 
} from './pages/trainer/TrainerPages';
import { 
  AdminDashboard, AdminDrivesPage, AdminUsersPage, AdminCompaniesPage, AdminReportsPage 
} from './pages/admin/AdminPages';
import { 
  RecruiterDashboard, RecruiterCompanyProfile, RecruiterPostJob, 
  RecruiterApplications, RecruiterSelectedStudents 
} from './pages/recruiter/RecruiterPages';
import { NotificationsPage, SettingsPage } from './pages/NotificationsSettings';

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { toasts, addToast, removeToast } = useToasts();
  const [unreadNotifications, setUnreadNotifications] = useState(0);

  // Sync session and notifications
  useEffect(() => {
    const active = localStorage.getItem('spms_current_user');
    if (active) {
      setCurrentUser(JSON.parse(active));
    } else {
      // Default initial presentation user (Student Aarav Patel)
      const aarav = mockStorage.getUsers()[1];
      setCurrentUser(aarav);
      localStorage.setItem('spms_current_user', JSON.stringify(aarav));
    }

    const checkNotifications = async () => {
      try {
        const notifs = await notificationService.getAll();
        setUnreadNotifications(notifs.filter(n => !n.read).length);
      } catch (e) {
        // Safe fail
      }
    };
    checkNotifications();
    const interval = setInterval(checkNotifications, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('spms_current_user', JSON.stringify(user));
    navigate('/');
  };

  const handleLogout = () => {
    localStorage.removeItem('spms_current_user');
    localStorage.removeItem('spms_auth_token');
    setCurrentUser(null);
    addToast('Goodbye! Signed out successfully.', 'info');
  };

  const handleRoleChange = (newRole: Role) => {
    if (!currentUser) return;
    const users = mockStorage.getUsers();
    const existing = users.find(u => u.role === newRole);
    
    let target = existing;
    if (!target) {
      target = {
        id: `u-${Date.now()}`,
        name: `Temp ${newRole}`,
        email: `${newRole.toLowerCase()}@spms.edu`,
        role: newRole,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'
      };
      mockStorage.addUser(target);
    }

    setCurrentUser(target);
    mockStorage.setCurrentUser(target);
    navigate('/');
    addToast(`Switched workspace theme successfully to : ${newRole}`, 'success');
  };

  if (!currentUser) {
    return (
      <>
        <AuthPages onLoginSuccess={handleLoginSuccess} showToast={addToast} />
        <ToastContainer toasts={toasts} removeToast={removeToast} />
      </>
    );
  }

  const getActiveStudentId = (user: User): string => {
    const students = mockStorage.getStudents();
    const normalizedEmail = user.email.toLowerCase();
    const normalizedName = user.name.trim().toLowerCase();
    const matchedStudent = students.find(student =>
      student.email.toLowerCase() === normalizedEmail ||
      student.name.trim().toLowerCase() === normalizedName
    );

    if (matchedStudent) return matchedStudent.id;

    const newStudent: StudentProfile = {
      id: `s-${Date.now()}`,
      name: user.name,
      email: user.email,
      usn: 'Not set',
      branch: 'Not set',
      cgpa: 0,
      attendancePercent: 0,
      assessmentScore: 0,
      eligibilityStatus: 'Not Eligible',
      skills: [],
      backlogs: 0,
      phone: 'Not set'
    };

    mockStorage.addStudent(newStudent);
    return newStudent.id;
  };

  // Active studentId simulation helper
  const activeStudentId = currentUser.role === 'Student' ? getActiveStudentId(currentUser) : 's-1';
  // Recruiter company identifier
  const activeCompanyId = currentUser.companyId || 'c-1';

  return (
    <div className="flex h-screen overflow-hidden bg-[#071110]">
      {/* Sidebar layouts */}
      <Sidebar 
        user={currentUser} 
        onLogout={handleLogout} 
        isOpen={sidebarOpen} 
        setIsOpen={setSidebarOpen} 
      />

      {/* Primary container */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <Navbar 
          user={currentUser} 
          onLogout={handleLogout} 
          onRoleChange={handleRoleChange} 
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} 
          notificationsCount={unreadNotifications} 
          onNotificationsOpen={() => navigate('/notifications')} 
        />

        {/* Dynamic content stage */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-20 bg-[#091513]/25">
          <Routes>
            {/* === ADMIN PATHS === */}
            {currentUser.role === 'Admin' && (
              <>
                <Route path="/" element={<AdminDashboard showToast={addToast} />} />
                <Route path="/students" element={<AdminUsersPage showToast={addToast} />} />
                <Route path="/trainers" element={<AdminUsersPage showToast={addToast} />} />
                <Route path="/recruiters" element={<AdminUsersPage showToast={addToast} />} />
                <Route path="/companies" element={<AdminCompaniesPage showToast={addToast} />} />
                <Route path="/placement-drives" element={<AdminDrivesPage showToast={addToast} />} />
                <Route path="/reports" element={<AdminReportsPage showToast={addToast} />} />
              </>
            )}

            {/* === STUDENT PATHS === */}
            {currentUser.role === 'Student' && (
              <>
                <Route path="/" element={<StudentDashboard currentStudentId={activeStudentId} showToast={addToast} />} />
                <Route path="/profile" element={<StudentProfilePage currentStudentId={activeStudentId} showToast={addToast} />} />
                <Route path="/jobs" element={<StudentJobsPage currentStudentId={activeStudentId} showToast={addToast} />} />
                <Route path="/applications" element={<StudentApplicationsPage currentStudentId={activeStudentId} showToast={addToast} />} />
                <Route path="/interviews" element={<StudentApplicationsPage currentStudentId={activeStudentId} showToast={addToast} />} />
                <Route path="/assessments" element={<StudentAssessmentsPage currentStudentId={activeStudentId} showToast={addToast} />} />
                <Route path="/documents" element={<StudentDocumentsPage currentStudentId={activeStudentId} showToast={addToast} />} />
              </>
            )}

            {/* === TRAINER PATHS === */}
            {currentUser.role === 'Trainer' && (
              <>
                <Route path="/" element={<TrainerDashboard showToast={addToast} />} />
                <Route path="/students" element={<TrainerAttendancePage showToast={addToast} />} />
                <Route path="/attendance" element={<TrainerAttendancePage showToast={addToast} />} />
                <Route path="/assessments" element={<TrainerAssessmentsPage showToast={addToast} />} />
                <Route path="/questions" element={<TrainerAssessmentsPage showToast={addToast} />} />
                <Route path="/reports" element={<TrainerDashboard showToast={addToast} />} />
                <Route path="/feedback" element={<TrainerFeedbackPage showToast={addToast} />} />
              </>
            )}

            {/* === RECRUITER PATHS === */}
            {currentUser.role === 'Recruiter' && (
              <>
                <Route path="/" element={<RecruiterDashboard currentCompanyId={activeCompanyId} showToast={addToast} />} />
                <Route path="/company-profile" element={<RecruiterCompanyProfile currentCompanyId={activeCompanyId} showToast={addToast} />} />
                <Route path="/post-job" element={<RecruiterPostJob currentCompanyId={activeCompanyId} showToast={addToast} />} />
                <Route path="/applications" element={<RecruiterApplications currentCompanyId={activeCompanyId} showToast={addToast} />} />
                <Route path="/interviews" element={<RecruiterApplications currentCompanyId={activeCompanyId} showToast={addToast} />} />
                <Route path="/selected-students" element={<RecruiterSelectedStudents currentCompanyId={activeCompanyId} showToast={addToast} />} />
                <Route path="/feedback" element={<TrainerFeedbackPage showToast={addToast} />} />
              </>
            )}

            {/* === COM-COMMON PATHS === */}
            <Route path="/notifications" element={<NotificationsPage showToast={addToast} />} />
            <Route path="/settings" element={<SettingsPage user={currentUser} onUserUpdate={setCurrentUser} showToast={addToast} />} />

            {/* Fail-safe Fallback Redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>

      {/* Global overlay toasts alerts */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
