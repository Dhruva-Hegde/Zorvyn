import { createContext, useContext, useReducer, useEffect, useState, useCallback } from 'react';
import { INITIAL_TRANSACTIONS } from '../data/mockData';

// ─── Context ──────────────────────────────────────────────────────────────────
const AppContext = createContext(null);

// ─── Local Storage Keys ───────────────────────────────────────────────────────
const LS_TRANSACTIONS = 'fndash_transactions';
const LS_THEME = 'fndash_theme';
const LS_ROLE = 'fndash_role';

// ─── Reducer ──────────────────────────────────────────────────────────────────
function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TRANSACTION': {
      const updated = [action.payload, ...state.transactions];
      localStorage.setItem(LS_TRANSACTIONS, JSON.stringify(updated));
      return { ...state, transactions: updated };
    }
    case 'EDIT_TRANSACTION': {
      const updated = state.transactions.map(t =>
        t.id === action.payload.id ? action.payload : t
      );
      localStorage.setItem(LS_TRANSACTIONS, JSON.stringify(updated));
      return { ...state, transactions: updated };
    }
    case 'DELETE_TRANSACTION': {
      const updated = state.transactions.filter(t => t.id !== action.payload);
      localStorage.setItem(LS_TRANSACTIONS, JSON.stringify(updated));
      return { ...state, transactions: updated };
    }
    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'RESET_FILTERS':
      return { ...state, filters: initialFilters };
    case 'SET_ROLE': {
      localStorage.setItem(LS_ROLE, action.payload);
      return { ...state, role: action.payload };
    }
    case 'SET_THEME': {
      localStorage.setItem(LS_THEME, action.payload);
      document.documentElement.setAttribute('data-theme', action.payload);
      return { ...state, theme: action.payload };
    }
    default:
      return state;
  }
}

const initialFilters = {
  search: '',
  type: 'all',
  category: 'all',
  sortBy: 'date',
  sortDir: 'desc',
  page: 1,
  pageSize: 10,
};

function getInitialState() {
  const savedTxns = localStorage.getItem(LS_TRANSACTIONS);
  const savedTheme = localStorage.getItem(LS_THEME) || 'dark';
  const savedRole = localStorage.getItem(LS_ROLE) || 'admin';
  document.documentElement.setAttribute('data-theme', savedTheme);
  return {
    transactions: savedTxns ? JSON.parse(savedTxns) : INITIAL_TRANSACTIONS,
    filters: initialFilters,
    role: savedRole,
    theme: savedTheme,
  };
}

