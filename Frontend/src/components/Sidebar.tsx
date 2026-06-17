import {
  Home,
  Users,
  BookOpen,
  Briefcase,
  BarChart,
  FileText,
  UserCircle,
  CalendarCheck,
  BarChart2,
  BriefcaseBusiness,
  ClipboardList,
  PhoneCall,
  ClipboardCheck,
  FileArchive
} from "lucide-react";

import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-slate-900 text-white p-5">
      <h1 className="text-xl font-bold mb-8">
        Placement System
      </h1>

      <nav className="space-y-4">
        <Link to="/dashboard" className="flex gap-3">
          <Home />
          Dashboard
        </Link>

        <Link to="/students" className="flex gap-3">
          <Users />
          Students
        </Link>

        <Link to="/assessments" className="flex gap-3">
          <BookOpen />
          Assessments
        </Link>

        <Link to="/placements" className="flex gap-3">
          <Briefcase />
          Placements
        </Link>

        <Link to="/analytics" className="flex gap-3">
          <BarChart />
          Analytics
        </Link>

        <Link to="/reports" className="flex gap-3">
          <FileText />
          Reports
        </Link>

        {/* Student-specific links */}
        <Link to="/dashboard/profile" className="flex gap-3">
          <UserCircle />
          Profile
        </Link>

        <Link to="/dashboard/attendance" className="flex gap-3">
          <CalendarCheck />
          Attendance
        </Link>

        <Link to="/dashboard/performance" className="flex gap-3">
          <BarChart2 />
          Performance
        </Link>

        <Link to="/dashboard/jobs" className="flex gap-3">
          <BriefcaseBusiness />
          Jobs
        </Link>

        <Link to="/dashboard/applications" className="flex gap-3">
          <ClipboardList />
          Applications
        </Link>

        <Link to="/dashboard/interviews" className="flex gap-3">
          <PhoneCall />
          Interviews
        </Link>

        <Link to="/dashboard/assessments" className="flex gap-3">
          <ClipboardCheck />
          Assessments
        </Link>

        <Link to="/dashboard/results" className="flex gap-3">
          <BarChart2 />
          Results
        </Link>

        <Link to="/dashboard/documents" className="flex gap-3">
          <FileArchive />
          Documents
        </Link>
      </nav>
    </div>
  );
}
