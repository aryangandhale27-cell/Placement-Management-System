import React, { useState, useEffect } from 'react';
import { 
  Users, Building, Calendar, ShieldAlert, Award, PlusCircle, CheckCircle, 
  XSquare, FileSpreadsheet, Send, Settings, UserPlus, Trash2, ArrowUpRight
} from 'lucide-react';
import { 
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  Legend, ResponsiveContainer, Cell, PieChart, Pie
} from 'recharts';
import { 
  Card, StatCard, Button, Badge, Input, Select, Textarea 
} from '../../components/common/UIComponents';
import { 
  Table, EmptyState, Loader 
} from '../../components/dashboard/DashboardComponents';
import { 
  studentService, companyService, driveService, notificationService, authService 
} from '../../services/api';
import { StudentProfile, Company, PlacementDrive, User, Role } from '../../types';
import { mockStorage } from '../../data/mockData';

interface AdminProps {
  showToast: (msg: string, type?: 'success' | 'error') => void;
}

// === 1. ADMIN MAIN ANALYTICS DASHBOARD ===
export const AdminDashboard: React.FC<AdminProps> = ({ showToast }) => {
  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [drives, setDrives] = useState<PlacementDrive[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const sList = await studentService.getAll();
        setStudents(sList);
        const cList = await companyService.getAll();
        setCompanies(cList);
        const dList = await driveService.getAll();
        setDrives(dList);
      } catch (e) {
        showToast('Error syncing administrative telemetry', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchAdminData();
  }, []);

  if (loading) return <Loader />;

  // Chart data 1: Placed vs Unplaced Students
  const placedData = [
    { name: 'Computer Science', Placed: 18, Unplaced: 2 },
    { name: 'Information Science', Placed: 12, Unplaced: 3 },
    { name: 'Electronics', Placed: 10, Unplaced: 12 },
    { name: 'Mechanical', Placed: 4, Unplaced: 14 }
  ];

  // Chart data 2: Monthly Placement Trend
  const trendData = [
    { name: 'Jan', Hires: 8 },
    { name: 'Feb', Hires: 14 },
    { name: 'Mar', Hires: 22 },
    { name: 'Apr', Hires: 18 },
    { name: 'May', Hires: 35 },
    { name: 'Jun', Hires: 41 }
  ];

  return (
    <div className="space-y-6">
      
      {/* University Numerical Telemetry Indexes */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Enrolled Students" value={students.length} icon={<Users size={20} />} change="All departments" />
        <StatCard title="Cooperating Companies" value={companies.length} icon={<Building size={20} />} change="1 Pending approvals" />
        <StatCard title="Active Campaigns" value={drives.length} icon={<Calendar size={20} />} change="Ongoing / upcoming" />
        <StatCard title="University Hires Rate" value="68.4%" icon={<Award size={20} />} change="Target: 80%" variant="accent" />
      </div>

      {/* Analytics Recharts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Placed vs Unplaced - 2 columns */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <h3 className="text-xs font-bold text-brand-accent uppercase tracking-wider font-display mb-4">Department-wise Recruitment Status</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={placedData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#285a48/10" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#091413', borderColor: '#285A48' }} />
                  <Legend wrapperStyle={{ fontSize: 10, fontFamily: 'var(--font-display)' }} />
                  <Bar dataKey="Placed" fill="#408A71" radius={[0, 0, 0, 0]} name="Placed (Students)" />
                  <Bar dataKey="Unplaced" fill="#B0E4CC" radius={[3, 3, 0, 0]} name="Unplaced (Students)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card>
            <h3 className="text-xs font-bold text-brand-accent uppercase tracking-wider font-display mb-4">Monthly Placement Trend (Cumulative Hires)</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <defs>
                    <linearGradient id="lineColor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#408A71" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#408A71" stopOpacity={0.2}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#285a48/10" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#091413', borderColor: '#285A48' }} />
                  <Line type="monotone" dataKey="Hires" stroke="#B0E4CC" strokeWidth={3} dot={{ fill: '#408A71', strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} name="Hires Index" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Drives logs - 1 column */}
        <div className="space-y-6">
          <Card>
            <h3 className="text-xs font-bold text-brand-accent uppercase tracking-wider font-display mb-4 border-b border-brand-primary/10 pb-2">
              Corporate Recruitment Campaign
            </h3>
            <div className="space-y-4">
              {drives.map(d => (
                <div key={d.id} className="p-3.5 rounded-lg border border-brand-primary/15 bg-black/15 flex flex-col gap-1.5 text-xs text-slate-300">
                  <div className="flex justify-between items-center text-white font-bold">
                    <span>{d.companyName}</span>
                    <Badge variant={d.status === 'Upcoming' ? 'primary' : 'success'}>
                      {d.status}
                    </Badge>
                  </div>
                  <span className="text-[11px] text-slate-400 font-display font-medium block truncate mt-1">{d.title}</span>
                  <div className="flex justify-between items-center text-[10px] mt-2 text-slate-500">
                    <span>Venue: {d.venue}</span>
                    <span>Date: {d.driveDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
};


// === 2. CAMPUS PLACEMENT DRIVE SCHEDULER ===
export const AdminDrivesPage: React.FC<AdminProps> = ({ showToast }) => {
  const [drives, setDrives] = useState<PlacementDrive[]>([]);
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('TechCorp Solutions');
  const [date, setDate] = useState('2026-06-25');
  const [venue, setVenue] = useState('Main Auditorium');
  const [loading, setLoading] = useState(true);

  const fetchDrives = async () => {
    const list = await driveService.getAll();
    setDrives(list);
    setLoading(false);
  };

  useEffect(() => {
    fetchDrives();
  }, []);

  const handleCreateDrive = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !date) return;

    try {
      const payload: PlacementDrive = {
        id: `dr-${Date.now()}`,
        title,
        companyName: company,
        driveDate: date,
        venue,
        status: 'Upcoming',
        registeredCount: 0,
        selectedCount: 0
      };

      await driveService.add(payload);
      
      // Dispatch system-wide announce
      await notificationService.add({
        id: `notif-${Date.now()}`,
        title: `Placement Campaign Announced: ${company}`,
        content: `Coordinators verified drive plans. Event date: ${date}. Make sure resumes are approved.`,
        type: 'placement',
        date: new Date().toISOString().split('T')[0],
        read: false
      });

      showToast(`Placement drive initialized and announced successfully!`, 'success');
      setTitle('');
      fetchDrives();
    } catch (e) {
      showToast('Error setting up drive campaign.', 'error');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
        
        {/* Scheduler panel */}
        <div className="space-y-4">
          <Card>
            <h3 className="text-xs font-bold text-[#B0E4CC] uppercase tracking-wide mb-4">Initialize Corporate Drive</h3>
            <form onSubmit={handleCreateDrive} className="flex flex-col gap-4">
              <Input
                label="Drive Campaign Title"
                placeholder="e.g. Virtual Tech Hiring Pool 2026"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              <Select
                label="Visiting Company"
                options={[
                  { label: 'TechCorp Solutions', value: 'TechCorp Solutions' },
                  { label: 'HyperScale Systems', value: 'HyperScale Systems' },
                  { label: 'Apex Finance Systems', value: 'Apex Finance Systems' },
                  { label: 'CyberDefend Labs', value: 'CyberDefend Labs' }
                ]}
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
              <Input
                label="Drive Campaign Calendar Date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
              <Input
                label="Assigned Campus Venue"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                required
              />

              <Button type="submit" variant="accent" className="w-full flex justify-center items-center gap-1 mt-2">
                <PlusCircle size={15} /> Publish Campus Campaign
              </Button>
            </form>
          </Card>
        </div>

        {/* Leads Table */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <h3 className="text-xs font-bold text-brand-accent uppercase tracking-wide mb-4 border-b border-brand-primary/10 pb-2 flex justify-between items-center">
              <span>Drive Records Registry</span>
              <Badge variant="cyan">{drives.length} Campaign</Badge>
            </h3>

            <div className="divide-y divide-brand-primary/10">
              {drives.map(drv => (
                <div key={drv.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="text-xs font-bold text-white font-display leading-tight">{drv.title}</h4>
                    <span className="text-[10px] text-slate-400 font-mono inline-block mt-1">
                      Company: {drv.companyName} • Venue: {drv.venue} • Event Day: {drv.driveDate}
                    </span>
                  </div>

                  <Badge variant={drv.status === 'Upcoming' ? 'primary' : 'success'}>
                    {drv.status}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
};


// === 3. USER MANAGEMENT PANEL ===
export const AdminUsersPage: React.FC<AdminProps> = ({ showToast }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<Role>('Student');
  const [loading, setLoading] = useState(true);

  const fetchUsers = () => {
    setUsers(mockStorage.getUsers());
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    try {
      await authService.register(name, email, role);
      showToast(`User ${name} has been registered successfully!`, 'success');
      setName('');
      setEmail('');
      fetchUsers();
    } catch (err) {
      showToast('Error registering credential profiles.', 'error');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
        
        {/* Create credentials */}
        <div className="space-y-4">
          <Card>
            <h3 className="text-xs font-bold text-[#B0E4CC] uppercase tracking-wide mb-4">Register New Credentials</h3>
            <form onSubmit={handleCreateUser} className="flex flex-col gap-4">
              <Input
                label="Full Name Label"
                placeholder="e.g. Dr. Jane Carter"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <Input
                label="Secured Email Address"
                type="email"
                placeholder="jane@domain.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Select
                label="Assigned System Access Role"
                options={[
                  { label: 'Admin (System Administrator)', value: 'Admin' },
                  { label: 'Student (Normal Enrollment)', value: 'Student' },
                  { label: 'Trainer (Technical Instructor)', value: 'Trainer' },
                  { label: 'Recruiter (Corporate Partner)', value: 'Recruiter' }
                ]}
                value={role}
                onChange={(e) => setRole(e.target.value as any)}
              />

              <Button type="submit" variant="accent" className="w-full flex justify-center items-center gap-1.5 mt-2">
                <UserPlus size={15} /> Create Credentials Entry
              </Button>
            </form>
          </Card>
        </div>

        {/* Users registry */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <h3 className="text-xs font-bold text-brand-accent uppercase tracking-wide mb-4 border-b border-brand-primary/10 pb-2">
              Governance Users Accounts
            </h3>
            
            <Table<User>
              data={users}
              rowKey={(item: User) => item.id}
              columns={[
                { header: 'Account Owner', accessor: (item: User) => <div className="flex items-center gap-2"><strong className="text-white">{item.name}</strong></div> },
                { header: 'Linked Email Address', accessor: (item: User) => <span className="font-mono text-slate-400">{item.email}</span> },
                { header: 'Portal Permission Role', accessor: (item: User) => <Badge variant={item.role === 'Admin' ? 'danger' : item.role === 'Trainer' ? 'warning' : 'primary'}>{item.role}</Badge> }
              ]}
            />
          </Card>
        </div>

      </div>
    </div>
  );
};


// === 4. CORPORATE COMPANY SCREENING ===
export const AdminCompaniesPage: React.FC<AdminProps> = ({ showToast }) => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchComps = async () => {
    const list = await companyService.getAll();
    setCompanies(list);
    setLoading(false);
  };

  useEffect(() => {
    fetchComps();
  }, []);

  const handleUpdateApproved = async (company: Company, status: Company['status']) => {
    try {
      company.status = status;
      await companyService.update(company);
      
      if (status === 'Approved') {
        // Broad announce
        await notificationService.add({
          id: `noti-${Date.now()}`,
          title: `Partner approved: ${company.name}`,
          content: `${company.name} is now certified to run recruitment workshops next month.`,
          type: 'placement',
          date: new Date().toISOString().split('T')[0],
          read: false
        });
      }

      showToast(`Partner status updated to : ${status}`, 'success');
      fetchComps();
    } catch (e) {
      showToast('Error saving partners profile.', 'error');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <div className="border-b border-brand-primary/10 pb-4">
        <h2 className="text-lg font-bold font-display text-white">Partner Organizations Screening Core</h2>
        <p className="text-xs text-slate-400">Review application files of recruitment and business agencies desiring access rights</p>
      </div>

      <div className="space-y-4">
        {companies.map(c => (
          <Card key={c.id}>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-3 border-b border-brand-primary/10 pb-2.5">
              <div className="flex items-center gap-2.5">
                <span className="text-xl p-1 px-2.5 bg-brand-primary/25 rounded-md text-brand-accent">{c.logo}</span>
                <div>
                  <h4 className="text-xs font-bold text-white font-display uppercase tracking-wide">{c.name}</h4>
                  <span className="text-[10px] text-slate-400 mt-1 block">{c.industry} • {c.location}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Badge variant={c.status === 'Approved' ? 'success' : c.status === 'Pending' ? 'warning' : 'danger'}>
                  {c.status}
                </Badge>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-sans mb-4 italic">
              "{c.description}"
            </p>

            <div className="flex justify-between items-center flex-wrap gap-2 pt-2.5 border-t border-brand-primary/5">
              <span className="text-xs font-mono text-slate-500">Contact: {c.contactEmail}</span>
              
              {c.status === 'Pending' && (
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="accent" onClick={() => handleUpdateApproved(c, 'Approved')} className="flex items-center gap-1">
                    <CheckCircle size={12} /> Approve Partner
                  </Button>
                  <Button size="sm" variant="danger" onClick={() => handleUpdateApproved(c, 'Rejected')}>
                    Reject
                  </Button>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};


// === 5. ANALYTICAL REPORT EXPORTER MODULE ===
export const AdminReportsPage: React.FC<AdminProps> = ({ showToast }) => {
  const [downloading, setDownloading] = useState(false);

  const handleTriggerExport = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      showToast('Excel Placement Report spreadsheet downloaded successfully!', 'success');
    }, 1200);
  };

  return (
    <div className="max-w-xl mx-auto space-y-6 font-display text-left">
      <div className="border-b border-brand-primary/10 pb-4">
        <h2 className="text-lg font-bold text-white">Analytical Placement Sheet Exporter</h2>
        <p className="text-xs text-slate-400">Export high dimension audit files indicating success metrics and logs</p>
      </div>

      <Card className="p-6">
        <div className="p-4 bg-brand-primary/10 border border-brand-primary/20 rounded-xl mb-6 text-center">
          <FileSpreadsheet size={40} className="text-brand-accent mx-auto mb-2 animate-bounce" />
          <h4 className="text-xs font-bold text-white tracking-wide">Ready for spreadsheet compiler</h4>
          <p className="text-[10px] text-slate-400 max-w-xs mx-auto mt-1 leading-relaxed">
            Exports metrics detailing student GPA parameters, finalized salary offers, active attendance sheet and evaluation scores
          </p>
        </div>

        <div className="space-y-4 mb-6">
          <Select
            label="Target Session Batch Year"
            options={[{ label: 'Session Batch 2026 CS, IS, EC', value: '25-26' }]}
          />
          <Select
            label="Required Log Format"
            options={[
              { label: 'Microsoft Excel Format (.xlsx)', value: 'excel' },
              { label: 'Tab Separated Values File (.csv)', value: 'csv' },
              { label: 'Fully formatted PDF executive index', value: 'pdf' }
            ]}
          />
        </div>

        <Button
          variant="accent"
          onClick={handleTriggerExport}
          className="w-full font-bold flex gap-2 items-center justify-center py-2.5"
          disabled={downloading}
        >
          {downloading ? 'Compiling Analytical sheets...' : 'Export Excel Analytics Ledger'}
        </Button>
      </Card>
    </div>
  );
};
