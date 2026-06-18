import React, { useState, useEffect } from 'react';
import { 
  Award, Calendar, FileText, CheckCircle, XCircle, AlertTriangle, 
  TrendingUp, User, Phone, BookOpen, Clock, Play, MapPin, UploadCloud, ChevronRight, AlertCircle
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { 
  Card, StatCard, Button, Badge, ProgressBar, Input, Textarea, Select 
} from '../../components/common/UIComponents';
import { 
  JobCard, InterviewCard, UploadBox, ProfileCard, Timeline, EmptyState, Loader 
} from '../../components/dashboard/DashboardComponents';
import { 
  studentService, jobService, applicationService, interviewService, 
  assessmentService, documentService, driveService 
} from '../../services/api';
import { StudentProfile, Job, Application, Interview, Assessment, DocumentRecord, PlacementDrive } from '../../types';

interface PageProps {
  currentStudentId: string;
  showToast: (msg: string, type?: 'success' | 'error') => void;
}

// === 1. STUDENT DASHBOARD ===
export const StudentDashboard: React.FC<PageProps> = ({ currentStudentId, showToast }) => {
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const student = await studentService.getById(currentStudentId);
        setProfile(student || null);
        const allInterviews = await interviewService.getAll();
        setInterviews(allInterviews.filter(i => i.studentId === currentStudentId && i.status === 'Scheduled'));
        
        const allJobs = await jobService.getAll();
        setJobs(allJobs.slice(0, 2));

        const allApps = await applicationService.getAll();
        setApps(allApps.filter(a => a.studentId === currentStudentId));
      } catch (e) {
        showToast('Error syncing dashboard data', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [currentStudentId]);

  if (loading || !profile) return <Loader />;

  // Mock Assessment performance over time for Recharts
  const performanceData = [
    { name: 'DSA Mock 1', score: 65, average: 70 },
    { name: 'Web Dev 1', score: 85, average: 68 },
    { name: 'App Dev 1', score: 78, average: 72 },
    { name: 'CS Quiz 2', score: 84, average: 76 }
  ];

  // recommended jobs according to skills matched
  const matchedJobs = jobs.filter(j => 
    j.eligibilityCriteria.minCGPA <= profile.cgpa &&
    j.eligibilityCriteria.maxBacklogs >= profile.backlogs
  );

  return (
    <div className="space-y-6">
      {/* Banner Card */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#091413] via-[#102d25] to-[#285A48] border border-[#285A48]/35 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold font-display text-white">Welcome back, {profile.name}!</h2>
          <p className="text-xs text-brand-accent mt-1 tracking-wide">
            You are fully <strong className="underline"> {profile.eligibilityStatus}</strong> for university active placement drives.
          </p>
        </div>
        <div className="flex gap-2">
          <StatCard title="Overall CGPA" value={profile.cgpa} icon={<Award size={16} />} className="p-3 py-1.5 w-32 border-none bg-black/30" />
          <StatCard title="Attendance" value={`${profile.attendancePercent}%`} icon={<Clock size={16} />} className="p-3 py-1.5 w-32 border-none bg-black/30" />
        </div>
      </div>

      {/* Numerical Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Applications Sent" value={apps.length} icon={<FileText size={20} />} change="+1 this week" />
        <StatCard title="Pending Rounds" value={interviews.length} icon={<Calendar size={20} />} change="Active pipeline" variant="accent" />
        <StatCard title="Technical Mock Score" value={`${profile.assessmentScore}%`} icon={<TrendingUp size={20} />} change="Top 15%" />
        <Card className="flex flex-col justify-between">
          <p className="text-[10px] text-brand-secondary font-bold uppercase font-display">Academic Standing</p>
          <div className="flex justify-between items-center mt-3">
            <span className="text-xs font-bold text-white font-mono">{profile.branch}</span>
            <Badge variant={profile.backlogs === 0 ? 'success' : 'warning'}>
              {profile.backlogs === 0 ? 'No Backlogs' : `${profile.backlogs} Backlog`}
            </Badge>
          </div>
        </Card>
      </div>

      {/* Main Double Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Analytics performance Chart - 2 columns */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="flex items-center justify-between mb-4 border-b border-brand-primary/15 pb-3">
              <h3 className="text-xs font-bold text-brand-accent tracking-wider uppercase font-display">Assessment Score Progress</h3>
              <span className="text-[10px] text-slate-400 font-mono">My Marks vs Batch Average</span>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#408A71" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#408A71" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorAvg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#B0E4CC" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#B0E4CC" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#285A48/10" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#091413', borderColor: '#285A48' }} />
                  <Area type="monotone" dataKey="score" stroke="#408A71" fillOpacity={1} fill="url(#colorScore)" name="My Score" strokeWidth={2.5} />
                  <Area type="monotone" dataKey="average" stroke="#B0E4CC" fillOpacity={1} fill="url(#colorAvg)" name="Batch Avg" strokeWidth={1.5} strokeDasharray="4 4" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Skill Gap Analysis Box */}
          <Card>
            <h3 className="text-xs font-bold text-brand-accent uppercase tracking-wider font-display mb-4">Competency Gap Evaluation</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300 font-medium">Full-Stack Architecture (React + FastAPI)</span>
                  <span className="text-brand-accent font-bold">90% Matches</span>
                </div>
                <ProgressBar value={90} />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300 font-medium">Database Systems (PostgreSQL / SQL)</span>
                  <span className="text-brand-accent font-bold">75% Matches</span>
                </div>
                <ProgressBar value={75} />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300 font-medium">System Troubleshooting & Cloud DevOps</span>
                  <span className="text-amber-400 font-bold">50% Scope Identified</span>
                </div>
                <ProgressBar value={50} />
              </div>
            </div>
          </Card>
        </div>

        {/* Sidebar updates - 1 column */}
        <div className="space-y-6">
          <Card>
            <div className="flex items-center justify-between mb-4 border-b border-brand-primary/10 pb-2">
              <h3 className="text-xs font-bold font-display uppercase text-brand-accent">Pending Live Interviews</h3>
              <Badge variant="warning">{interviews.length}</Badge>
            </div>
            {interviews.length === 0 ? (
              <EmptyState title="No Scheduled Rounds" description="You have no interviews today. Keep applying to stay optimized!" />
            ) : (
              <div className="flex flex-col gap-3">
                {interviews.map(i => (
                  <InterviewCard key={i.id} interview={i} />
                ))}
              </div>
            )}
          </Card>

          <Card>
            <div className="flex items-center justify-between mb-3 border-b border-brand-primary/10 pb-2">
              <h3 className="text-xs font-bold font-display uppercase text-brand-accent">Curated Opportunities</h3>
              <ChevronRight size={16} className="text-brand-accent cursor-pointer hover:translate-x-1 transition-all" />
            </div>
            <div className="flex flex-col gap-3">
              {matchedJobs.map(j => (
                <div key={j.id} className="p-3 rounded-lg border border-brand-primary/15 bg-black/20 flex justify-between items-center">
                  <div>
                    <h4 className="text-xs font-bold text-white leading-tight">{j.title}</h4>
                    <span className="text-[10px] text-slate-400 mt-0.5 block">{j.companyName} • {j.salaryPackage}</span>
                  </div>
                  <Badge variant="success">Match</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
};


// === 2. STUDENT PORTAL PROFILE PAGE ===
export const StudentProfilePage: React.FC<PageProps> = ({ currentStudentId, showToast }) => {
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [skillsStr, setSkillsStr] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const student = await studentService.getById(currentStudentId);
      if (student) {
        setProfile(student);
        setSkillsStr(student.skills.join(', '));
      }
      setLoading(false);
    };
    fetchProfile();
  }, [currentStudentId]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    
    const parsedSkills = skillsStr.split(',').map(s => s.trim()).filter(s => s.length > 0);
    const updated = {
      ...profile,
      skills: parsedSkills
    };

    try {
      await studentService.update(updated);
      setProfile(updated);
      showToast('Profile specifications updated successfully!', 'success');
    } catch (err) {
      showToast('Error persisting profile modifications.', 'error');
    }
  };

  if (loading || !profile) return <Loader />;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4 border-b border-brand-primary/15 pb-4">
        <div className="w-12 h-12 bg-brand-primary/20 rounded-xl flex items-center justify-center text-xl">👤</div>
        <div>
          <h2 className="text-lg font-bold font-display text-white">Student Academic Credentials</h2>
          <p className="text-xs text-slate-400">Validate and finalize your details for screening compliance</p>
        </div>
      </div>

      <ProfileCard 
        name={profile.name} 
        sub={profile.usn}
        highlights={[
          { label: 'Branch', value: profile.branch },
          { label: 'GPA', value: profile.cgpa },
          { label: 'Phone', value: profile.phone }
        ]}
        skills={profile.skills}
      />

      <Card>
        <form onSubmit={handleSave} className="flex flex-col gap-4">
          <h3 className="text-xs font-bold font-display uppercase tracking-wide text-brand-accent">Edit Contact & Skills</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Contact Phone"
              value={profile.phone}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              required
            />
            <Input
              label="Cumulative CGPA"
              type="number"
              step="0.01"
              value={profile.cgpa}
              onChange={(e) => setProfile({ ...profile, cgpa: parseFloat(e.target.value) || 0 })}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Branch Major"
              value={profile.branch}
              onChange={(e) => setProfile({ ...profile, branch: e.target.value })}
              required
            />
            <Input
              label="University Roll ID / USN"
              value={profile.usn}
              disabled
              className="opacity-50"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-brand-accent/80 tracking-wide font-display mt-1">Core Skills (Comma Separated)</label>
            <Textarea
              value={skillsStr}
              onChange={(e) => setSkillsStr(e.target.value)}
              placeholder="e.g. React, Python, C++, Docker"
            />
          </div>

          <Button type="submit" variant="accent" className="self-end mt-2">
            Confirm Settings Update
          </Button>
        </form>
      </Card>
    </div>
  );
};


// === 3. STUDENT DIRECTORY JOBS AND APPLICATIONS ===
export const StudentJobsPage: React.FC<PageProps> = ({ currentStudentId, showToast }) => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [appliedIds, setAppliedIds] = useState<string[]>([]);
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobsData = async () => {
      try {
        const list = await jobService.getAll();
        setJobs(list);
        
        const myProfile = await studentService.getById(currentStudentId);
        setProfile(myProfile || null);

        const apps = await applicationService.getAll();
        const matchingIds = apps.filter(a => a.studentId === currentStudentId).map(a => a.jobId);
        setAppliedIds(matchingIds);
      } catch (e) {
        showToast('Error syncing opportunity board', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchJobsData();
  }, [currentStudentId]);

  const handleApply = async (job: Job) => {
    if (!profile) return;
    if (profile.cgpa < job.eligibilityCriteria.minCGPA) {
      showToast(`Eligibility Failed. Minimum CGPA required is ${job.eligibilityCriteria.minCGPA}`, 'error');
      return;
    }

    try {
      const newApp: Application = {
        id: `a-${Date.now()}`,
        jobId: job.id,
        jobTitle: job.title,
        companyName: job.companyName,
        studentId: profile.id,
        studentName: profile.name,
        studentCGPA: profile.cgpa,
        studentBranch: profile.branch,
        appliedDate: new Date().toISOString().split('T')[0],
        status: 'Applied'
      };

      await applicationService.add(newApp);
      setAppliedIds([...appliedIds, job.id]);
      showToast(`Successfully applied to ${job.companyName}!`, 'success');
    } catch (e) {
      showToast('Error committing job applications', 'error');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <div className="border-b border-brand-primary/10 pb-4">
        <h2 className="text-lg font-bold font-display text-white">Available Placement Job Openings</h2>
        <p className="text-xs text-slate-400">Match active invitations against academic requirements and apply</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map(j => {
          const eligible = profile ? profile.cgpa >= j.eligibilityCriteria.minCGPA : true;
          return (
            <div key={j.id} className="relative">
              {!eligible && (
                <div className="absolute top-2 left-2 z-10 flex items-center gap-1 bg-red-950/80 text-red-200 text-[10px] uppercase font-bold py-1 px-2.5 rounded-full border border-red-700/50">
                  <AlertTriangle size={12} />
                  Grade Ineligible
                </div>
              )}
              <JobCard
                job={j}
                hasApplied={appliedIds.includes(j.id)}
                onApply={() => handleApply(j)}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};


// === 4. STUDENT APPLICATIONS LIST ===
export const StudentApplicationsPage: React.FC<PageProps> = ({ currentStudentId, showToast }) => {
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApps = async () => {
      const allApps = await applicationService.getAll();
      setApps(allApps.filter(a => a.studentId === currentStudentId));
      setLoading(false);
    };
    fetchApps();
  }, [currentStudentId]);

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <div className="border-b border-brand-primary/10 pb-4">
        <h2 className="text-lg font-bold font-display text-white">Track Application Progress</h2>
        <p className="text-xs text-slate-400">Review status logs from human resource filters and panel results</p>
      </div>

      {apps.length === 0 ? (
        <EmptyState title="No Applications Initiated" description="You haven't applied to any job listings yet. Head over to Jobs and apply!" />
      ) : (
        <div className="space-y-4">
          {apps.map(app => {
            const rounds: { title: string; description: string; date: string; status: 'completed' | 'current' | 'upcoming' }[] = [
              { title: 'Resume Review', description: 'Initial HR screening against basic skill metrics.', date: app.appliedDate, status: 'completed' },
              { title: 'Technical Assessment', description: 'Programming proficiency testing.', date: 'Pending Action', status: app.status === 'Applied' ? 'current' : 'completed' },
              { title: 'Final Interviews', description: 'Live coding walkthrough and leadership evaluation.', date: 'Yet to schedule', status: ['Applied', 'Shortlisted', 'Assessment'].includes(app.status) ? 'upcoming' : 'current' }
            ];

            return (
              <Card key={app.id}>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4 border-b border-brand-primary/10 pb-3">
                  <div>
                    <h4 className="text-sm font-bold text-white tracking-wide">{app.jobTitle}</h4>
                    <span className="text-xs text-brand-accent">{app.companyName}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-slate-500 font-mono">ID: {app.id}</span>
                    <Badge variant={app.status === 'Selected' ? 'success' : app.status === 'Rejected' ? 'danger' : 'info'}>
                      {app.status}
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
                  <div className="lg:col-span-2">
                    <h5 className="text-[11px] font-bold text-[#B0E4CC] tracking-wide uppercase font-display mb-4">Interviews Stage Progress</h5>
                    <Timeline events={rounds} />
                  </div>
                  <div className="bg-brand-dark/30 p-4 border border-[#285A48]/10 rounded-xl max-h-[140px] flex flex-col justify-center">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider font-display mb-1.5">Feedback Notes</span>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans italic">
                      "{app.feedback || 'Your application profile is under evaluation. Panels will allocate technical slots sequentially.'}"
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};


// === 5. STUDENT ASSESSMENT TAKER ===
export const StudentAssessmentsPage: React.FC<PageProps> = ({ currentStudentId, showToast }) => {
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [takingTest, setTakingTest] = useState<Assessment | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [scores, setScores] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  // Hardcoded mini-quiz logic for evaluation
  const prepQuestions = [
    { id: 'q-1', text: 'Which data structure is best suited to check matching brackets/parentheses in an expression?', options: ['Queue', 'Stack', 'Doubly Linked List', 'Binary Tree'], correct: 'Stack' },
    { id: 'q-2', text: 'What is the average time complexity of searching an element in a Balanced Binary Search Tree?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'], correct: 'O(log n)' },
    { id: 'q-3', text: 'Which HTTP method is considered idempotent and is traditionally used to replace an entire resource payload?', options: ['POST', 'PUT', 'PATCH', 'GET'], correct: 'PUT' }
  ];

  useEffect(() => {
    const fetchAssessments = async () => {
      const list = await assessmentService.getAll();
      setAssessments(list.filter(a => a.status === 'Active'));

      // load scores from localStorage if any
      const savedScores = localStorage.getItem(`spms_score_${currentStudentId}`);
      if (savedScores) {
        setScores(JSON.parse(savedScores));
      }
      setLoading(false);
    };
    fetchAssessments();
  }, [currentStudentId]);

  const handleSubmitQuiz = async () => {
    if (!takingTest) return;
    
    let correctCount = 0;
    prepQuestions.forEach(q => {
      if (selectedAnswers[q.id] === q.correct) {
        correctCount++;
      }
    });

    const finalPercent = Math.round((correctCount / prepQuestions.length) * 100);
    const updatedScores = { ...scores, [takingTest.id]: finalPercent };
    setScores(updatedScores);
    localStorage.setItem(`spms_score_${currentStudentId}`, JSON.stringify(updatedScores));

    // Also update average assessment score in student profile
    const student = await studentService.getById(currentStudentId);
    if (student) {
      student.assessmentScore = finalPercent;
      await studentService.update(student);
    }

    setTakingTest(null);
    setSelectedAnswers({});
    showToast(`Assessment completed! Score: ${finalPercent}% (${correctCount}/${prepQuestions.length})`, 'success');
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <div className="border-b border-brand-primary/10 pb-4">
        <h2 className="text-lg font-bold font-display text-white">Technical Training Assessments</h2>
        <p className="text-xs text-slate-400">Complete assigned assessment modules to optimize recruitment eligibility rating</p>
      </div>

      {takingTest ? (
        <Card className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between border-b border-[#285A48]/15 pb-3.5 mb-5">
            <div>
              <span className="text-[9px] uppercase tracking-wider font-bold text-slate-400">Currently Taking</span>
              <h4 className="text-sm font-bold text-white mt-1">{takingTest.title}</h4>
            </div>
            <span className="text-[11px] font-bold text-[#B0E4CC] font-mono hover:underline">3 Questions Slot</span>
          </div>

          <div className="space-y-5">
            {prepQuestions.map((q, qidx) => (
              <div key={q.id} className="p-4 bg-brand-dark/40 rounded-xl border border-[#285A48]/10 space-y-3">
                <p className="text-xs text-white leading-relaxed font-sans font-semibold">
                  {qidx + 1}. {q.text}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedAnswers({ ...selectedAnswers, [q.id]: opt })}
                      className={`text-left text-xs p-3.5 rounded-lg border flex justify-between items-center transition-all cursor-pointer ${
                        selectedAnswers[q.id] === opt
                          ? 'border-brand-accent bg-[#0e2a24] text-white font-bold'
                          : 'border-brand-primary/20 bg-black/10 text-slate-300 hover:bg-[#071312]'
                      }`}
                    >
                      {opt}
                      {selectedAnswers[q.id] === opt && <CheckCircle size={14} className="text-brand-accent" />}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-3.5 pt-5 border-t border-[#285A48]/15 mt-6">
            <Button variant="ghost" onClick={() => setTakingTest(null)}>Quit Exam</Button>
            <Button variant="accent" onClick={handleSubmitQuiz}>Submit Answers</Button>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {assessments.map(as => {
            const isCompleted = scores[as.id] !== undefined;
            return (
              <Card key={as.id}>
                <div className="flex items-start justify-between gap-3 mb-3.5 border-b border-brand-primary/10 pb-3">
                  <div>
                    <h4 className="text-xs font-bold text-white leading-tight font-display">{as.title}</h4>
                    <span className="text-[10px] text-slate-400 block mt-1">Batch: {as.batch}</span>
                  </div>
                  <Badge variant={isCompleted ? 'success' : 'primary'}>
                    {isCompleted ? 'Completed' : 'Pending'}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs font-mono mb-4">
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block">Duration</span>
                    <span className="text-white font-semibold">{as.durationMinutes} minutes</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block">Questions Count</span>
                    <span className="text-white font-semibold">3 (Demo Module)</span>
                  </div>
                </div>

                {isCompleted ? (
                  <div className="p-3 bg-emerald-950/20 border border-emerald-900/30 rounded-lg flex justify-between items-center">
                    <span className="text-[11px] text-emerald-300">Your Grade:</span>
                    <span className="text-sm font-bold text-emerald-300 font-mono">{scores[as.id]}%</span>
                  </div>
                ) : (
                  <Button
                    variant="accent"
                    className="w-full flex justify-center items-center gap-1 mt-2"
                    onClick={() => setTakingTest(as)}
                  >
                    Start Online Assessment
                  </Button>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};


// === 6. STUDENT DOCUMENT VAULT MODULE ===
export const StudentDocumentsPage: React.FC<PageProps> = ({ currentStudentId, showToast }) => {
  const [docs, setDocs] = useState<DocumentRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchDocs = async () => {
    try {
      const list = await documentService.getAll();
      setDocs(list.filter(d => d.studentId === currentStudentId));
    } catch (e) {
      showToast('Error syncing file systems', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocs();
  }, [currentStudentId]);

  const handleUploadComplete = async (fileName: string, fileSize: string) => {
    try {
      // Mock calling upload api service
      await documentService.upload(currentStudentId, 'resume', fileName, fileSize);
      await fetchDocs();
      showToast('Document uploaded successfully & scheduled for verification!', 'success');
    } catch (e) {
      showToast('Error uploading document file.', 'error');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <div className="border-b border-brand-primary/10 pb-4">
        <h2 className="text-lg font-bold font-display text-white">Student Academic Documents Vault</h2>
        <p className="text-xs text-slate-400">Manage and host credentials needed by visiting technical supervisors</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Document list - 2 columns */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <h3 className="text-xs font-bold text-brand-accent uppercase tracking-wider font-display mb-4 border-b border-brand-primary/10 pb-2 flex items-center justify-between">
              <span>My Hosted Files</span>
              <Badge variant="success">{docs.length} Active</Badge>
            </h3>

            {docs.length === 0 ? (
              <EmptyState title="No Files Hosted" description="Please use the drag box on the right to upload transcripts, certificates, or resumes." />
            ) : (
              <div className="divide-y divide-brand-primary/10">
                {docs.map(doc => (
                  <div key={doc.id} className="py-3.5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-brand-primary/15 rounded-lg text-brand-accent">
                        <FileText size={20} />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-100 leading-tight truncate max-w-xs sm:max-w-md">{doc.name}</h4>
                        <span className="text-[10px] text-slate-400 font-mono inline-block mt-1">
                          {doc.type.toUpperCase()} • Size: {doc.size || '1.2 MB'} • Uploaded: {doc.uploadDate}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Badge variant={doc.status === 'Approved' ? 'success' : doc.status === 'Pending' ? 'warning' : 'danger'}>
                        {doc.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Drag Box upload - 1 column */}
        <div className="space-y-4 font-display">
          <Card>
            <h3 className="text-xs font-bold text-brand-accent mb-4 uppercase">Upload New Credentials</h3>
            <div className="space-y-4">
              <UploadBox label="Upload Official Resume" accept=".pdf" onUpload={handleUploadComplete} />
              <UploadBox label="Active Semester Transcript" accept=".pdf" onUpload={handleUploadComplete} />
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
};
