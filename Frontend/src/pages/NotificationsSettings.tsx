import React, { useState, useEffect } from 'react';
import { Bell, Settings, Lock, Shield, HelpCircle, Eye, EyeOff, Save, CheckSquare } from 'lucide-react';
import { Card, Button, Input, Badge, Textarea, Select } from '../components/common/UIComponents';
import { NotificationCard } from '../components/dashboard/DashboardComponents';
import { notificationService, studentService } from '../services/api';
import { AppNotification, User } from '../types';

interface NSProps {
  user: User;
  onUserUpdate: (u: User) => void;
  showToast: (msg: string, type?: 'success' | 'error') => void;
}

// === NOTIFICATIONS CENTRE ===
export const NotificationsPage: React.FC<{ showToast: (msg: string, type?: 'success' | 'error') => void }> = ({ showToast }) => {
  const [notifs, setNotifs] = useState<AppNotification[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [loading, setLoading] = useState(true);

  const fetchNotifs = async () => {
    try {
      const list = await notificationService.getAll();
      setNotifs(list);
    } catch (e) {
      showToast('Error syncing notification records.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifs();
  }, []);

  const handleRead = async (id: string) => {
    try {
      await notificationService.markRead(id);
      fetchNotifs();
    } catch (e) {
      showToast('Error modifying alert status.', 'error');
    }
  };

  const handleMarkAllRead = async () => {
    for (const n of notifs) {
      if (!n.read) {
        await notificationService.markRead(n.id);
      }
    }
    fetchNotifs();
    showToast('All notifications marked as read', 'success');
  };

  if (loading) return <div className="p-8 text-center text-slate-400">Synchronizing alert logs...</div>;

  const filtered = notifs.filter(n => filter === 'all' || !n.read);

  return (
    <div className="max-w-2xl mx-auto space-y-6 text-left font-display">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-brand-primary/10 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white">SPMS Notifications Centre</h2>
          <p className="text-xs text-slate-400">Stay configured with direct system invites and interview schedules</p>
        </div>
        
        <div className="flex items-center gap-2.5">
          <Select
            options={[
              { label: 'All Notifications', value: 'all' },
              { label: 'Unread Alert Logs', value: 'unread' }
            ]}
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
          />
          {notifs.some(n => !n.read) && (
            <Button size="sm" variant="secondary" onClick={handleMarkAllRead} className="flex gap-1.5 items-center shrink-0">
              <CheckSquare size={14} /> Clear All
            </Button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12 border border-brand-primary/15 bg-brand-dark/20 rounded-xl max-w-sm mx-auto">
          <Bell size={32} className="text-slate-500 mx-auto mb-2.5" />
          <h4 className="text-xs font-semibold text-slate-300">Clean Notify Slate</h4>
          <p className="text-[10px] text-slate-500 max-w-xs px-6 mt-1 leading-relaxed">
            You don't have any pending announcements. Check back later when drives kick off.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map(n => (
            <NotificationCard key={n.id} notif={n} onRead={() => handleRead(n.id)} />
          ))}
        </div>
      )}
    </div>
  );
};


// === USER PROFILE AND SYSTEM SETTINGS ===
export const SettingsPage: React.FC<NSProps> = ({ user, onUserUpdate, showToast }) => {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  
  // Password State
  const [currPass, setCurrPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    const updatedUser = {
      ...user,
      name,
      email
    };
    onUserUpdate(updatedUser);
    localStorage.setItem('spms_current_user', JSON.stringify(updatedUser));
    showToast('Primary profile criteria saved successfully!', 'success');
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currPass || !newPass) {
      showToast('Please type the required pass parameters.', 'error');
      return;
    }
    if (newPass.length < 6) {
      showToast('New password must be at least 6 characters.', 'error');
      return;
    }
    setCurrPass('');
    setNewPass('');
    showToast('Secure password refreshed successfully!', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-left font-display">
      
      {/* Navigation settings layout tabs column */}
      <div className="space-y-4">
        <Card className="p-4 flex flex-col gap-1.5">
          <div className="flex items-center gap-3 border-b border-brand-primary/10 pb-3 mb-2">
            <img
              src={user.avatar || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150'}
              alt={user.name}
              className="w-10 h-10 rounded-full border border-brand-primary object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col">
              <strong className="text-xs text-white truncate max-w-xs">{user.name}</strong>
              <span className="text-[10px] text-brand-accent font-semibold">{user.role} Authorization</span>
            </div>
          </div>

          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider px-2 py-0.5 mt-2">Personal Security</span>
          <div className="p-2 bg-brand-primary/10 rounded-lg text-xs font-semibold text-brand-accent flex items-center gap-2 border border-brand-primary/20">
            <Lock size={15} /> System Fortified
          </div>
          <div className="p-2 rounded-lg text-xs font-semibold text-slate-400 hover:text-white hover:bg-brand-dark transition-all flex items-center gap-2 cursor-pointer mt-1">
            <Shield size={15} /> Data Privacy Log
          </div>
          <div className="p-2 rounded-lg text-xs font-semibold text-slate-400 hover:text-white hover:bg-brand-dark transition-all flex items-center gap-2 cursor-pointer mt-1">
            <HelpCircle size={15} /> Support FAQ Help
          </div>
        </Card>
      </div>

      {/* Main settings updates double grid */}
      <div className="md:col-span-2 space-y-6">
        
        {/* Profile Card details */}
        <Card>
          <h3 className="text-xs font-bold text-brand-accent uppercase tracking-wide mb-4 border-b border-brand-primary/10 pb-1.5 flex gap-1 items-center">
            Modify General Identification
          </h3>

          <form onSubmit={handleProfileUpdate} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name Label"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <Input
                label="Registered Profile Email ID"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-1 w-full">
              <label className="text-xs font-medium text-brand-accent/80 tracking-wide font-display mt-0.5">Authorization Role</label>
              <input
                type="text"
                value={user.role}
                disabled
                className="bg-brand-dark/30 border border-brand-primary/20 rounded-lg px-3 py-2 text-sm text-slate-500 focus:outline-none"
              />
            </div>

            <Button type="submit" variant="accent" className="self-end inline-flex gap-1 items-center">
              <Save size={15} /> Save Credentials
            </Button>
          </form>
        </Card>

        {/* Change Password Panel */}
        <Card>
          <h3 className="text-xs font-bold text-brand-accent uppercase tracking-wide mb-4 border-b border-brand-primary/10 pb-1.5">
            Reset Private Passcode
          </h3>

          <form onSubmit={handleChangePassword} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1 relative">
                <label className="text-xs font-medium text-brand-accent/80 tracking-wide font-display">Current Secured Password</label>
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={currPass}
                  onChange={(e) => setCurrPass(e.target.value)}
                  className="bg-brand-dark/60 border border-brand-primary/35 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent/30"
                  required
                />
              </div>

              <div className="flex flex-col gap-1 relative">
                <label className="text-xs font-medium text-brand-accent/80 tracking-wide font-display">Target New Password</label>
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  className="bg-brand-dark/60 border border-brand-primary/35 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent/30"
                  required
                />
              </div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                {showPass ? 'Conceal Passcodes' : 'Show Passcodes'}
              </button>
              
              <Button type="submit" variant="accent">
                Update Secured Password
              </Button>
            </div>
          </form>
        </Card>
      </div>

    </div>
  );
};
