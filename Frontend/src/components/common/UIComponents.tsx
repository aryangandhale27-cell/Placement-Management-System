import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search } from 'lucide-react';

// === BUTTON ===
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'danger' | 'ghost' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}) => {
  const baseStyle = 'inline-flex items-center justify-center font-medium rounded-md transition-all duration-150 focus:outline-none focus:ring-1 focus:ring-brand-accent disabled:opacity-50 disabled:pointer-events-none active:scale-97 cursor-pointer text-xs sm:text-sm';
  
  const variants = {
    primary: 'bg-brand-primary hover:bg-brand-secondary text-white border border-brand-primary shadow-none',
    secondary: 'bg-transparent hover:bg-brand-primary/10 text-brand-accent border border-brand-primary hover:border-brand-accent',
    accent: 'bg-brand-accent hover:bg-brand-accent/80 text-brand-dark font-bold shadow-none',
    danger: 'bg-red-950/40 hover:bg-red-900/60 text-red-200 border border-red-800/80',
    ghost: 'bg-transparent text-slate-300 hover:bg-brand-primary/20',
    glass: 'bg-white/5 hover:bg-white/10 text-brand-accent border border-white/10 backdrop-blur-md'
  };

  const sizes = {
    sm: 'px-2.5 py-1 text-[11px]',
    md: 'px-3.5 py-1.5 text-xs',
    lg: 'px-5 py-2 text-sm'
  };

  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

// === INPUT ===
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, className = '', ...props }) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && <label className="text-[10px] font-bold text-brand-secondary uppercase tracking-wider font-display">{label}</label>}
      <input
        className={`bg-brand-dark/80 border border-brand-primary rounded-md px-3 py-1.5 text-xs text-slate-200 placeholder-brand-secondary focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent/20 transition-all ${error ? 'border-red-500/80' : ''} ${className}`}
        {...props}
      />
      {error && <span className="text-[10px] text-red-400 font-medium pl-1 mt-0.5">{error}</span>}
    </div>
  );
};

// === SELECT ===
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { label: string; value: string }[];
}

export const Select: React.FC<SelectProps> = ({ label, error, options, className = '', ...props }) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && <label className="text-[10px] font-bold text-brand-secondary uppercase tracking-wider font-display">{label}</label>}
      <select
        className={`bg-brand-dark/80 border border-brand-primary rounded-md px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent/20 transition-all cursor-pointer ${className}`}
        {...props}
      >
        {options.map((opt) => (
          <option className="bg-[#091413] text-white" key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <span className="text-[10px] text-red-400 font-medium pl-1 mt-0.5">{error}</span>}
    </div>
  );
};

// === TEXTAREA ===
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea: React.FC<TextareaProps> = ({ label, error, className = '', ...props }) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && <label className="text-[10px] font-bold text-brand-secondary uppercase tracking-wider font-display">{label}</label>}
      <textarea
        className={`bg-brand-dark/80 border border-brand-primary rounded-md px-3 py-1.5 text-xs text-slate-200 placeholder-brand-secondary focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent/20 transition-all min-h-[80px] ${className}`}
        {...props}
      />
      {error && <span className="text-[10px] text-red-400 font-medium pl-1 mt-0.5">{error}</span>}
    </div>
  );
};

