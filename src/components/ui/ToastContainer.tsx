import React from 'react';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';
import type { Toast } from '../../types';

const icons: Record<Toast['type'], React.ReactNode> = {
  success: <CheckCircle size={18} className="text-success shrink-0" />,
  error:   <XCircle    size={18} className="text-error shrink-0" />,
  warning: <AlertCircle size={18} className="text-warning shrink-0" />,
  info:    <Info       size={18} className="text-info shrink-0" />,
};

const typeClasses: Record<Toast['type'], string> = {
  success: 'border-l-success',
  error:   'border-l-error',
  warning: 'border-l-warning',
  info:    'border-l-info',
};

const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useUIStore();

  return (
    <div className="fixed bottom-sp-6 right-sp-6 z-[9999] flex flex-col gap-sp-3" role="region" aria-label="Notifications">
      {toasts.map(toast => (
        <div 
          key={toast.id} 
          className={`flex items-center gap-sp-3 p-sp-4 pr-sp-5 rounded-r-md bg-surface-2 border border-border-2 border-l-4 shadow-xl min-w-[280px] max-w-[380px] animate-slide-in-right text-fs-sm font-medium ${typeClasses[toast.type]}`} 
          role="alert"
        >
          {icons[toast.type]}
          <span className="flex-grow text-text">{toast.message}</span>
          <button
            className="p-1 rounded-r-md text-text-3 hover:bg-surface hover:text-text transition-all shrink-0 ml-auto"
            onClick={() => removeToast(toast.id)}
            aria-label="Dismiss"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;
