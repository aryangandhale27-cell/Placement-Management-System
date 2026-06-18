import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { 
  LayoutDashboard, Users, User, ShieldAlert, Award, FileText, ClipboardCheck, 
  FolderKanban, ListOrdered, Calendar, NotebookPen, Bell, LogOut, Menu, X, 
  Building2, PlusCircle, BookmarkCheck, FileEdit, Settings, Search, CheckSquare
} from 'lucide-react';
import { User as UserType, Role } from '../../types';
import { Button, SearchBar } from '../common/UIComponents';

interface NavigationProps {
  user: UserType;
  onLogout: () => void;
  onRoleChange?: (role: Role) => void;
}

export const Sidebar: React.FC<NavigationProps & { isOpen: boolean; setIsOpen: (open: boolean) => void }> = ({
  user,
  onLogout,
  isOpen,
  setIsOpen
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Route structures based on Role
  const menuConfig: Record<Role, { label: string; icon: React.ReactNode; path: string }[]> = {
    Admin: [
      { label: 'Dashboard', icon: <LayoutDashboard size={18} />, path: '/' },
      { label: 'Students', icon: <Users size={18} />, path: '/students' },
      { label: 'Trainers', icon: <User size={18} />, path: '/trainers' },
      { label: 'Recruiters', icon: <Building2 size={18} />, path: '/recruiters' },
      { label: 'Companies', icon: <Building2 size={18} />, path: '/companies' },
      { label: 'Placement Drives', icon: <Calendar size={18} />, path: '/placement-drives' },
      { label: 'Reports & Analytics', icon: <Award size={18} />, path: '/reports' },
      { label: 'Notifications', icon: <Bell size={18} />, path: '/notifications' },
      { label: 'Settings', icon: <Settings size={18} />, path: '/settings' },
    ],
    Student: [
      { label: 'Dashboard', icon: <LayoutDashboard size={18} />, path: '/' },
      { label: 'Profile', icon: <User size={18} />, path: '/profile' },
      { label: 'Jobs', icon: <Building2 size={18} />, path: '/jobs' },
      { label: 'Applications', icon: <FolderKanban size={18} />, path: '/applications' },
      { label: 'Interviews', icon: <Calendar size={18} />, path: '/interviews' },
      { label: 'Assessments', icon: <NotebookPen size={18} />, path: '/assessments' },
      { label: 'Documents', icon: <FileText size={18} />, path: '/documents' },
      { label: 'Notifications', icon: <Bell size={18} />, path: '/notifications' },
      { label: 'Settings', icon: <Settings size={18} />, path: '/settings' },
    ],
    Trainer: [
      { label: 'Dashboard', icon: <LayoutDashboard size={18} />, path: '/' },
      { label: 'Students', icon: <Users size={18} />, path: '/students' },
      { label: 'Attendance', icon: <ClipboardCheck size={18} />, path: '/attendance' },
      { label: 'Assessments', icon: <NotebookPen size={18} />, path: '/assessments' },
      { label: 'Questions', icon: <ListOrdered size={18} />, path: '/questions' },
      { label: 'Reports', icon: <Award size={18} />, path: '/reports' },
      { label: 'Feedback', icon: <FileEdit size={18} />, path: '/feedback' },
      { label: 'Settings', icon: <Settings size={18} />, path: '/settings' },
    ],
    Recruiter: [
      { label: 'Dashboard', icon: <LayoutDashboard size={18} />, path: '/' },
      { label: 'Company Profile', icon: <Building2 size={18} />, path: '/company-profile' },
      { label: 'Post Job', icon: <PlusCircle size={18} />, path: '/post-job' },
      { label: 'Applications', icon: <FolderKanban size={18} />, path: '/applications' },
      { label: 'Interviews', icon: <Calendar size={18} />, path: '/interviews' },
      { label: 'Selected Students', icon: <BookmarkCheck size={18} />, path: '/selected-students' },
      { label: 'Feedback', icon: <FileEdit size={18} />, path: '/feedback' },
      { label: 'Settings', icon: <Settings size={18} />, path: '/settings' },
    ]
  };

  const menuItems = menuConfig[user.role] || [];

  return (
    <>
      {/* Background Overlay for mobile drawer */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden backdrop-blur-xs" 
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-45 flex flex-col w-64 bg-[#091413] border-r border-[#285A48]/25 text-slate-200 transition-all duration-300 transform lg:static lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between p-5 border-b border-[#285A48]/15 bg-[#07100f]">
          <div className="flex items-center gap-2.5">
            <span className="text-xl p-1 bg-brand-primary rounded-lg text-brand-accent font-extrabold shadow-sm">🎓</span>
            <div className="flex flex-col">
              <span className="text-sm font-extrabold tracking-widest text-[#B0E4CC] font-display">SPMS</span>
              <span className="text-[10px] text-slate-400 font-medium font-display tracking-wider">Placement Portal</span>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-1 rounded bg-[#0e2a24] lg:hidden text-brand-accent cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Current Active Person Box */}
        <div className="p-4 mx-3 my-4 bg-brand-primary/10 border border-brand-primary/15 rounded-xl flex items-center gap-3">
          <img 
            src={user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'} 
            alt={user.name} 
            className="w-10 h-10 rounded-full border border-brand-primary object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col overflow-hidden">
            <span className="text-xs font-bold font-display tracking-wide truncate text-white">{user.name}</span>
            <span className="text-[10px] text-brand-accent font-semibold flex items-center gap-1 mt-0.5">
              <ShieldAlert size={10} className="text-brand-accent" />
              {user.role}
            </span>
          </div>
        </div>

        {/* Navigation lists */}
        <nav className="flex-1 px-3 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.label}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium tracking-wide justify-start font-display group transition-all duration-200 ${
                  isActive 
                    ? 'bg-brand-primary text-white font-bold shadow-md shadow-[#285a48]/20 border-l-4 border-brand-accent pl-2.5' 
                    : 'text-slate-400 hover:text-white hover:bg-brand-primary/10 hover:pl-4'
                }`}
              >
                <span className={`${isActive ? 'text-brand-accent' : 'text-slate-400 group-hover:text-[#B0E4CC] transition-colors'}`}>
                  {item.icon}
                </span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer Logout */}
        <div className="p-4 border-t border-[#285A48]/15 bg-[#07100f]/50">
          <Button
            variant="danger"
            size="sm"
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2"
          >
            <LogOut size={14} />
            Logout Account
          </Button>
        </div>
      </aside>
    </>
  );
};

export const Navbar: React.FC<NavigationProps & { onToggleSidebar: () => void; notificationsCount: number; onNotificationsOpen: () => void }> = ({
  user,
  onLogout,
  onRoleChange,
  onToggleSidebar,
  notificationsCount,
  onNotificationsOpen
}) => {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState('');

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-5 bg-[#091413] border-b border-[#285A48]/20 text-slate-100 shadow-sm">
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded hover:bg-brand-primary/15 text-brand-accent cursor-pointer"
        >
          <Menu size={18} />
        </button>

        {/* Global Search Bar mockup */}
        <div className="hidden md:block">
          <SearchBar placeholder="Global Portal Search..." value={searchValue} onChange={setSearchValue} />
        </div>
      </div>

      {/* Action Tray */}
      <div className="flex items-center gap-4">
        {/* Role Fast Switcher mock for presentation convenience */}
        {onRoleChange && (
          <div className="flex items-center gap-2 bg-[#091513]/70 border border-[#285A48]/25 py-1 px-2.5 rounded-lg">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-display">Role Switch:</span>
            <select
              value={user.role}
              onChange={(e) => onRoleChange(e.target.value as Role)}
              className="bg-transparent text-xs text-brand-accent font-semibold border-none focus:outline-none cursor-pointer pr-1"
            >
              <option value="Admin" className="bg-[#0b1c19] text-white">Admin</option>
              <option value="Student" className="bg-[#0b1c19] text-white">Student</option>
              <option value="Trainer" className="bg-[#0b1c19] text-white">Trainer</option>
              <option value="Recruiter" className="bg-[#0b1c19] text-white">Recruiter</option>
            </select>
          </div>
        )}

        {/* Notification Bell */}
        <button
          onClick={onNotificationsOpen}
          className="relative p-2 rounded-lg bg-brand-primary/10 border border-brand-primary/15 hover:border-brand-primary/50 text-brand-accent transition-all cursor-pointer"
        >
          <Bell size={16} />
          {notificationsCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white shadow ring-2 ring-[#091413]">
              {notificationsCount}
            </span>
          )}
        </button>

        {/* Profile Details Shortcut */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400 font-medium font-display hidden sm:inline-block">
            {user.email}
          </span>
          <img
            src={user.avatar || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150'}
            alt="Profile avatar"
            className="w-8 h-8 rounded-full border border-brand-primary object-cover cursor-pointer"
            onClick={() => navigate('/settings')}
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </header>
  );
};
