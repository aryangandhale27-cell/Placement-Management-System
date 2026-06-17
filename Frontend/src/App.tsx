import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import DashboardLayout from "./layouts/DashboardLayout";
import ProtectedRoute from "./routes/ProtectedRoute";

import AdminDashboard from "./pages/admin/AdminDashboard";
import StudentDashboard from "./pages/student/StudentDashboard";
import StudentProfile from "./pages/student/StudentProfile";
import StudentAttendance from "./pages/student/StudentAttendance";
import StudentPerformance from "./pages/student/StudentPerformance";

import Jobs from "./pages/student/Jobs";
import Applications from "./pages/student/Applications";
import InterviewStatus from "./pages/student/InterviewStatus";

import Assessments from "./pages/student/Assessments";
import AttemptTest from "./pages/student/AttemptTest";
import AssessmentResults from "./pages/student/AssessmentResults";
import Documents from "./pages/student/Documents";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          {/* Admin Dashboard */}
          <Route index element={<AdminDashboard />} />

          {/* Student Dashboard */}
          <Route path="student" element={<StudentDashboard />} />
          <Route path="student/profile" element={<StudentProfile />} />
          <Route path="student/attendance" element={<StudentAttendance />} />
          <Route path="student/performance" element={<StudentPerformance />} />

          {/* Student Placement Features */}
          <Route path="student/jobs" element={<Jobs />} />
          <Route path="student/applications" element={<Applications />} />
          <Route path="student/interviews" element={<InterviewStatus />} />

          {/* Student Assessment Features */}
          <Route path="student/assessments" element={<Assessments />} />
          <Route path="student/attempt-test" element={<AttemptTest />} />
          <Route path="student/results" element={<AssessmentResults />} />
          <Route path="student/documents" element={<Documents />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
