import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useRealNest } from '../context/RealNestContext';

export default function ToastContainer() {
  const { toasts, removeToast } = useRealNest();

  const renderIcon = (type) => {
    if (type === 'error') return <AlertCircle size={18} color="#F87171" />;
    if (type === 'info') return <Info size={18} color="#7896B0" />;
    return <CheckCircle2 size={18} color="#34D399" />;
  };

  return (
    <div className="toast-stack" role="region" aria-live="polite" aria-label="Notifications">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            className={`toast-item ${toast.type}`}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
          >
            {renderIcon(toast.type)}
            <span style={{ flex: 1 }}>{toast.message}</span>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss notification"
              style={{ color: 'rgba(255,255,255,0.65)', display: 'grid', placeItems: 'center' }}
            >
              <X size={15} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
