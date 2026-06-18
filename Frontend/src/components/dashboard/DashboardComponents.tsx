import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { 
  FileText, Calendar, MapPin, Building, ChevronRight, CheckCircle2, AlertCircle, Clock, UploadCloud,
  File, User as UserIcon, Award, TrendingUp, Check, Play, UserX
} from 'lucide-react';
import { Card, Button, Badge } from '../common/UIComponents';
import { Job, Interview, AppNotification } from '../../types';

// === LOADER ===
export const Loader: React.FC = () => (
  <div className="flex flex-col items-center justify-center p-12 gap-3 min-h-[300px]">
    <div className="relative w-12 h-12">
      <div className="absolute inset-0 border-4 border-brand-primary/20 rounded-full" />
      <div className="absolute inset-0 border-4 border-brand-accent border-t-transparent rounded-full animate-spin" />
    </div>
    <span className="text-xs text-brand-accent tracking-widest uppercase font-display font-medium animate-pulse">
      Synchronizing SPMS Portal...
    </span>
  </div>
);

// === EMPTY STATE ===
interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon,
  actionLabel,
  onAction
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 border border-white/5 bg-brand-dark/20 rounded-xl max-w-md mx-auto">
      <div className="p-4 bg-brand-primary/15 rounded-full text-brand-accent mb-4">
        {icon || <AlertCircle size={32} />}
      </div>
      <h3 className="text-sm font-semibold text-white mb-1.5 font-display">{title}</h3>
      <p className="text-xs text-slate-400 mb-5 leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <Button size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

// === TABLE ===
interface TableColumn<T> {
  header: string;
  accessor: (item: T) => React.ReactNode;
  className?: string;
}

interface TableProps<T> {
  data: T[];
  columns: TableColumn<T>[];
  rowKey: (item: T) => string | number;
}

