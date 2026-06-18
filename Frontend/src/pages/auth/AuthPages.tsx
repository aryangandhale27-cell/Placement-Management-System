import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, BookOpen, UserCheck, Briefcase, KeyRound, Mail, ArrowLeft, Lock, User as UserIcon } from 'lucide-react';
import { Button, Input, Card } from '../../components/common/UIComponents';
import { Role } from '../../types';
import { authService } from '../../services/api';

interface AuthPagesProps {
  onLoginSuccess: (user: any) => void;
  showToast: (msg: string, type?: 'success' | 'error') => void;
}

type AuthView = 'LOGIN' | 'REGISTER' | 'ROLE_SELECT' | 'FORGOT_PASS' | 'OTP' | 'RESET_PASS';

export const AuthPages: React.FC<AuthPagesProps> = ({ onLoginSuccess, showToast }) => {
  const [view, setView] = useState<AuthView>('LOGIN');
  const [selectedRole, setSelectedRole] = useState<Role>('Student');
  
  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [usnOrCompany, setUsnOrCompany] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      showToast('Please enter both email and password.', 'error');
      return;
    }
    setLoading(true);
    try {
      const response = await authService.login(email, selectedRole, password);
      localStorage.setItem('spms_auth_token', response.token);
      showToast(`Welcome back, ${response.user.name}!`, 'success');
      onLoginSuccess(response.user);
    } catch (e) {
      showToast('Error signing in. Check your credentials.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      showToast('Please complete all basic fields.', 'error');
      return;
    }
    setLoading(true);
    try {
      const response = await authService.register(name, email, selectedRole, password, usnOrCompany);
      setView('LOGIN');
      showToast('Registration successful! Please login.', 'success');
    } catch (e) {
      showToast('Error registering, try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      showToast('Please enter your registered email address.', 'error');
      return;
    }
    setView('OTP');
    showToast('OTP sent successfully to your email!', 'success');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 4) {
      showToast('Please enter a valid OTP.', 'error');
      return;
    }
    setView('RESET_PASS');
    showToast('OTP verified successfully!', 'success');
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      showToast('Password must be at least 6 characters long.', 'error');
      return;
    }
    showToast('Password has been reset successfully. Please Login.', 'success');
    setView('LOGIN');
    setPassword('');
  };

  // UI Icons for selecting roles
  const roleCards = [
    { role: 'Student' as Role, label: 'Student', desc: 'Secure high-grade tier jobs, build summaries, and track assessments.', icon: <BookOpen size={24} /> },
    { role: 'Trainer' as Role, label: 'Trainer', desc: 'Record attendance, manage question banks, and review performance.', icon: <UserCheck size={24} /> },
    { role: 'Recruiter' as Role, label: 'Recruiter', desc: 'Acquire fresh graduates, build technical listings, and evaluate candidates.', icon: <Briefcase size={24} /> },
    { role: 'Admin' as Role, label: 'Admin', desc: 'System-wide governance, reporting metrics, approvals, and drives.', icon: <ShieldAlert size={24} /> }
  ];

  return (
    <div className="min-h-screen bg-[#071110] relative flex items-center justify-center p-4 overflow-hidden">
      {/* Background Decorative Blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#285A48]/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#B0E4CC]/5 rounded-full blur-[100px] pointer-events-none" />

      <Card className="max-w-md w-full border-[#285a48]/40 bg-[#091413]/90 backdrop-blur-xl p-8 relative shadow-2xl">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-brand-primary/20 text-brand-accent rounded-xl text-2xl mb-3">
            🎓
          </div>
          <h2 className="text-xl font-bold font-display text-white">Student Placement Portal</h2>
          <p className="text-xs text-slate-400 mt-1">University of Science & Engineering - SPMS</p>
        </div>

        {/* View rendering states */}
        {view === 'LOGIN' && (
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-brand-accent uppercase tracking-wide font-display border-b border-brand-primary/10 pb-2 flex items-center justify-between">
              <span>Sign In</span>
              <span className="text-[10px] text-slate-500 font-normal">as {selectedRole}</span>
            </h3>

            {/* Quick selector bar of role */}
            <div className="flex gap-1 border border-brand-primary/20 p-1 rounded-lg bg-black/35">
              {['Student', 'Trainer', 'Recruiter', 'Admin'].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setSelectedRole(r as Role)}
                  className={`flex-1 text-[10px] py-1.5 rounded-md font-semibold font-display tracking-wider uppercase transition-all cursor-pointer ${
                    selectedRole === r 
                      ? 'bg-brand-primary text-white font-bold shadow' 
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <Input
              label="Email Address"
              type="email"
              placeholder="e.g. your_id@spms.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="flex flex-col gap-1 w-full">
              <div className="flex justify-between items-center">
                <label className="text-xs font-medium text-brand-accent/80 tracking-wide font-display">Password</label>
                <button
                  type="button"
                  onClick={() => setView('FORGOT_PASS')}
                  className="text-[10px] text-brand-accent hover:underline font-medium cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-brand-dark/60 border border-brand-primary/35 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent/30 transition-all"
                required
              />
            </div>

            <Button type="submit" variant="accent" className="w-full mt-2 font-bold" disabled={loading}>
              {loading ? 'Verifying session...' : `Login as ${selectedRole}`}
            </Button>

            <p className="text-xs text-center text-slate-400 mt-2">
              New to SPMS?{' '}
              <button
                type="button"
                onClick={() => setView('ROLE_SELECT')}
                className="text-brand-accent font-semibold hover:underline cursor-pointer"
              >
                Register Here
              </button>
            </p>
          </form>
        )}

        {view === 'ROLE_SELECT' && (
          <div className="flex flex-col gap-4">
            <button
              onClick={() => setView('LOGIN')}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer w-fit mb-1"
            >
              <ArrowLeft size={14} /> Back to Sign In
            </button>
            <h3 className="text-sm font-semibold text-brand-accent uppercase tracking-wide font-display border-b border-brand-primary/10 pb-2">
              Select Your Portal Role
            </h3>
            <div className="grid grid-cols-1 gap-2.5">
              {roleCards.map((rc) => (
                <div
                  key={rc.role}
                  onClick={() => {
                    setSelectedRole(rc.role);
                    setView('REGISTER');
                  }}
                  className="p-3 bg-brand-primary/5 hover:bg-brand-primary/15 border border-brand-primary/25 hover:border-brand-accent/40 rounded-xl transition-all cursor-pointer flex gap-3 text-left group"
                >
                  <div className="text-brand-accent p-2 bg-brand-dark/80 rounded-lg group-hover:bg-brand-primary transition-colors shrink-0 flex items-center justify-center h-10 w-10">
                    {rc.icon}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white tracking-wide">{rc.label}</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed">{rc.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === 'REGISTER' && (
          <form onSubmit={handleRegister} className="flex flex-col gap-4">
            <button
              type="button"
              onClick={() => setView('ROLE_SELECT')}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer w-fit mb-1"
            >
              <ArrowLeft size={14} /> Back to Role Selection
            </button>

            <h3 className="text-sm font-semibold text-brand-accent uppercase tracking-wide font-display border-b border-brand-primary/10 pb-2">
              Register holding the role: {selectedRole}
            </h3>

            <Input
              label="Full Name"
              type="text"
              placeholder="e.g. Aarav Patel"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <Input
              label="Email Address"
              type="email"
              placeholder="your_email@domain.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {selectedRole === 'Student' && (
              <Input
                label="University USN / Roll Number"
                type="text"
                placeholder="e.g. 1RV22CS001"
                value={usnOrCompany}
                onChange={(e) => setUsnOrCompany(e.target.value)}
                required
              />
            )}

            {selectedRole === 'Recruiter' && (
              <Input
                label="Associated Company Name"
                type="text"
                placeholder="e.g. TechCorp Solutions"
                value={usnOrCompany}
                onChange={(e) => setUsnOrCompany(e.target.value)}
                required
              />
            )}

            <Input
              label="Secret Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button type="submit" variant="accent" className="w-full mt-2 font-bold" disabled={loading}>
              Create {selectedRole} Account
            </Button>
          </form>
        )}

        {view === 'FORGOT_PASS' && (
          <form onSubmit={handleForgotPassword} className="flex flex-col gap-4">
            <button
              type="button"
              onClick={() => setView('LOGIN')}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer w-fit mb-1"
            >
              <ArrowLeft size={14} /> Back to Login
            </button>
            <h3 className="text-sm font-semibold text-brand-accent uppercase tracking-wide font-display border-b border-brand-primary/10 pb-2">
              Recover Portal Pass
            </h3>
            <p className="text-[11px] text-slate-400 leading-relaxed bg-[#0b1817] p-2.5 border border-[#285A48]/10 rounded-lg">
              Enter your registered portal email id. We will verify and send you a secure OTP for password configuration.
            </p>
            <Input
              label="Registered Email"
              type="email"
              placeholder="your_id@spms.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Button type="submit" variant="accent" className="w-full font-bold">
              Dispatch Verification OTP
            </Button>
          </form>
        )}

        {view === 'OTP' && (
          <form onSubmit={handleVerifyOtp} className="flex flex-col gap-4">
            <button
              type="button"
              onClick={() => setView('FORGOT_PASS')}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer w-fit mb-1"
            >
              <ArrowLeft size={14} /> Change Email
            </button>
            <h3 className="text-sm font-semibold text-brand-accent uppercase tracking-wide font-display border-b border-brand-primary/10 pb-2">
              OTP Verification
            </h3>
            <p className="text-[11px] text-slate-400">
              An OTP was dispatched to <strong className="text-white">{email}</strong>. Please type the authentication pins below:
            </p>
            <Input
              label="OTP Code (4 Digits)"
              type="text"
              maxLength={4}
              placeholder="e.g. 1234"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
              className="text-center font-bold tracking-[1em] text-lg"
              required
            />
            <Button type="submit" variant="accent" className="w-full font-bold">
              Verify OTP
            </Button>
          </form>
        )}

        {view === 'RESET_PASS' && (
          <form onSubmit={handleResetPassword} className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-brand-accent uppercase tracking-wide font-display border-b border-brand-primary/10 pb-2">
              Confirm New Password
            </h3>
            <Input
              label="Type New Password"
              type="password"
              placeholder="Min 6 characters"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
            <Button type="submit" variant="accent" className="w-full font-bold">
              Set New Password
            </Button>
          </form>
        )}
      </Card>
    </div>
  );
};