// === CARD ===
interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', onClick, hoverable = false }) => {
  return (
    <div
      onClick={onClick}
      className={`bg-brand-primary/10 border border-brand-primary rounded-xl p-4 shadow-none ${
        hoverable ? 'hover:bg-brand-primary/20 hover:border-brand-accent/50 transition-all duration-200 cursor-pointer' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};

// === STAT CARD ===
interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  variant?: 'default' | 'accent';
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  icon, 
  change, 
  changeType = 'positive', 
  variant = 'default',
  className = '' 
}) => {
  const badgeColors = {
    positive: 'bg-green-950/20 text-brand-accent border-brand-primary/40',
    negative: 'bg-red-950/20 text-red-300 border-red-900/40',
    neutral: 'bg-brand-dark/40 text-slate-300 border-brand-primary/30'
  };

  if (variant === 'accent') {
    return (
      <div className={`bg-brand-accent border border-brand-accent p-4 rounded-xl flex flex-col justify-between transition-all duration-200 ${className}`}>
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-0.5">
            <p className="text-[10px] text-brand-primary uppercase font-extrabold tracking-wider font-display">{title}</p>
            <p className="text-2xl font-bold font-display text-brand-dark mt-1">{value}</p>
          </div>
          <div className="p-2 bg-brand-primary/20 rounded-lg text-brand-dark">
            {icon}
          </div>
        </div>
        {change && (
          <div className="flex items-center gap-1.5 mt-3 text-brand-dark text-xs font-semibold">
            <span>{change}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <Card className={`relative overflow-hidden group hover:border-brand-accent/25 transition-all duration-200 ${className}`}>
      <div className="flex items-start justify-between relative z-10">
        <div className="flex flex-col gap-0.5">
          <p className="text-[10px] text-brand-secondary uppercase font-bold tracking-wider font-display">{title}</p>
          <p className="text-2xl font-bold font-display text-white mt-1">{value}</p>
        </div>
        <div className="p-2 bg-brand-primary/10 border border-brand-primary/20 rounded-lg text-brand-accent">
          {icon}
        </div>
      </div>
      {change && (
        <div className="flex items-center gap-1.5 mt-3 relative z-10">
          <span className={`text-[10px] font-bold border px-1.5 py-0.5 rounded ${badgeColors[changeType]}`}>
            {change}
          </span>
          <span className="text-[10px] text-slate-500 font-medium">vs target</span>
        </div>
      )}
    </Card>
  );
};

// === BADGE ===
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'primary' | 'role';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'primary', className = '' }) => {
  const styles = {
    success: 'bg-emerald-950/60 text-emerald-300 border-emerald-800/40',
    warning: 'bg-amber-950/60 text-amber-300 border-amber-800/40',
    danger: 'bg-red-950/60 text-red-300 border-red-800/40',
    info: 'bg-cyan-950/60 text-cyan-300 border-cyan-800/40',
    primary: 'bg-[#15342a] text-brand-accent border-brand-primary/45',
    role: 'bg-purple-950/50 text-purple-300 border-purple-800/40'
  };

  return (
    <span className={`inline-flex items-center justify-center font-semibold text-[11px] px-2 py-0.5 rounded-full border tracking-wide uppercase font-display ${styles[variant]} ${className}`}>
      {children}
    </span>
  );
};

// === PROGRESS BAR ===
interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showText?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ value, max = 100, label, showText = true }) => {
  const percentage = Math.min(Math.round((value / max) * 100), 100);
  
  return (
    <div className="w-full flex flex-col gap-1.5">
      {(label || showText) && (
        <div className="flex items-center justify-between text-xs font-display">
          {label && <span className="text-slate-300 font-medium">{label}</span>}
          {showText && <span className="text-brand-accent font-semibold">{percentage}%</span>}
        </div>
      )}
      <div className="w-full h-2 bg-[#06100f] rounded-full overflow-hidden border border-brand-primary/10">
        <div
          className="h-full bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

// === TOAST MESSAGES ===
export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export const ToastContainer: React.FC<{ toasts: Toast[]; removeToast: (id: string) => void }> = ({
  toasts,
  removeToast
}) => {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
            className={`flex items-start gap-3 p-4 rounded-xl border shadow-xl backdrop-blur-md ${
              toast.type === 'success'
                ? 'bg-[#09221a]/95 text-green-100 border-[#1c5d41]'
                : toast.type === 'error'
                ? 'bg-red-950/95 text-red-100 border-red-800'
                : 'bg-brand-dark/95 text-slate-200 border-brand-primary'
            }`}
          >
            <div className="flex-1 text-sm font-medium leading-tight">
              {toast.message}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X size={15} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

// Custom toast hook helper logic
export const useToasts = () => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return { toasts, addToast, removeToast };
};

// === MODAL ===
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050b0a]/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="bg-[#0b1c19] border border-brand-primary/40 rounded-xl max-w-lg w-full max-h-[90vh] overflow-hidden shadow-2xl relative z-10 flex flex-col"
          >
            <div className="flex items-center justify-between p-5 border-b border-brand-primary/10">
              <h3 className="text-base font-semibold text-white tracking-wide font-display">{title}</h3>
              <button
                onClick={onClose}
                className="text-slate-400 hover:text-white hover:bg-white/5 p-1 rounded-g transition-all cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-5 overflow-y-auto flex-1">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// === SEARCH BAR ===
interface SearchBarProps {
  placeholder?: string;
  onChange: (value: string) => void;
  value: string;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({ placeholder = 'Search students, jobs, tools...', onChange, value, className = '' }) => {
  return (
    <div className={`relative w-full max-w-md ${className}`}>
      <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-brand-dark/50 border border-brand-primary/30 rounded-full pl-10 pr-4 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent/20 transition-all font-sans"
      />
    </div>
  );
};
