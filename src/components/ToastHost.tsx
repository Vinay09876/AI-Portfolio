'use client';

import React from 'react';
import { useApp } from '../context/AppContext';
import { X, CheckCircle, AlertTriangle, Info } from 'lucide-react';

export const ToastHost: React.FC = () => {
  const { toast, hideToast } = useApp();

  if (!toast) return null;

  const accent =
    toast.type === 'success' ? 'var(--accent)' : toast.type === 'error' ? '#e11d48' : 'var(--violet)';

  return (
    <div
      id="toast-notification"
      className="glass fixed bottom-6 right-6 z-[120] flex max-w-sm items-center gap-3 overflow-hidden rounded-2xl border border-line-strong py-3.5 pl-5 pr-3 shadow-2xl animate-slide-in"
    >
      <span className="absolute inset-y-0 left-0 w-1" style={{ background: accent }} />

      {toast.type === 'success' && (
        <CheckCircle className="h-5 w-5 shrink-0" style={{ color: accent }} />
      )}
      {toast.type === 'error' && (
        <AlertTriangle className="h-5 w-5 shrink-0" style={{ color: accent }} />
      )}
      {toast.type === 'info' && (
        <Info className="h-5 w-5 shrink-0" style={{ color: accent }} />
      )}

      <span className="pr-2 text-[13px] font-medium text-fg">
        {toast.message}
      </span>

      <button
        onClick={hideToast}
        className="rounded-lg p-1 text-subtle transition-colors hover:bg-surface-2 hover:text-fg cursor-pointer"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};
