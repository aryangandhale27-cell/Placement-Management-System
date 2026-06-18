import React, { useState, useEffect } from 'react';
import { 
  Users, Calendar, NotebookPen, ListOrdered, Award, FileEdit, CheckCircle2,
  TrendingUp, PlusCircle, Save, Check, ShieldAlert, FileText, AlertCircle, Sparkles
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { 
  Card, StatCard, Button, Badge, Input, Select, Textarea 
} from '../../components/common/UIComponents';
import { 
  Table, EmptyState, Loader 
} from '../../components/dashboard/DashboardComponents';
import { 
  studentService, assessmentService, attendanceService, notificationService 
} from '../../services/api';
import { StudentProfile, Assessment, AttendanceRecord, Question } from '../../types';

interface TrainerProps {
  showToast: (msg: string, type?: 'success' | 'error') => void;
}

// === 1. TRAINER DASHBOARD ===
export const TrainerDashboard: React.FC<TrainerProps> = ({ showToast }) => {
  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrainerData = async () => {
      try {
        const sList = await studentService.getAll();
        setStudents(sList);
        const aList = await assessmentService.getAll();
        setAssessments(aList);
      } catch (e) {
        showToast('Error syncing trainer directory', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchTrainerData();
  }, []);

  if (loading) return <Loader />;

  // Chart data 1: Assessment average scores
  const scoreStats = assessments.map(a => ({
    name: a.title.split(' ').slice(0, 2).join(' '),
    AvgScore: a.averageScore || 70,
    TotalQuestions: a.totalQuestions
  }));

  // Chart data 2: Branch wise counts of placed vs training
  const branchData = [
    { name: 'Computer Science', Placed: 12, Training: 18 },
    { name: 'Information Sci', Placed: 8, Training: 14 },
    { name: 'Electronics Eng', Placed: 4, Training: 22 },
    { name: 'Mechanical Eng', Placed: 2, Training: 16 }
  ];

  return (
    <div className="space-y-6">
      
      {/* Overview stats block */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Assigned Students" value={students.length} icon={<Users size={20} />} change="All departments" />
        <StatCard title="Active Mock Tests" value={assessments.filter(a => a.status === 'Active').length} icon={<NotebookPen size={20} />} change="Active drives training" />
        <StatCard title="Batch Attendance Avg" value="84.2%" icon={<Calendar size={20} />} change="Standard criteria met" />
        <StatCard title="Evaluation Score Avg" value="73.8%" icon={<Award size={20} />} change="University baseline: 70%" />
      </div>

      {/* Main interactive split panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Branch statistics charts - 2 cols */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <h3 className="text-xs font-bold text-brand-accent uppercase tracking-wider font-display mb-4">Batch Performance in Key Modules</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={scoreStats}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#285a48/10" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={10} tickLine={false} label={{ value: 'Average % Score', angle: -90, position: 'insideLeft', style: { fill: '#64748b', fontSize: 10 } }} />
                  <Tooltip contentStyle={{ backgroundColor: '#091413', borderColor: '#285A48' }} />
                  <Bar dataKey="AvgScore" fill="#408A71" radius={[4, 4, 0, 0]}>
                    {scoreStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#408A71' : '#B0E4CC'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card>
            <h3 className="text-xs font-bold text-brand-accent uppercase tracking-wider font-display mb-4">Branch-wise Student Placed Capacity</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={branchData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#285a48/10" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#091413', borderColor: '#285A48' }} />
                  <Bar dataKey="Placed" stroke="#B0E4CC" fill="#B0E4CC" stackId="a" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="Training" stroke="#285A48" fill="#285A48" stackId="a" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Sidebar evaluation list - 1 col */}
        <Card className="h-fit">
          <h3 className="text-xs font-bold text-brand-accent uppercase tracking-wider font-display mb-4 border-b border-brand-primary/10 pb-2 flex items-center justify-between">
            <span>Critical Support Group</span>
            <Badge variant="danger">Low Score</Badge>
          </h3>
          <div className="space-y-4">
            {students.filter(s => s.cgpa < 8.0).map(s => (
              <div key={s.id} className="p-3 rounded-lg border border-red-950/40 bg-red-950/10 flex flex-col gap-1.5">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold text-slate-200">{s.name}</h4>
                  <span className="text-[10px] font-mono font-semibold text-red-400">{s.usn}</span>
                </div>
                <div className="flex justify-between items-center text-[10px] text-slate-400">
                  <span>GPA: {s.cgpa} • Att: {s.attendancePercent}%</span>
                  <Badge variant="warning">Requires Mentoring</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>

      </div>
    </div>
  );
};


// === 2. BATCH ATTENDANCE MARKING PORTAL ===
export const TrainerAttendancePage: React.FC<TrainerProps> = ({ showToast }) => {
  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [attendanceSheet, setAttendanceSheet] = useState<Record<string, 'Present' | 'Absent'>>({});
  const [selectedBranch, setSelectedBranch] = useState('Computer Science');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      const list = await studentService.getAll();
      setStudents(list);
      
      // Initialize attendance sheet
      const init: Record<string, 'Present' | 'Absent'> = {};
      list.forEach(s => {
        init[s.id] = 'Present';
      });
      setAttendanceSheet(init);
      setLoading(false);
    };
    fetchStudents();
  }, []);

  const handleToggle = (studentId: string) => {
    setAttendanceSheet(prev => ({
      ...prev,
      [studentId]: prev[studentId] === 'Present' ? 'Absent' : 'Present'
    }));
  };

  const handleSaveAttendance = async () => {
    const records: AttendanceRecord[] = students
      .filter(s => s.branch === selectedBranch)
      .map(s => ({
        id: `att-${Date.now()}-${s.id}`,
        studentId: s.id,
        studentName: s.name,
        usn: s.usn,
        branch: s.branch,
        date: new Date().toISOString().split('T')[0],
        status: attendanceSheet[s.id] || 'Present'
      }));

    try {
      await attendanceService.save(records);
      
      // Update statistics of active students locally to simulate attendance percent changes
      for (const s of students) {
        if (s.branch === selectedBranch) {
          const status = attendanceSheet[s.id] || 'Present';
          if (status === 'Absent') {
            s.attendancePercent = Math.max(s.attendancePercent - 2, 0);
          } else {
            s.attendancePercent = Math.min(s.attendancePercent + 1, 100);
          }
          await studentService.update(s);
        }
      }

      showToast(`Daily attendance log for ${selectedBranch} saved successfully!`, 'success');
    } catch (e) {
      showToast('Error persisting attendance registers.', 'error');
    }
  };

  if (loading) return <Loader />;

  const filteredStudents = students.filter(s => s.branch === selectedBranch);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-brand-primary/10 pb-4">
        <div>
          <h2 className="text-lg font-bold font-display text-white">Daily Attendance Marking Ledger</h2>
          <p className="text-xs text-slate-400">Mark training attendance of student batches to secure compliance eligibility</p>
        </div>
        <div className="flex items-center gap-3">
          <Select
            options={[
              { label: 'Computer Science', value: 'Computer Science' },
              { label: 'Information Science', value: 'Information Science' },
              { label: 'Electronics', value: 'Electronics' },
              { label: 'Mechanical', value: 'Mechanical' }
            ]}
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
          />
          <Button variant="accent" onClick={handleSaveAttendance} className="flex gap-1.5 items-center">
            <Save size={15} /> Save Log
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStudents.map(s => {
          const isPresent = attendanceSheet[s.id] === 'Present';
          return (
            <Card key={s.id} className={`flex items-center justify-between border-l-4 transition-all ${isPresent ? 'border-brand-primary bg-[#08221b]/40' : 'border-red-950/60 bg-red-950/5'}`}>
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-brand-dark rounded-full text-brand-accent">
                  <Users size={16} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white tracking-wide leading-tight">{s.name}</h4>
                  <span className="text-[10px] text-slate-400 mt-0.5 block">{s.usn} • GP: {s.cgpa}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleToggle(s.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide font-display cursor-pointer transition-all ${
                    isPresent 
                      ? 'bg-brand-primary/20 text-brand-accent border border-brand-primary/40' 
                      : 'bg-red-950/30 text-red-400 border border-red-900/30'
                  }`}
                >
                  {isPresent ? 'Present' : 'Absent'}
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};


// === 3. ASSESSMENT & QUESTION CREATION ===
export const TrainerAssessmentsPage: React.FC<TrainerProps> = ({ showToast }) => {
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [newTitle, setNewTitle] = useState('');
  const [newBatch, setNewBatch] = useState('2026 CS & IS');
  const [newDuration, setNewDuration] = useState(45);
  const [loading, setLoading] = useState(true);

  // Question adding state
  const [addingQTo, setAddingQTo] = useState<Assessment | null>(null);
  const [qText, setQText] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [correct, setCorrect] = useState('');

  const fetchA = async () => {
    const list = await assessmentService.getAll();
    setAssessments(list);
    setLoading(false);
  };

  useEffect(() => {
    fetchA();
  }, []);

  const handleCreateTest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    try {
      const payload: Assessment = {
        id: `as-${Date.now()}`,
        title: newTitle,
        batch: newBatch,
        totalQuestions: 0,
        durationMinutes: newDuration,
        status: 'Draft',
        createdAt: new Date().toISOString().split('T')[0],
        averageScore: 75
      };

      await assessmentService.add(payload);
      await fetchA();
      setNewTitle('');
      showToast('Assessment Draft initialized. Now attach screening questions!', 'success');
    } catch (err) {
      showToast('Error creating assessment.', 'error');
    }
  };

  const handleAttachQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!addingQTo || !qText || !optA || !optB || !correct) return;

    try {
      const payload: Question = {
        id: `q-${Date.now()}`,
        assessmentId: addingQTo.id,
        questionText: qText,
        options: [optA, optB, optC].filter(Boolean),
        correctAnswer: correct
      };

      await assessmentService.addQuestion(payload);
      
      // Update assessment question count locally
      addingQTo.totalQuestions += 1;
      addingQTo.status = 'Active';
      localStorage.setItem(`spms_assessments`, JSON.stringify(assessments));

      // Push dispatch notification
      await notificationService.add({
        id: `notif-${Date.now()}`,
        title: `New Test Dispatched : ${addingQTo.title}`,
        content: `Trainer assigned a fresh MCQ set for batch ${addingQTo.batch}. Validate metrics immediately.`,
        type: 'assessment',
        date: new Date().toISOString().split('T')[0],
        read: false
      });

      setAddingQTo(null);
      setQText('');
      setOptA('');
      setOptB('');
      setOptC('');
      setCorrect('');
      showToast('Question attached successfully and test published!', 'success');
      fetchA();
    } catch (e) {
      showToast('Error saving questions.', 'error');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Creation Form */}
        <div className="space-y-4">
          <Card>
            <h3 className="text-xs font-bold text-[#B0E4CC] uppercase tracking-wide mb-4">Initialize Mock Assessment</h3>
            <form onSubmit={handleCreateTest} className="flex flex-col gap-4">
              <Input
                label="Assessment Subject / Title"
                placeholder="e.g. C++ Advanced STL Concepts"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
              />
              <Input
                label="Target Batch Year"
                placeholder="e.g. 2026 CS & IS Only"
                value={newBatch}
                onChange={(e) => setNewBatch(e.target.value)}
                required
              />
              <Input
                label="Test Duration (Minutes)"
                type="number"
                value={newDuration}
                onChange={(e) => setNewDuration(parseInt(e.target.value) || 30)}
                required
              />
              <Button type="submit" variant="accent" className="w-full flex justify-center items-center gap-1 mt-2">
                <PlusCircle size={15} /> Create Test Draft
              </Button>
            </form>
          </Card>
        </div>

        {/* Existing Draft list */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <h3 className="text-xs font-bold text-brand-accent uppercase tracking-wide mb-4 border-b border-brand-primary/10 pb-2 flex justify-between items-center">
              <span>Training Assessment Records</span>
              <Badge variant="cyan">{assessments.length} Total</Badge>
            </h3>

            <div className="divide-y divide-brand-primary/10">
              {assessments.map(as => (
                <div key={as.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="text-xs font-bold text-white font-display leading-tight">{as.title}</h4>
                    <span className="text-[10px] text-slate-400 font-mono inline-block mt-1">
                      Batch: {as.batch} • Duration: {as.durationMinutes}mins • Decided Marks: {as.totalQuestions} Questions
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Badge variant={as.status === 'Active' ? 'success' : 'warning'}>
                      {as.status}
                    </Badge>
                    <Button size="sm" variant="secondary" onClick={() => setAddingQTo(as)} className="flex items-center gap-1">
                      <PlusCircle size={12} /> Attach Question
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

      </div>

      {/* Adding questions dialog mockup */}
      {addingQTo && (
        <Card className="max-w-xl mx-auto border-brand-accent/40 bg-brand-dark/95">
          <div className="flex justify-between items-center border-b border-[#285A48]/15 pb-2 mb-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wide font-display flex items-center gap-1">
              <Sparkles size={14} className="text-brand-accent animate-pulse" />
              Attach Question to: {addingQTo.title}
            </h4>
            <span className="text-[10px] text-slate-400 font-mono">Questions attached: {addingQTo.totalQuestions}</span>
          </div>

          <form onSubmit={handleAttachQuestion} className="space-y-4">
            <Textarea
              label="Question Statement"
              placeholder="Type the multiple choice screening question statement here..."
              value={qText}
              onChange={(e) => setQText(e.target.value)}
              required
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Option A"
                placeholder="Option Choice A"
                value={optA}
                onChange={(e) => setOptA(e.target.value)}
                required
              />
              <Input
                label="Option B"
                placeholder="Option Choice B"
                value={optB}
                onChange={(e) => setOptB(e.target.value)}
                required
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Option C"
                placeholder="Option Choice C (Optional)"
                value={optC}
                onChange={(e) => setOptC(e.target.value)}
              />
              <Input
                label="Correct Option Answer (Exact match)"
                placeholder="Must exact match one of the choices"
                value={correct}
                onChange={(e) => setCorrect(e.target.value)}
                required
              />
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-[#285A48]/15 mt-2">
              <Button type="button" variant="ghost" onClick={() => setAddingQTo(null)}>Cancel</Button>
              <Button type="submit" variant="accent">Save and Publish Test</Button>
            </div>
          </form>
        </Card>
      )}
    </div>
  );
};


// === 4. FEEDBACK SUBMISSION ===
export const TrainerFeedbackPage: React.FC<TrainerProps> = ({ showToast }) => {
  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [notes, setNotes] = useState('');
  const [rating, setRating] = useState('Excellent');

  useEffect(() => {
    const fetchStudents = async () => {
      const list = await studentService.getAll();
      setStudents(list);
      if (list.length > 0) setSelectedStudent(list[0].id);
    };
    fetchStudents();
  }, []);

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notes) return;
    
    showToast(`Feedback report for candidate successfully recorded!`, 'success');
    setNotes('');
  };

  return (
    <div className="max-w-xl mx-auto space-y-6 font-display">
      <div className="border-b border-brand-primary/10 pb-4">
        <h2 className="text-lg font-bold text-white">Academic candidate review form</h2>
        <p className="text-xs text-slate-400">Post comprehensive reviews regarding preparation and coding competencies</p>
      </div>

      <Card>
        <form onSubmit={handleFeedbackSubmit} className="space-y-4">
          <Select
            label="Associate Student"
            options={students.map(s => ({ label: `${s.name} (${s.usn})`, value: s.id }))}
            value={selectedStudent}
            onChange={(e) => setSelectedStudent(e.target.value)}
          />

          <Select
            label="Technical Rating Level"
            options={[
              { label: 'Excellent - Ideal Placement ready (Top 10%)', value: 'Excellent' },
              { label: 'Proficient - Capable in code foundations (Top 30%)', value: 'Proficient' },
              { label: 'Intermediate - Needs practice arrays/matrices', value: 'Intermediate' },
              { label: 'Unsatisfactory - Severe training required', value: 'Unsatisfactory' }
            ]}
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          />

          <Textarea
            label="Supervision evaluation comments"
            placeholder="Describe candidate performance, logic capacity, mock presentation style, and identified gap pointers..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            required
          />

          <Button type="submit" variant="accent" className="w-full font-bold">
            Record Training Assessment Log
          </Button>
        </form>
      </Card>
    </div>
  );
};