// ─── Provider ──────────────────────────────────────────────────────────────────
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, getInitialState);
  const [toasts, setToasts] = useState([]);

  // ── Toasts ──
  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // ── Derived: filtered + sorted transactions ──
  const filteredTransactions = (() => {
    let txns = [...state.transactions];
    const { search, type, category, sortBy, sortDir } = state.filters;

    if (search)
      txns = txns.filter(t =>
        t.description.toLowerCase().includes(search.toLowerCase()) ||
        t.category.toLowerCase().includes(search.toLowerCase())
      );
    if (type !== 'all') txns = txns.filter(t => t.type === type);
    if (category !== 'all') txns = txns.filter(t => t.category === category);

    txns.sort((a, b) => {
      let va = a[sortBy], vb = b[sortBy];
      if (sortBy === 'date') { va = new Date(a.date); vb = new Date(b.date); }
      if (sortBy === 'amount') { va = a.amount; vb = b.amount; }
      if (sortBy === 'description') { va = a.description.toLowerCase(); vb = b.description.toLowerCase(); }
      if (va < vb) return sortDir === 'asc' ? -1 : 1;
      if (va > vb) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return txns;
  })();

  // ── Derived: summary stats ──
  const stats = (() => {
    const txns = state.transactions;
    const totalIncome = txns.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const totalExpenses = txns.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const balance = totalIncome - totalExpenses;

    // This month
    const now = new Date();
    const thisMonth = txns.filter(t => {
      const d = new Date(t.date);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });
    const thisMonthIncome = thisMonth.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const thisMonthExpenses = thisMonth.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

    // Last month
    const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastMonth = txns.filter(t => {
      const d = new Date(t.date);
      return d.getMonth() === lastMonthDate.getMonth() && d.getFullYear() === lastMonthDate.getFullYear();
    });
    const lastMonthExpenses = lastMonth.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

    // Category breakdown (all time)
    const catSpend = {};
    txns.filter(t => t.type === 'expense').forEach(t => {
      catSpend[t.category] = (catSpend[t.category] || 0) + t.amount;
    });

    const topCategory = Object.entries(catSpend).sort((a, b) => b[1] - a[1])[0] || ['N/A', 0];
    const savingsRate = totalIncome > 0 ? Math.round((balance / totalIncome) * 100) : 0;

    return {
      totalIncome, totalExpenses, balance,
      thisMonthIncome, thisMonthExpenses,
      lastMonthExpenses, catSpend, topCategory, savingsRate,
    };
  })();

  // ── Category pie data ──
  const categoryPieData = Object.entries(stats.catSpend)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 7)
    .map(([name, value]) => ({ name, value }));

  // ── Monthly trend (dynamic from transactions) ──
  const monthlyTrend = (() => {
    const monthLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const map = {};
    state.transactions.forEach(t => {
      const d = new Date(t.date);
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      if (!map[key]) map[key] = { year: d.getFullYear(), month: d.getMonth(), income: 0, expenses: 0 };
      if (t.type === 'income') map[key].income += t.amount;
      else map[key].expenses += t.amount;
    });
    return Object.values(map)
      .sort((a, b) => a.year !== b.year ? a.year - b.year : a.month - b.month)
      .slice(-6)
      .map(m => ({
        month: monthLabels[m.month],
        income: m.income,
        expenses: m.expenses,
        balance: m.income - m.expenses,
      }));
  })();

  // ── Actions ──
  const addTransaction = useCallback((txn) => {
    const newTxn = { ...txn, id: `txn_${Date.now()}` };
    dispatch({ type: 'ADD_TRANSACTION', payload: newTxn });
    addToast('Transaction added successfully', 'success');
  }, [addToast]);

  const editTransaction = useCallback((txn) => {
    dispatch({ type: 'EDIT_TRANSACTION', payload: txn });
    addToast('Transaction updated', 'success');
  }, [addToast]);

  const deleteTransaction = useCallback((id) => {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id });
    addToast('Transaction deleted', 'error');
  }, [addToast]);

  const setFilter = useCallback((payload) => {
    dispatch({ type: 'SET_FILTER', payload: { ...payload, page: 1 } });
  }, []);

  const setPage = useCallback((page) => {
    dispatch({ type: 'SET_FILTER', payload: { page } });
  }, []);

  const setSort = useCallback((sortBy) => {
    dispatch(prev => {
      const currentSort = state.filters.sortBy;
      const currentDir = state.filters.sortDir;
      const dir = sortBy === currentSort && currentDir === 'desc' ? 'asc' : 'desc';
      return { type: 'SET_FILTER', payload: { sortBy, sortDir: dir, page: 1 } };
    });
  }, [state.filters]);

  const resetFilters = useCallback(() => dispatch({ type: 'RESET_FILTERS' }), []);
  const setRole = useCallback((role) => dispatch({ type: 'SET_ROLE', payload: role }), []);
  const toggleTheme = useCallback(() => {
    dispatch({ type: 'SET_THEME', payload: state.theme === 'dark' ? 'light' : 'dark' });
  }, [state.theme]);

  const exportCSV = useCallback(() => {
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = filteredTransactions.map(t =>
      [`"${t.date}"`, `"${t.description}"`, `"${t.category}"`, `"${t.type}"`, t.amount].join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'transactions.csv'; a.click();
    URL.revokeObjectURL(url);
    addToast('CSV exported successfully', 'success');
  }, [filteredTransactions, addToast]);

  const value = {
    transactions: state.transactions,
    filters: state.filters,
    role: state.role,
    theme: state.theme,
    filteredTransactions,
    stats,
    categoryPieData,
    monthlyTrend,
    toasts,
    addTransaction, editTransaction, deleteTransaction,
    setFilter, setPage, setSort, resetFilters,
    setRole, toggleTheme, exportCSV,
    addToast, removeToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
