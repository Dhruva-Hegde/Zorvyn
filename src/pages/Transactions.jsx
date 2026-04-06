import { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Search, SlidersHorizontal, Plus, Pencil, Trash2,
  ChevronUp, ChevronDown, ChevronsUpDown, X, Download
} from 'lucide-react';
import { CATEGORIES, CATEGORY_CSS, CATEGORY_ICONS } from '../data/mockData';
import TransactionModal from '../components/TransactionModal';

function fmt(n) {
  return `₹${Number(n).toLocaleString('en-IN')}`;
}

function SortIcon({ field, current, dir }) {
  if (current !== field) return <ChevronsUpDown size={13} style={{ opacity: 0.4 }} />;
  return dir === 'asc'
    ? <ChevronUp size={13} style={{ color: 'var(--accent)' }} />
    : <ChevronDown size={13} style={{ color: 'var(--accent)' }} />;
}

export default function Transactions() {
  const {
    filteredTransactions, filters, setFilter, setPage, setSort,
    deleteTransaction, role, exportCSV, resetFilters
  } = useApp();

  const [showModal, setShowModal] = useState(false);
  const [editTxn, setEditTxn] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const isAdmin = role === 'admin';

  // Pagination
  const { page, pageSize } = filters;
  const total = filteredTransactions.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const paginated = filteredTransactions.slice((page - 1) * pageSize, page * pageSize);

  const handleSort = (field) => {
    const dir = filters.sortBy === field && filters.sortDir === 'desc' ? 'asc' : 'desc';
    setFilter({ sortBy: field, sortDir: dir });
  };

  const handleEdit = (txn) => { setEditTxn(txn); setShowModal(true); };
  const handleAdd = () => { setEditTxn(null); setShowModal(true); };
  const handleDelete = (id) => { setDeleteConfirm(id); };
  const confirmDelete = () => { deleteTransaction(deleteConfirm); setDeleteConfirm(null); };

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-title">Transactions</div>
          <div className="section-subtitle">
            {total} record{total !== 1 ? 's' : ''} found
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-ghost" onClick={exportCSV}>
            <Download size={15} /> Export CSV
          </button>
          {isAdmin && (
            <button className="btn btn-primary" onClick={handleAdd}>
              <Plus size={15} /> Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* ── Controls ── */}
      <div className="transactions-controls">
        <div className="search-input-wrapper">
          <Search className="search-icon" size={15} />
          <input
            className="search-input"
            placeholder="Search transactions..."
            value={filters.search}
            onChange={e => setFilter({ search: e.target.value })}
          />
          {filters.search && (
            <button
              onClick={() => setFilter({ search: '' })}
              style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              <X size={14} />
            </button>
          )}
        </div>

        <select
          className="filter-select"
          value={filters.type}
          onChange={e => setFilter({ type: e.target.value })}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          className="filter-select"
          value={filters.category}
          onChange={e => setFilter({ category: e.target.value })}
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select
          className="filter-select"
          value={filters.pageSize}
          onChange={e => setFilter({ pageSize: +e.target.value })}
        >
          <option value={10}>10 / page</option>
          <option value={20}>20 / page</option>
          <option value={50}>50 / page</option>
        </select>

        {(filters.search || filters.type !== 'all' || filters.category !== 'all') && (
          <button className="btn btn-ghost btn-sm" onClick={resetFilters}>
            <X size={13} /> Clear
          </button>
        )}
      </div>

      {/* ── Table ── */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrapper" style={{ border: 'none', borderRadius: 0 }}>
          <table>
            <thead>
              <tr>
                <th onClick={() => handleSort('date')} className={filters.sortBy === 'date' ? 'sorted' : ''}>
                  Date <span className="sort-icon"><SortIcon field="date" current={filters.sortBy} dir={filters.sortDir} /></span>
                </th>
                <th onClick={() => handleSort('description')} className={filters.sortBy === 'description' ? 'sorted' : ''}>
                  Description <span className="sort-icon"><SortIcon field="description" current={filters.sortBy} dir={filters.sortDir} /></span>
                </th>
                <th>Category</th>
                <th>Type</th>
                <th onClick={() => handleSort('amount')} className={filters.sortBy === 'amount' ? 'sorted' : ''} style={{ textAlign: 'right' }}>
                  Amount <span className="sort-icon"><SortIcon field="amount" current={filters.sortBy} dir={filters.sortDir} /></span>
                </th>
                {isAdmin && <th style={{ textAlign: 'center' }}>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={isAdmin ? 6 : 5}>
                    <div className="empty-state">
                      <div className="empty-state-icon">🔍</div>
                      <div className="empty-state-title">No transactions found</div>
                      <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
                        Try adjusting your filters
                      </div>
                    </div>
                  </td>
                </tr>
              ) : (
                paginated.map(t => (
                  <tr key={t.id}>
                    <td style={{ color: 'var(--text-secondary)', fontSize: 13, whiteSpace: 'nowrap' }}>
                      {new Date(t.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: '2-digit' })}
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 18 }}>{CATEGORY_ICONS[t.category] || '💰'}</span>
                        <span style={{ fontWeight: 500 }}>{t.description}</span>
                      </div>
                    </td>
                    <td>
                      <span className={`category-chip ${CATEGORY_CSS[t.category] || 'cat-other'}`}>
                        {t.category}
                      </span>
                    </td>
                    <td>
                      <span className={`badge badge-${t.type}`}>
                        <span className={`badge-dot badge-dot-${t.type}`} />
                        {t.type}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <span className={t.type === 'income' ? 'amount-positive' : 'amount-negative'}>
                        {t.type === 'income' ? '+' : '-'}{fmt(t.amount)}
                      </span>
                    </td>
                    {isAdmin && (
                      <td style={{ textAlign: 'center' }}>
                        <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
                          <button
                            className="btn btn-ghost btn-icon"
                            onClick={() => handleEdit(t)}
                            title="Edit"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            className="btn btn-danger btn-icon"
                            onClick={() => handleDelete(t.id)}
                            title="Delete"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border-subtle)' }}>
          <div className="pagination">
            <span>
              Showing {Math.min((page - 1) * pageSize + 1, total)}–{Math.min(page * pageSize, total)} of {total}
            </span>
            <div className="pagination-controls">
              <button
                className="page-btn"
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
              >
                ←
              </button>
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                let p;
                if (totalPages <= 5) p = i + 1;
                else if (page <= 3) p = i + 1;
                else if (page >= totalPages - 2) p = totalPages - 4 + i;
                else p = page - 2 + i;
                return (
                  <button
                    key={p}
                    className={`page-btn ${p === page ? 'active' : ''}`}
                    onClick={() => setPage(p)}
                  >
                    {p}
                  </button>
                );
              })}
              <button
                className="page-btn"
                onClick={() => setPage(page + 1)}
                disabled={page === totalPages}
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Add/Edit Modal ── */}
      {showModal && (
        <TransactionModal
          txn={editTxn}
          onClose={() => setShowModal(false)}
        />
      )}

      {/* ── Delete Confirm Modal ── */}
      {deleteConfirm && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="modal" style={{ maxWidth: 380 }} onClick={e => e.stopPropagation()}>
            <div className="modal-title" style={{ fontSize: 17 }}>
              ⚠️ Delete Transaction?
            </div>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 4 }}>
              This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setDeleteConfirm(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={confirmDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
