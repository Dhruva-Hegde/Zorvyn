import { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Wallet, TrendingUp, TrendingDown, PiggyBank,
  ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, PieChart, Pie, Cell, Legend, BarChart, Bar
} from 'recharts';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../data/mockData';

function fmt(n) {
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(1)}K`;
  return `₹${n.toLocaleString('en-IN')}`;
}

function fmtFull(n) {
  return `₹${n.toLocaleString('en-IN')}`;
}

// ── Custom Tooltip ─────────────────────────────────────────────────────────────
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
          {p.name}: <strong>{fmtFull(p.value)}</strong>
        </p>
      ))}
    </div>
  );
}

// ── Summary Card ──────────────────────────────────────────────────────────────
function SummaryCard({ label, value, sub, icon: Icon, color, trend, trendDir }) {
  return (
    <div className={`summary-card ${color}`}>
      <div className="summary-card-top">
        <div className={`summary-card-icon ${color}`}>
          <Icon size={22} />
        </div>
        {trend && (
          <div className={`summary-card-trend ${trendDir}`}>
            {trendDir === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {trend}
          </div>
        )}
      </div>
      <div className="summary-card-label">{label}</div>
      <div className="summary-card-value">{value}</div>
      {sub && <div className="summary-card-sub">{sub}</div>}
    </div>
  );
}

// ── Recent Transactions ────────────────────────────────────────────────────────
function RecentTransactions({ transactions, onViewAll }) {
  const recent = transactions.slice(0, 6);
  return (
    <div className="chart-card">
      <div className="card-header">
        <div>
          <div className="card-title">Recent Transactions</div>
          <div className="card-subtitle">Latest activity</div>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={onViewAll}>View All</button>
      </div>
      {recent.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <div className="empty-state-title">No transactions yet</div>
        </div>
      ) : (
        <div>
          {recent.map(t => (
            <div key={t.id} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 0', borderBottom: '1px solid var(--border-subtle)'
            }}>
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background: t.type === 'income' ? 'var(--green-light)' : 'var(--red-light)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 18, flexShrink: 0
              }}>
                {CATEGORY_ICONS[t.category] || '💰'}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {t.description}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  {t.category} · {new Date(t.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                </div>
              </div>
              <div className={t.type === 'income' ? 'amount-positive' : 'amount-negative'} style={{ fontSize: 14 }}>
                {t.type === 'income' ? '+' : '-'}{fmt(t.amount)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Main Dashboard Page ────────────────────────────────────────────────────────
export default function Dashboard({ setActivePage }) {
  const { stats, categoryPieData, monthlyTrend, transactions } = useApp();
  const [chartTab, setChartTab] = useState('area');

  const savingsColor = stats.savingsRate >= 30 ? 'var(--green)' : stats.savingsRate >= 10 ? 'var(--amber)' : 'var(--red)';

  return (
    <div>
      {/* Summary Cards */}
      <div className="summary-grid">
        <SummaryCard
          label="Total Balance"
          value={fmt(stats.balance)}
          sub={`Savings rate: ${stats.savingsRate}%`}
          icon={Wallet}
          color="blue"
          trend="+2.4%"
          trendDir="up"
        />
        <SummaryCard
          label="Total Income"
          value={fmt(stats.totalIncome)}
          sub={`This month: ${fmt(stats.thisMonthIncome)}`}
          icon={TrendingUp}
          color="green"
          trend="+8.1%"
          trendDir="up"
        />
        <SummaryCard
          label="Total Expenses"
          value={fmt(stats.totalExpenses)}
          sub={`This month: ${fmt(stats.thisMonthExpenses)}`}
          icon={TrendingDown}
          color="red"
          trend="-3.2%"
          trendDir="down"
        />
        <SummaryCard
          label="Savings Rate"
          value={`${stats.savingsRate}%`}
          sub="Of total income saved"
          icon={PiggyBank}
          color="purple"
        />
      </div>

      {/* Charts Row */}
      <div className="charts-grid">
        {/* Balance Trend Chart */}
        <div className="chart-card" style={{ gridColumn: 'span 2' }}>
          <div className="card-header">
            <div>
              <div className="card-title">Balance Trend</div>
              <div className="card-subtitle">Income vs Expenses over time</div>
            </div>
            <div className="tab-bar">
              {['area', 'bar'].map(t => (
                <button
                  key={t}
                  className={`tab-btn ${chartTab === t ? 'active' : ''}`}
                  onClick={() => setChartTab(t)}
                >
                  {t === 'area' ? 'Area' : 'Bar'}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            {chartTab === 'area' ? (
              <AreaChart data={monthlyTrend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gBalance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
                <Area type="monotone" dataKey="income" name="Income" stroke="#10b981" strokeWidth={2} fill="url(#gIncome)" />
                <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#ef4444" strokeWidth={2} fill="url(#gExpense)" />
                <Area type="monotone" dataKey="balance" name="Balance" stroke="#6366f1" strokeWidth={2} fill="url(#gBalance)" />
              </AreaChart>
            ) : (
              <BarChart data={monthlyTrend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
                <Bar dataKey="income" name="Income" fill="#10b981" radius={[4,4,0,0]} />
                <Bar dataKey="expenses" name="Expenses" fill="#ef4444" radius={[4,4,0,0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Spending Breakdown Pie */}
        <div className="chart-card">
          <div className="card-header">
            <div>
              <div className="card-title">Spending Breakdown</div>
              <div className="card-subtitle">By category</div>
            </div>
          </div>
          {categoryPieData.length === 0 ? (
            <div className="empty-state" style={{ padding: 40 }}>
              <div className="empty-state-icon">📊</div>
              <div className="empty-state-title">No data</div>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={categoryPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  dataKey="value"
                  paddingAngle={3}
                >
                  {categoryPieData.map((entry, i) => (
                    <Cell
                      key={entry.name}
                      fill={CATEGORY_COLORS[entry.name] || '#6366f1'}
                      stroke="none"
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(v) => [fmtFull(v), '']}
                  contentStyle={{
                    background: 'var(--bg-card)', border: '1px solid var(--border)',
                    borderRadius: 10, fontSize: 13
                  }}
                />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: 12 }}
                  formatter={(value) => <span style={{ color: 'var(--text-secondary)' }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Savings Rate + Top Categories */}
        <div className="chart-card">
          <div className="card-header">
            <div>
              <div className="card-title">Top Spending</div>
              <div className="card-subtitle">Categories ranked by spend</div>
            </div>
          </div>
          <div>
            {Object.entries(stats.catSpend)
              .sort((a, b) => b[1] - a[1])
              .slice(0, 5)
              .map(([cat, amt]) => {
                const max = Object.values(stats.catSpend).reduce((a, b) => Math.max(a, b), 1);
                const pct = Math.round((amt / max) * 100);
                const color = CATEGORY_COLORS[cat] || '#6366f1';
                return (
                  <div key={cat} style={{ marginBottom: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
                        <span>{CATEGORY_ICONS[cat]}</span>
                        <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{cat}</span>
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>
                        {fmt(amt)}
                      </span>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${pct}%`, background: color }}
                      />
                    </div>
                  </div>
                );
              })
            }
          </div>
        </div>
      </div>

      {/* Bottom row: recent transactions */}
      <div className="charts-grid" style={{ gridTemplateColumns: '1fr' }}>
        <RecentTransactions
          transactions={[...transactions].sort((a,b) => new Date(b.date) - new Date(a.date))}
          onViewAll={() => setActivePage('transactions')}
        />
      </div>
    </div>
  );
}
