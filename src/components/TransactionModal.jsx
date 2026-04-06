import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/mockData';
import { X } from 'lucide-react';

const EMPTY = {
  description: '',
  amount: '',
  date: new Date().toISOString().split('T')[0],
  category: 'Food & Dining',
  type: 'expense',
};

export default function TransactionModal({ txn, onClose }) {
  const { addTransaction, editTransaction } = useApp();
  const isEdit = !!txn;
  const [form, setForm] = useState(isEdit ? { ...txn } : EMPTY);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = 'Required';
    if (!form.amount || isNaN(form.amount) || +form.amount <= 0) e.amount = 'Enter valid amount';
    if (!form.date) e.date = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const payload = { ...form, amount: +form.amount };
    if (isEdit) editTransaction(payload);
    else addTransaction(payload);
    onClose();
  };

  const set = (field, val) => {
    setForm(f => ({ ...f, [field]: val }));
    setErrors(e => ({ ...e, [field]: undefined }));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-title">
          {isEdit ? '✏️ Edit Transaction' : '➕ New Transaction'}
          <button onClick={onClose} style={{ color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Type toggle */}
          <div className="form-group">
            <div className="tab-bar" style={{ marginBottom: 0 }}>
              {['expense', 'income'].map(t => (
                <button
                  type="button"
                  key={t}
                  className={`tab-btn ${form.type === t ? 'active' : ''}`}
                  onClick={() => set('type', t)}
                  style={{ textTransform: 'capitalize' }}
                >
                  {t === 'expense' ? '💸 Expense' : '💰 Income'}
                </button>
              ))}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Date</label>
              <input
                type="date"
                className="form-input"
                value={form.date}
                onChange={e => set('date', e.target.value)}
                max={new Date().toISOString().split('T')[0]}
              />
              {errors.date && <div style={{ color: 'var(--red)', fontSize: 12, marginTop: 3 }}>{errors.date}</div>}
            </div>
            <div className="form-group">
              <label className="form-label">Amount (₹)</label>
              <input
                type="number"
                className="form-input"
                placeholder="0.00"
                value={form.amount}
                onChange={e => set('amount', e.target.value)}
                min="1"
                step="0.01"
              />
              {errors.amount && <div style={{ color: 'var(--red)', fontSize: 12, marginTop: 3 }}>{errors.amount}</div>}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <input
              type="text"
              className="form-input"
              placeholder="What was this for?"
              value={form.description}
              onChange={e => set('description', e.target.value)}
              maxLength={80}
              autoFocus
            />
            {errors.description && <div style={{ color: 'var(--red)', fontSize: 12, marginTop: 3 }}>{errors.description}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Category</label>
            <select
              className="form-input"
              value={form.category}
              onChange={e => set('category', e.target.value)}
            >
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">
              {isEdit ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