export const Table = <T,>({ data, columns, rowKey }: TableProps<T>) => {
  if (data.length === 0) {
    return (
      <div className="py-4">
        <EmptyState title="No Records Found" description="The requested data table is currently empty." />
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto border border-brand-primary rounded-lg bg-brand-dark/80">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-brand-primary/25 border-b border-brand-primary text-[10px] text-brand-accent font-display tracking-wider uppercase font-extrabold">
            {columns.map((col, idx) => (
              <th key={idx} className={`py-2 px-3 ${col.className || ''}`}>{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-primary/20 text-xs text-slate-300">
          {data.map((item, rowIdx) => (
            <tr
              key={rowKey(item)}
              className="hover:bg-brand-primary/10 transition-colors duration-150"
            >
              {columns.map((col, colIdx) => (
                <td key={colIdx} className={`py-2 px-3 align-middle ${col.className || ''}`}>
                  {col.accessor(item)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// === JOB CARD ===
interface JobCardProps {
  job: Job;
  hasApplied?: boolean;
  onApply?: () => void;
  onView?: () => void;
  className?: string;
}

export const JobCard: React.FC<JobCardProps> = ({ job, hasApplied = false, onApply, onView, className = '' }) => {
  return (
    <Card hoverable className={`flex flex-col h-full justify-between ${className}`}>
      <div>
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="flex items-center gap-2">
            <div className="text-xl p-1.5 bg-brand-primary/10 border border-brand-primary/20 rounded-md">
              💼
            </div>
            <div>
              <h4 className="text-sm font-bold text-white tracking-wide leading-tight line-clamp-1">{job.title}</h4>
              <p className="text-xs text-slate-400 font-display flex items-center gap-1.5 mt-0.5">
                <Building size={12} className="text-brand-accent/75" />
                {job.companyName}
              </p>
            </div>
          </div>
          <Badge variant={job.status === 'Open' ? 'success' : 'danger'}>
            {job.status}
          </Badge>
        </div>

        <p className="text-xs text-slate-300 line-clamp-3 mt-3 mb-4 leading-relaxed font-sans">
          {job.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {job.requirements.slice(0, 3).map((req, idx) => (
            <span key={idx} className="text-[10px] bg-brand-dark px-2 py-0.5 rounded text-slate-400 font-mono">
              {req}
            </span>
          ))}
          {job.requirements.length > 3 && (
            <span className="text-[10px] bg-brand-dark px-1.5 py-0.5 rounded text-[#B0E4CC] font-mono">
              +{job.requirements.length - 3} more
            </span>
          )}
        </div>
      </div>

      <div className="pt-3 border-t border-brand-primary/10 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-[10px] text-slate-500 uppercase tracking-wide font-display">Salary Package</span>
          <span className="text-sm font-bold text-brand-accent font-display">{job.salaryPackage}</span>
        </div>
        
        <div className="flex items-center gap-2">
          {onView && (
            <Button size="sm" variant="ghost" onClick={onView} className="text-brand-accent/80 hover:text-white">
              Details
            </Button>
          )}
          {onApply && (
            <Button
              size="sm"
              variant={hasApplied ? 'secondary' : 'accent'}
              disabled={hasApplied || job.status !== 'Open'}
              onClick={onApply}
            >
              {hasApplied ? 'Applied' : 'Apply Now'}
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};

// === INTERVIEW CARD ===
interface InterviewCardProps {
  interview: Interview;
  onAction?: (action: 'join' | 'venue' | 'cancel') => void;
}

export const InterviewCard: React.FC<InterviewCardProps> = ({ interview, onAction }) => {
  const isOnline = interview.mode === 'Online';
  const itemDate = new Date(interview.dateTime);
  const formattedDate = itemDate.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
  const formattedTime = itemDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  return (
    <Card className="hover:border-brand-accent/15 transition-all">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 bg-brand-primary/10 rounded-lg text-brand-accent mt-0.5 shrink-0">
            <Calendar size={18} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs bg-brand-dark text-slate-300 font-mono px-2 py-0.5 rounded font-bold">
                {interview.roundName}
              </span>
              <Badge variant={interview.status === 'Scheduled' ? 'warning' : 'success'}>
                {interview.status}
              </Badge>
            </div>
            <h4 className="text-sm font-bold text-white mt-1.5">{interview.jobTitle}</h4>
            <p className="text-xs text-brand-accent mt-0.5 flex items-center gap-1">
              <Building size={11} />
              {interview.companyName}
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400 mt-2.5">
              <span className="flex items-center gap-1">
                <Clock size={12} className="text-slate-500" />
                {formattedDate} at {formattedTime}
              </span>
              <span className="flex items-center gap-1">
                <MapPin size={12} className="text-slate-500" />
                {interview.mode}
              </span>
            </div>
          </div>
        </div>

        <div className="flex sm:flex-col items-stretch gap-2 justify-end self-end sm:self-center">
          {interview.status === 'Scheduled' && (
            <>
              {isOnline ? (
                <a href={interview.linkOrVenue} target="_blank" rel="noopener noreferrer">
                  <Button size="sm" variant="accent" className="w-full flex gap-1.5 items-center">
                    <Play size={12} fill="currentColor" />
                    Join Interview
                  </Button>
                </a>
              ) : (
                <Button size="sm" variant="secondary" onClick={() => onAction && onAction('venue')} className="w-full flex gap-1 items-center">
                  <MapPin size={12} />
                  Venue Location
                </Button>
              )}
            </>
          )}
        </div>
      </div>
    </Card>
  );
};

// === NOTIFICATION CARD ===
interface NotificationCardProps {
  notif: AppNotification;
  onRead?: () => void;
}

export const NotificationCard: React.FC<NotificationCardProps> = ({ notif, onRead }) => {
  const icons = {
    placement: '💼',
    interview: '📅',
    application: '📑',
    assessment: '📝',
    system: '📣'
  };

  return (
    <div
      onClick={onRead}
      className={`p-4 rounded-xl border flex gap-3 transition-all relative cursor-pointer ${
        notif.read 
          ? 'bg-brand-dark/20 border-brand-primary/10 text-slate-400' 
          : 'bg-[#0f2621]/70 border-brand-primary/30 text-white font-medium hover:border-[#408a71]'
      }`}
    >
      {!notif.read && (
        <span className="absolute top-3 right-3 w-2 h-2 bg-brand-accent rounded-full animate-pulse" />
      )}
      <div className="text-xl p-1.5 bg-brand-dark/50 border border-brand-primary/10 rounded-lg h-fit shrink-0">
        {icons[notif.type] || '🔔'}
      </div>
      <div>
        <h5 className="text-xs font-bold font-display tracking-wide">{notif.title}</h5>
        <p className="text-xs text-slate-300 mt-1 leading-relaxed font-sans">{notif.content}</p>
        <span className="text-[10px] text-slate-500 font-mono block mt-2.5">{notif.date}</span>
      </div>
    </div>
  );
};

// === UPLOAD BOX ===
interface UploadBoxProps {
  label: string;
  accept?: string;
  onUpload: (fileName: string, fileSize: string) => void;
}

export const UploadBox: React.FC<UploadBoxProps> = ({ label, accept = '.pdf', onUpload }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const processFile = (file: File) => {
    setUploading(true);
    setProgress(10);
    const interval = setInterval(() => {
      setProgress((id) => {
        if (id >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setUploading(false);
            setProgress(0);
            const sizeString = (file.size / (1024 * 1024)).toFixed(1) + ' MB';
            onUpload(file.name, sizeString);
          }, 300);
          return 100;
        }
        return id + 30;
      });
    }, 150);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  return (
    <div
      onDragEnter={handleDrag}
      onDragOver={handleDrag}
      onDragLeave={handleDrag}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
      className={`border-2 border-dashed rounded-xl p-6 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-2 ${
        dragActive 
          ? 'border-brand-accent bg-brand-primary/10' 
          : 'border-brand-primary/30 hover:border-brand-primary/60 bg-[#091513]/30'
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
      />
      {uploading ? (
        <div className="w-full flex flex-col items-center gap-3">
          <Clock size={32} className="text-brand-accent animate-spin" />
          <div className="w-48 bg-[#06100f] h-2 rounded-full overflow-hidden border border-brand-primary/10">
            <div className="h-full bg-brand-accent rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
          <span className="text-[11px] text-slate-400 font-mono">Uploading file... {progress}%</span>
        </div>
      ) : (
        <>
          <UploadCloud size={32} className="text-slate-400" />
          <h4 className="text-xs font-semibold text-white tracking-wide font-display mt-1">{label}</h4>
          <p className="text-[10px] text-slate-400 max-w-xs px-4">
            Drag & drop file here or click to browse. Max size 5MB. Supports {accept}.
          </p>
        </>
      )}
    </div>
  );
};

// === PROFILE CARD ===
interface ProfileCardProps {
  name: string;
  sub: string;
  avatar?: string;
  highlights: { label: string; value: string | number }[];
  skills?: string[];
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ name, sub, avatar, highlights, skills }) => {
  return (
    <Card className="relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-24 h-24 bg-brand-primary/5 rounded-full blur-xl group-hover:bg-brand-primary/15 transition-all" />
      <div className="flex flex-col md:flex-row items-center gap-5 relative z-10">
        <div className="relative shrink-0">
          <img
            src={avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'}
            alt={name}
            className="w-16 h-16 rounded-full border-2 border-brand-primary object-cover"
            referrerPolicy="no-referrer"
          />
          <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-brand-dark rounded-full" />
        </div>

        <div className="flex-1 text-center md:text-left">
          <h3 className="text-base font-bold text-white tracking-wide font-display">{name}</h3>
          <p className="text-xs text-[#B0E4CC] font-medium font-mono uppercase mt-0.5">{sub}</p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-2 mt-4 pt-4 border-t border-brand-primary/10 text-left">
            {highlights.map((hlt, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="text-[9px] text-slate-400 uppercase tracking-wider font-display">{hlt.label}</span>
                <span className="text-xs font-bold text-white mt-0.5">{hlt.value}</span>
              </div>
            ))}
          </div>

          {skills && skills.length > 0 && (
            <div className="mt-4 pt-4 border-t border-brand-primary/10 flex flex-wrap gap-1">
              {skills.map((sk, idx) => (
                <span key={idx} className="text-[9px] font-semibold bg-brand-dark px-2 py-0.5 rounded text-brand-accent tracking-wide uppercase font-mono">
                  {sk}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

// === INTERVIEW TIMELINE ===
interface TimelineEvent {
  title: string;
  description: string;
  date: string;
  status: 'completed' | 'current' | 'upcoming';
}

export const Timeline: React.FC<{ events: TimelineEvent[] }> = ({ events }) => {
  return (
    <div className="flex flex-col gap-6 relative pl-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-brand-primary/25">
      {events.map((evt, idx) => {
        const dotStyles = {
          completed: 'bg-emerald-500 ring-4 ring-emerald-900/40 text-emerald-100',
          current: 'bg-amber-500 ring-4 ring-amber-900/40 text-amber-100 animate-pulse',
          upcoming: 'bg-brand-dark border-2 border-brand-primary/50 text-slate-500'
        };

        return (
          <div key={idx} className="relative flex flex-col gap-1">
            <span className={`absolute -left-[21px] top-1 w-3.5 h-3.5 rounded-full flex items-center justify-center ${dotStyles[evt.status]}`}>
              {evt.status === 'completed' && <Check size={8} strokeWidth={4} />}
            </span>
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h5 className="text-xs font-bold text-white tracking-wide font-display">{evt.title}</h5>
              <span className="text-[10px] text-slate-500 font-mono">{evt.date}</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">{evt.description}</p>
          </div>
        );
      })}
    </div>
  );
};
