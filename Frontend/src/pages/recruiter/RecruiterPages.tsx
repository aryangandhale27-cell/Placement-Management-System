import React, { useState, useEffect } from 'react';
import { 
  Building, Briefcase, Users, Calendar, CheckSquare, PlusCircle, Save, 
  Trash2, UserCheck, AlertCircle, ExternalLink, Clock, Play, MapPin, CheckCircle
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { 
  Card, StatCard, Button, Badge, Input, Select, Textarea 
} from '../../components/common/UIComponents';
import { 
  Table, EmptyState, Loader 
} from '../../components/dashboard/DashboardComponents';
import { 
  companyService, jobService, applicationService, interviewService, 
  studentService, notificationService 
} from '../../services/api';
import { Company, Job, Application, Interview, StudentProfile } from '../../types';

interface RecruiterProps {
  currentCompanyId: string;
  showToast: (msg: string, type?: 'success' | 'error') => void;
}

// === 1. RECRUITER DASHBOARD ===
export const RecruiterDashboard: React.FC<RecruiterProps> = ({ currentCompanyId, showToast }) => {
  const [company, setCompany] = useState<Company | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [apps, setApps] = useState<Application[]>([]);
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecruiterData = async () => {
      try {
        const comps = await companyService.getAll();
        const myComp = comps.find(c => c.id === currentCompanyId);
        setCompany(myComp || null);

        const allJobs = await jobService.getAll();
        const myJobs = allJobs.filter(j => j.companyId === currentCompanyId);
        setJobs(myJobs);

        const allApps = await applicationService.getAll();
        const myApps = allApps.filter(a => myJobs.some(j => j.id === a.jobId));
        setApps(myApps);

        const allInts = await interviewService.getAll();
        const myInts = allInts.filter(i => myJobs.some(j => j.id === i.jobId));
        setInterviews(myInts);
      } catch (e) {
        showToast('Error syncing recruiter portal', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchRecruiterData();
  }, [currentCompanyId]);

  if (loading || !company) return <Loader />;

  // Pie chart aggregation of applications status
  const statusCounts = {
    Applied: 0,
    Shortlisted: 0,
    Assessment: 0,
    'Technical Round': 0,
    'HR Round': 0,
    Selected: 0,
    Rejected: 0
  };

  apps.forEach(a => {
    const key = a.status as keyof typeof statusCounts;
    if (statusCounts[key] !== undefined) {
      statusCounts[key]++;
    }
  });

  const chartData = Object.entries(statusCounts).map(([name, value]) => ({
    name,
    value
  })).filter(item => item.value > 0);

  const colors = ['#a8a29e', '#38bdf8', '#fbbf24', '#c084fc', '#f472b6', '#34d399', '#f87171'];

  return (
    <div className="space-y-6">
      
      {/* Banner Card */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#091413] to-[#123128] border border-brand-primary/30 flex flex-col sm:flex-row items-center gap-5 justify-between">
        <div className="flex items-center gap-4 text-left">
          <div className="text-3xl p-3 bg-brand-primary/20 rounded-xl">
            {company.logo}
          </div>
          <div>
            <h2 className="text-base font-extrabold tracking-wide text-white">{company.name} Recruiting Room</h2>
            <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
              <Building size={12} className="text-brand-accent/75" />
              {company.industry} • {company.location}
            </p>
          </div>
        </div>
        <Badge variant={company.status === 'Approved' ? 'success' : 'warning'}>
          {company.status} Recruiter License
        </Badge>
      </div>

      {/* Recruiter numeric trackers */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Active Listings" value={jobs.length} icon={<Briefcase size={20} />} change="Positions index" />
        <StatCard title="Total Candidates" value={apps.length} icon={<Users size={20} />} change="Cumulative applied" />
        <StatCard title="Interviews Today" value={interviews.filter(i => i.status === 'Scheduled').length} icon={<Calendar size={20} />} change="In technical pipeline" />
        <StatCard title="Hired Candidates" value={apps.filter(a => a.status === 'Selected').length} icon={<UserCheck size={20} />} change="Recruits locked" variant="accent" />
      </div>

      {/* Double Column interactive dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recruitment progress chart - 2 cols */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <h3 className="text-xs font-bold text-brand-accent uppercase tracking-wider font-display mb-4">Pipeline Distribution</h3>
            {chartData.length === 0 ? (
              <EmptyState title="No Application Context" description="Once candidates apply to your listings, funnel statistics will display here." />
            ) : (
              <div className="flex flex-col md:flex-row items-center justify-around gap-6 h-64">
                <div className="h-full w-full max-w-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#091413', borderColor: '#285A48' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="grid grid-cols-2 gap-3 text-left">
                  {chartData.map((item, idx) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colors[idx % colors.length] }} />
                      <span className="text-xs text-slate-300 font-display">
                        {item.name}: <strong className="text-white">{item.value}</strong>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* Interviews queue - 1 col */}
        <Card className="h-fit">
          <h3 className="text-xs font-bold text-brand-accent uppercase tracking-wider font-display mb-4 border-b border-brand-primary/10 pb-2">
            Interviews Schedule Focus
          </h3>
          {interviews.length === 0 ? (
            <EmptyState title="No Schedules Registered" description="Review student application sheets beneath to schedule technical slots." />
          ) : (
            <div className="space-y-4">
              {interviews.map(i => (
                <div key={i.id} className="p-3 rounded-lg border border-brand-primary/20 bg-black/25 flex flex-col gap-1.5 text-xs text-slate-300">
                  <div className="flex justify-between items-center text-white font-bold">
                    <span>{i.studentName}</span>
                    <Badge variant={i.status === 'Scheduled' ? 'warning' : 'success'}>
                      {i.roundName}
                    </Badge>
                  </div>
                  <span className="text-slate-400 font-medium font-display leading-tight mt-1 truncate">{i.jobTitle}</span>
                  <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-2">
                    <Clock size={12} />
                    <span>{new Date(i.dateTime).toLocaleDateString()} at {new Date(i.dateTime).toLocaleTimeString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

      </div>
    </div>
  );
};


// === 2. CORPORATE COMPANY PROFILE ===
export const RecruiterCompanyProfile: React.FC<RecruiterProps> = ({ currentCompanyId, showToast }) => {
  const [company, setCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompanyData = async () => {
      const list = await companyService.getAll();
      const myComp = list.find(c => c.id === currentCompanyId);
      setCompany(myComp || null);
      setLoading(false);
    };
    fetchCompanyData();
  }, [currentCompanyId]);

  const handleSaveCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!company) return;

    try {
      await companyService.update(company);
      showToast('Corporate credentials updated successfully!', 'success');
    } catch (e) {
      showToast('Error reserving modifications.', 'error');
    }
  };

  if (loading || !company) return <Loader />;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="border-b border-brand-primary/10 pb-4">
        <h2 className="text-lg font-bold font-display text-white">Company Profile Governance</h2>
        <p className="text-xs text-slate-400">Validate the public metadata that students review before interviews</p>
      </div>

      <Card>
        <form onSubmit={handleSaveCompany} className="space-y-4 font-display text-left">
          <div className="flex items-center gap-3 bg-brand-primary/10 p-3 rounded-lg border border-brand-primary/20">
            <span className="text-2xl">{company.logo}</span>
            <div>
              <span className="text-xs font-bold text-slate-200">Interactive Icon logo</span>
              <p className="text-[10px] text-slate-400 mt-0.5">We extract visual themes automatically</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Corporate Branding Designation"
              value={company.name}
              onChange={(e) => setCompany({ ...company, name: e.target.value })}
              required
            />
            <Input
              label="Industry / Technology Vertical"
              value={company.industry}
              onChange={(e) => setCompany({ ...company, industry: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Public Website Link"
              value={company.website}
              onChange={(e) => setCompany({ ...company, website: e.target.value })}
              required
            />
            <Input
              label="HR Support Communications Address"
              value={company.contactEmail}
              onChange={(e) => setCompany({ ...company, contactEmail: e.target.value })}
              required
            />
          </div>

          <Input
            label="Geographical Headquarters"
            value={company.location}
            onChange={(e) => setCompany({ ...company, location: e.target.value })}
            required
          />

          <Textarea
            label="Corporate Mission & Project Pitch"
            value={company.description}
            onChange={(e) => setCompany({ ...company, description: e.target.value })}
            required
          />

          <Button type="submit" variant="accent" className="w-full font-bold">
            Confirm Profile Specifications
          </Button>
        </form>
      </Card>
    </div>
  );
};


// === 3. DISPATCH NEW PLACEMENT JOB ===
export const RecruiterPostJob: React.FC<RecruiterProps> = ({ currentCompanyId, showToast }) => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [reqsStr, setReqsStr] = useState('');
  const [pack, setPack] = useState('12 LPA');
  const [loc, setLoc] = useState('Bangalore, India');
  const [minGPA, setMinGPA] = useState(8.0);
  const [allowedBranches, setAllowedBranches] = useState('Computer Science, Information Science');
  const [loading, setLoading] = useState(true);

  const fetchJobs = async () => {
    const list = await jobService.getAll();
    setJobs(list.filter(j => j.companyId === currentCompanyId));
    setLoading(false);
  };

  useEffect(() => {
    fetchJobs();
  }, [currentCompanyId]);

  const handleSubmitJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !desc || !reqsStr) return;

    try {
      const list = await companyService.getAll();
      const parentCompany = list.find(c => c.id === currentCompanyId);

      const payload: Job = {
        id: `j-${Date.now()}`,
        title,
        companyId: currentCompanyId,
        companyName: parentCompany ? parentCompany.name : 'Registered Recruiter',
        description: desc,
        requirements: reqsStr.split(',').map(r => r.trim()).filter(Boolean),
        salaryPackage: pack,
        location: loc,
        postedDate: new Date().toISOString().split('T')[0],
        status: 'Open',
        eligibilityCriteria: {
          minCGPA: minGPA,
          allowedBranches: allowedBranches.split(',').map(b => b.trim()).filter(Boolean),
          maxBacklogs: 0
        }
      };

      await jobService.add(payload);
      
      // Dispatch alert notifications
      await notificationService.add({
        id: `notif-${Date.now()}`,
        title: `Fresh Job alert: ${payload.title}`,
        content: `${payload.companyName} listed a vacancy paying ${payload.salaryPackage}. Check eligibility and click Apply.`,
        type: 'placement',
        date: new Date().toISOString().split('T')[0],
        read: false
      });

      showToast(`Position successfully registered and publicized on Student boards!`, 'success');
      setTitle('');
      setDesc('');
      setReqsStr('');
      fetchJobs();
    } catch (e) {
      showToast('Error finalizing job listing context.', 'error');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
        
        {/* Poster Form */}
        <div className="space-y-4">
          <Card>
            <h3 className="text-xs font-bold text-[#B0E4CC] uppercase tracking-wide mb-4">Post Dynamic Opportunity</h3>
            <form onSubmit={handleSubmitJob} className="flex flex-col gap-4">
              <Input
                label="Job Designation Title"
                placeholder="e.g. Associate Full Stack Engineer"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              <Input
                label="Salary Package Offering"
                placeholder="e.g. 14 LPA"
                value={pack}
                onChange={(e) => setPack(e.target.value)}
                required
              />
              <Input
                label="Base Location Location"
                placeholder="e.g. Mumbai / Remote options"
                value={loc}
                onChange={(e) => setLoc(e.target.value)}
                required
              />
              <Input
                label="Cut-off Academic CGPA"
                type="number"
                step="0.1"
                value={minGPA}
                onChange={(e) => setMinGPA(parseFloat(e.target.value) || 7.0)}
                required
              />
              <Input
                label="Eligible Branches (Comma Separated)"
                value={allowedBranches}
                onChange={(e) => setAllowedBranches(e.target.value)}
                required
              />
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-brand-accent/80 tracking-wide font-display mt-1">Core Tech stack (Comma Separated)</label>
                <Textarea
                  value={reqsStr}
                  onChange={(e) => setReqsStr(e.target.value)}
                  placeholder="e.g. Python, SQL, REST APIs, Git"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-brand-accent/80 tracking-wide font-display mt-1">Detailed JD Description</label>
                <Textarea
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="Describe day-to-day responsibilities, learning pipeline, and product ownership models..."
                />
              </div>

              <Button type="submit" variant="accent" className="w-full font-bold flex gap-1.5 justify-center items-center mt-2">
                <PlusCircle size={15} /> Publish Live Listing
              </Button>
            </form>
          </Card>
        </div>

        {/* Live List */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <h3 className="text-xs font-bold text-brand-accent uppercase tracking-wide mb-4 border-b border-brand-primary/10 pb-2 flex justify-between items-center">
              <span>My Active Position Index</span>
              <Badge variant="cyan">{jobs.length} Active</Badge>
            </h3>

            <div className="divide-y divide-brand-primary/10">
              {jobs.map(j => (
                <div key={j.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="text-xs font-bold text-white font-display leading-tight">{j.title}</h4>
                    <span className="text-[10px] text-slate-400 font-mono inline-block mt-1">
                      Salaries: {j.salaryPackage} • Cut-off: {j.eligibilityCriteria.minCGPA} GPA • Posted: {j.postedDate}
                    </span>
                  </div>

                  <Badge variant={j.status === 'Open' ? 'success' : 'danger'}>
                    {j.status}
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


// === 4. MANAGE WORKSPACE APPLICATIONS & CANDIDATE INTERVIEWS ===
export const RecruiterApplications: React.FC<RecruiterProps> = ({ currentCompanyId, showToast }) => {
  const [apps, setApps] = useState<Application[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  // Scheduling details
  const [schedTo, setSchedTo] = useState<Application | null>(null);
  const [round, setRound] = useState('Technical Screening DSA');
  const [date, setDate] = useState('2026-06-20T10:00');
  const [mode, setMode] = useState<'Online' | 'Offline'>('Online');
  const [link, setLink] = useState('https://meet.google.com/xyz-abc-tuv');

  const fetchApplications = async () => {
    try {
      const allJobs = await jobService.getAll();
      const myJobs = allJobs.filter(j => j.companyId === currentCompanyId);
      setJobs(myJobs);

      const allApps = await applicationService.getAll();
      setApps(allApps.filter(a => myJobs.some(j => j.id === a.jobId)));
    } catch (e) {
      showToast('Error syncing applications pipeline', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [currentCompanyId]);

  const handleUpdateStatus = async (app: Application, status: Application['status']) => {
    try {
      app.status = status;
      if (status === 'Selected') {
        app.feedback = 'Congratulations! The recruiter has finalized your evaluation and released an offer letter.';
        
        // Notify student about selection
        await notificationService.add({
          id: `notif-${Date.now()}`,
          title: `Offer Released! - ${app.companyName}`,
          content: `Your placement coordinates for job ${app.jobTitle} are officially selected! Offer documents are available.`,
          type: 'application',
          date: new Date().toISOString().split('T')[0],
          read: false
        });
      }
      await applicationService.update(app);
      showToast(`Candidate status updated to : ${status}`, 'success');
      fetchApplications();
    } catch (e) {
      showToast('Error updating status.', 'error');
    }
  };

  const handleCreateInterview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!schedTo) return;

    try {
      const payload: Interview = {
        id: `i-${Date.now()}`,
        applicationId: schedTo.id,
        jobId: schedTo.jobId,
        jobTitle: schedTo.jobTitle,
        companyName: schedTo.companyName,
        studentName: schedTo.studentName,
        studentId: schedTo.studentId,
        roundName: round,
        dateTime: date,
        mode,
        linkOrVenue: link,
        status: 'Scheduled'
      };

      await interviewService.add(payload);
      
      // Update app state to 'Shortlisted'
      schedTo.status = 'Technical Round';
      schedTo.feedback = `Technical interview session scheduled. Round: "${round}" at ${new Date(date).toLocaleString()}.`;
      await applicationService.update(schedTo);

      // Notify Student
      await notificationService.add({
        id: `notif-${Date.now()}`,
        title: `Interview Set - ${schedTo.companyName}`,
        content: `A new interview slot has been scheduled on your board for ${schedTo.jobTitle}. Check your meet schedule.`,
        type: 'interview',
        date: new Date().toISOString().split('T')[0],
        read: false
      });

      setSchedTo(null);
      showToast('Interview successfully dispatched to candidate calendar!', 'success');
      fetchApplications();
    } catch (err) {
      showToast('Error registering interview session.', 'error');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-brand-primary/10 pb-4">
        <div>
          <h2 className="text-lg font-bold font-display text-white">Interactive Candidate Pipeline</h2>
          <p className="text-xs text-slate-400">Shortlist portfolios, organize interview coordinates, and issue selected offer letters</p>
        </div>
      </div>

      <div className="space-y-4">
        {apps.length === 0 ? (
          <EmptyState title="No Applications Yet" description="Candidates matching cut-off matrices will display here once they apply." />
        ) : (
          apps.map(app => (
            <Card key={app.id}>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4 border-b border-brand-primary/10 pb-3">
                <div>
                  <h4 className="text-xs font-bold text-slate-100 font-display uppercase tracking-wide truncate max-w-xs sm:max-w-md">
                    Candidate: {app.studentName}
                  </h4>
                  <span className="text-[10px] text-slate-400 font-mono mt-0.5 inline-block">
                    {app.studentBranch} • GPA: {app.studentCGPA} • Applied: {app.appliedDate}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-500 font-mono">Job App: {app.id}</span>
                  <Badge variant={app.status === 'Selected' ? 'success' : app.status === 'Rejected' ? 'danger' : 'info'}>
                    {app.status}
                  </Badge>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-slate-400 font-sans max-w-lg leading-relaxed">
                  Designation context: <strong className="text-slate-200">{app.jobTitle}</strong>
                  <p className="text-[11px] text-slate-500 mt-1">Feedback Log: "{app.feedback || 'In Review status'}"</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 z-10 self-end">
                  {app.status === 'Applied' && (
                    <Button size="sm" variant="accent" onClick={() => handleUpdateStatus(app, 'Shortlisted')}>
                      Shortlist Portfolio
                    </Button>
                  )}

                  {['Shortlisted', 'Applied'].includes(app.status) && (
                    <Button size="sm" variant="secondary" onClick={() => setSchedTo(app)} className="flex items-center gap-1">
                      <Calendar size={12} /> Schedule Interview
                    </Button>
                  )}

                  {app.status !== 'Selected' && app.status !== 'Rejected' && (
                    <Button size="sm" variant="accent" onClick={() => handleUpdateStatus(app, 'Selected')} className="flex items-center gap-1">
                      <CheckCircle size={12} /> Mark as Selected
                    </Button>
                  )}

                  {app.status !== 'Rejected' && app.status !== 'Selected' && (
                    <Button size="sm" variant="danger" onClick={() => handleUpdateStatus(app, 'Rejected')}>
                      Reject Candidate
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Scheduler Modal */}
      {schedTo && (
        <Card className="max-w-md mx-auto border-brand-accent/40 bg-brand-dark/95">
          <h4 className="text-xs font-bold text-white uppercase tracking-wide mb-4 border-b border-brand-primary/10 pb-2 flex justify-between items-center">
            <span>Schedule Slot: {schedTo.studentName}</span>
            <span className="text-[10px] text-slate-500">CGPA: {schedTo.studentCGPA}</span>
          </h4>

          <form onSubmit={handleCreateInterview} className="space-y-4 text-left font-display">
            <Input
              label="Evaluation Round Name"
              value={round}
              onChange={(e) => setRound(e.target.value)}
              required
            />
            <Input
              label="Calendar Slot (Date and Time)"
              type="datetime-local"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
            <Select
              label="Communication Mode"
              options={[
                { label: 'Online Remote Meeting', value: 'Online' },
                { label: 'In-person / Offline Room Venue', value: 'Offline' }
              ]}
              value={mode}
              onChange={(e) => setMode(e.target.value as any)}
            />
            <Input
              label={mode === 'Online' ? 'Active Virtual Meeting Link' : 'Physical Location Venue'}
              value={link}
              onChange={(e) => setLink(e.target.value)}
              required
            />

            <div className="flex justify-end gap-3.5 pt-4 border-t border-brand-primary/10 mt-2">
              <Button type="button" variant="ghost" onClick={() => setSchedTo(null)}>Cancel</Button>
              <Button type="submit" variant="accent">Confirm Dispatch</Button>
            </div>
          </form>
        </Card>
      )}
    </div>
  );
};


// === 5. SELECTED STUDENTS ===
export const RecruiterSelectedStudents: React.FC<RecruiterProps> = ({ currentCompanyId, showToast }) => {
  const [selectedCandidates, setSelectedCandidates] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHires = async () => {
      try {
        const allJobs = await jobService.getAll();
        const myJobs = allJobs.filter(j => j.companyId === currentCompanyId);

        const allApps = await applicationService.getAll();
        setSelectedCandidates(
          allApps.filter(a => myJobs.some(j => j.id === a.jobId) && a.status === 'Selected')
        );
      } catch (e) {
        showToast('Error fetching hired index.', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchHires();
  }, [currentCompanyId]);

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <div className="border-b border-brand-primary/10 pb-4">
        <h2 className="text-lg font-bold font-display text-white">My Final Corporate Recruitment Hires</h2>
        <p className="text-xs text-slate-400">Validate candidate lists selected to receive technical join dates</p>
      </div>

      {selectedCandidates.length === 0 ? (
        <EmptyState title="No Hires Finalized" description="Once candidates complete HR rounds and you mark them Selected, they will display here." />
      ) : (
        <Table<Application>
          data={selectedCandidates}
          rowKey={(item: Application) => item.id}
          columns={[
            { header: 'Applicant Candidate', accessor: (item: Application) => <strong className="text-white font-medium">{item.studentName}</strong> },
            { header: 'Target Branch', accessor: (item: Application) => <span className="font-mono">{item.studentBranch}</span> },
            { header: 'Grade CGPA', accessor: (item: Application) => <span className="font-mono">{item.studentCGPA}</span> },
            { header: 'Hired Role', accessor: (item: Application) => <span className="text-brand-accent">{item.jobTitle}</span> },
            { header: 'Offer Status', accessor: (item: Application) => <Badge variant="success">Offer Accepted</Badge> }
          ]}
        />
      )}
    </div>
  );
};
