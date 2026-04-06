import { useApp } from '../context/AppContext';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

const ICONS = {
  success: <CheckCircle size={16} color="var(--green)" />,
  error: <AlertCircle size={16} color="var(--red)" />,
  info: <Info size={16} color="var(--accent)" />,
};

export default function ToastContainer() {
  const { toasts, removeToast } = useApp();

  if (!toasts.length) return null;

  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.type}`}>
          {ICONS[t.type]}
          <span style={{ flex: 1, fontSize: 14, color: 'var(--text-primary)' }}>{t.message}</span>
          <button
            onClick={() => removeToast(t.id)}
            style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', padding: 2 }}
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
