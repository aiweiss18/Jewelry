'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, XCircle, Info } from 'lucide-react';
import { useUIStore } from '@/stores/uiStore';
import { useEffect } from 'react';

const icons = {
  success: CheckCircle,
  error: XCircle,
  info: Info,
};

const colors = {
  success: 'text-[var(--color-lumiere-success)]',
  error: 'text-[var(--color-lumiere-error)]',
  info: 'text-[var(--color-lumiere-info)]',
};

export function ToastContainer() {
  const { toasts, removeToast } = useUIStore();
  
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      <AnimatePresence>
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onRemove={removeToast} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function Toast({ 
  toast, 
  onRemove 
}: { 
  toast: { id: string; type: 'success' | 'error' | 'info'; message: string };
  onRemove: (id: string) => void;
}) {
  const Icon = icons[toast.type];
  
  // Auto-dismiss after 4 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(toast.id);
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      className="bg-[var(--color-lumiere-surface)] border border-[var(--color-lumiere-border)] rounded-lg p-4 pr-12 shadow-lg min-w-[300px] relative"
    >
      <div className="flex items-start gap-3">
        <Icon className={`w-5 h-5 flex-shrink-0 ${colors[toast.type]}`} />
        <p className="text-sm text-[var(--color-lumiere-text)]">{toast.message}</p>
      </div>
      <button
        onClick={() => onRemove(toast.id)}
        className="absolute top-4 right-4 text-[var(--color-lumiere-text-subtle)] hover:text-[var(--color-lumiere-text)] transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
}

