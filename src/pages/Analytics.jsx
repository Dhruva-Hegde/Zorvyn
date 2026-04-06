import { useApp } from '../context/AppContext';
import {
  ResponsiveContainer, ComposedChart, Line, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, AreaChart, Area
} from 'recharts';

function fmt(n) {
  if (n >= 100000) return `₹${(n / 100000).toFixed(2)}L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(1)}K`;
  return `₹${n.toLocaleString('en-IN')}`;
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: 10, padding: '10px 14px', fontSize: 13
    }}>
      <p style={{ fontWeight: 700, marginBottom: 6, color: 'var(--text-primary)' }}>{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color, marginBottom: 2 }}>
          {p.name}: <strong>₹{Number(p.value).toLocaleString('en-IN')}</strong>
        </p>
      ))}
    </div>
  );
}

export default function Analytics() {
  const { monthlyTrend, stats, transactions } = useApp();

  // Cumulative balance line
  const cumulative = [];
  let running = 0;
  monthlyTrend.forEach(m => {
    running += (m.income - m.expenses);
    cumulative.push({ ...m, cumulative: running });
  });

  // Income vs Expense ratio
  const ratio = stats.totalIncome > 0
    ? ((stats.totalExpenses / stats.totalIncome) * 100).toFixed(1)
    : 0;

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-title">Analytics</div>
          <div className="section-subtitle">Deep dive into your financial performance</div>
        </div>
      </div>

      {/* KPI row */}
      <div className="summary-grid" style={{ marginBottom: 24 }}>
        {[
          { label: 'Expense Ratio', value: `${ratio}%`, sub: 'Of income spent', color: ratio > 80 ? 'var(--red)' : ratio > 60 ? 'var(--amber)' : 'var(--green)' },
          { label: 'Avg Income / Month', value: fmt(monthlyTrend.length ? Math.round(monthlyTrend.reduce((s,m)=>s+m.income,0)/monthlyTrend.length) : 0), sub: 'Monthly average', color: 'var(--green)' },
          { label: 'Avg Spend / Month', value: fmt(monthlyTrend.length ? Math.round(monthlyTrend.reduce((s,m)=>s+m.expenses,0)/monthlyTrend.length) : 0), sub: 'Monthly average', color: 'var(--red)' },
          { label: 'Best Month', value: monthlyTrend.length ? monthlyTrend.reduce((best, m) => (m.income - m.expenses) > (best.income - best.expenses) ? m : best, monthlyTrend[0]).month : '—', sub: 'Highest net savings', color: 'var(--accent)' },
        ].map(k => (
          <div key={k.label} className="summary-card blue" style={{ cursor: 'default' }}>
            <div className="summary-card-label">{k.label}</div>
            <div className="summary-card-value" style={{ fontSize: 24, color: k.color }}>{k.value}</div>
            <div className="summary-card-sub">{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Composed chart */}
      <div className="chart-card" style={{ marginBottom: 16 }}>
        <div className="card-header">
          <div>
            <div className="card-title">Income vs Expenses + Cumulative Balance</div>
            <div className="card-subtitle">Combined view of financial flow</div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={cumulative} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="left" tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="right" orientation="right" tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip content={<ChartTooltip />} />
            <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
            <Bar yAxisId="left" dataKey="income" name="Income" fill="#10b98180" radius={[4,4,0,0]} />
            <Bar yAxisId="left" dataKey="expenses" name="Expenses" fill="#ef444480" radius={[4,4,0,0]} />
            <Line yAxisId="right" type="monotone" dataKey="cumulative" name="Cum. Balance" stroke="#6366f1" strokeWidth={2.5} dot={{ fill: '#6366f1', r: 4 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Savings line */}
      <div className="chart-card">
        <div className="card-header">
          <div>
            <div className="card-title">Monthly Net Savings</div>
            <div className="card-subtitle">Income minus expenses each month</div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={monthlyTrend.map(m => ({ ...m, net: m.income - m.expenses }))} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="gNet" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip content={<ChartTooltip />} />
            <Area type="monotone" dataKey="net" name="Net Savings" stroke="#6366f1" strokeWidth={2.5} fill="url(#gNet)" dot={{ fill: '#6366f1', r: 4 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
