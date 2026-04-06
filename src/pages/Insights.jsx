import { useApp } from '../context/AppContext';
import {
  TrendingUp, TrendingDown, Award, Target, PiggyBank,
  AlertTriangle, CheckCircle, BarChart3, Calendar
} from 'lucide-react';
import {
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis,
  Radar, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell
} from 'recharts';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../data/mockData';

function fmt(n) {
  if (n >= 100000) return `₹${(n / 100000).toFixed(2)}L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(1)}K`;
  return `₹${n.toLocaleString('en-IN')}`;
}

function InsightCard({ icon: Icon, iconBg, iconColor, title, value, desc, badge, badgeColor }) {
  return (
    <div className="insight-card">
      <div className="insight-header">
        <div className="insight-icon" style={{ background: iconBg, color: iconColor }}>
          <Icon size={18} />
        </div>
        <div className="insight-title">{title}</div>
      </div>
      <div className="insight-value">{value}</div>
      {desc && <div className="insight-desc">{desc}</div>}
      {badge && (
        <div style={{
          display: 'inline-block', marginTop: 8,
          padding: '2px 10px', borderRadius: 20,
          background: `${badgeColor}20`, color: badgeColor,
          fontSize: 11, fontWeight: 700
        }}>
          {badge}
        </div>
      )}
    </div>
  );
}

export default function Insights() {
  const { stats, monthlyTrend, transactions } = useApp();

  // Monthly comparison
  const lastTwo = monthlyTrend.slice(-2);
  const currMonth = lastTwo[1] || { income: 0, expenses: 0 };
  const prevMonth = lastTwo[0] || { income: 0, expenses: 0 };
  const expDiff = currMonth.expenses - prevMonth.expenses;
  const expDiffPct = prevMonth.expenses > 0 ? ((expDiff / prevMonth.expenses) * 100).toFixed(1) : 0;

  // Day of week spending
  const dayMap = { 0:'Sun', 1:'Mon', 2:'Tue', 3:'Wed', 4:'Thu', 5:'Fri', 6:'Sat' };
  const daySpend = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    const d = new Date(t.date).getDay();
    daySpend[d] = (daySpend[d] || 0) + t.amount;
  });
  const dayData = Object.entries(daySpend)
    .map(([d, amt]) => ({ day: dayMap[d], amount: amt }))
    .sort((a, b) => ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(a.day) - ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(b.day));

  // Savings health
  const savingsHealth =
    stats.savingsRate >= 30 ? { label: 'Excellent', color: '#10b981', icon: CheckCircle } :
    stats.savingsRate >= 15 ? { label: 'Good', color: '#6366f1', icon: TrendingUp } :
    stats.savingsRate >= 5  ? { label: 'Fair', color: '#f59e0b', icon: AlertTriangle } :
    { label: 'Poor', color: '#ef4444', icon: TrendingDown };

  // Category radar data (as % of total spend)
  const topCatsForRadar = Object.entries(stats.catSpend)
    .sort((a,b)=>b[1]-a[1]).slice(0,6)
    .map(([name, value]) => ({
      subject: name.split(' ')[0],
      value: Math.round((value / stats.totalExpenses) * 100)
    }));

  // Monthly category breakdown for the most recent month
  const now = new Date();
  const txnsThisMonth = transactions.filter(t => {
    const d = new Date(t.date);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
  const thisMonthByCategory = {};
  txnsThisMonth.filter(t => t.type === 'expense').forEach(t => {
    thisMonthByCategory[t.category] = (thisMonthByCategory[t.category] || 0) + t.amount;
  });
  const catBarData = Object.entries(thisMonthByCategory)
    .sort((a,b)=>b[1]-a[1]).slice(0,8)
    .map(([name, value]) => ({ name: name.split(' & ')[0].split(' ')[0], fullName: name, value }));

  const SavingsIcon = savingsHealth.icon;

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-title">Financial Insights</div>
          <div className="section-subtitle">Smart observations & patterns from your data</div>
        </div>
      </div>

      {/* Key Insight Cards */}
      <div className="insights-grid">
        <InsightCard
          icon={Award}
          iconBg="var(--red-light)"
          iconColor="var(--red)"
          title="Highest Spending Category"
          value={stats.topCategory[0]}
          desc={`Total: ${fmt(stats.topCategory[1])} all time`}
          badge={`${CATEGORY_ICONS[stats.topCategory[0]]} Top Spender`}
          badgeColor="var(--red)"
        />
        <InsightCard
          icon={SavingsIcon}
          iconBg={`${savingsHealth.color}20`}
          iconColor={savingsHealth.color}
          title="Savings Health Score"
          value={`${stats.savingsRate}%`}
          desc="Percentage of income saved"
          badge={savingsHealth.label}
          badgeColor={savingsHealth.color}
        />
        <InsightCard
          icon={Calendar}
          iconBg="var(--amber-light)"
          iconColor="var(--amber)"
          title="Monthly Comparison"
          value={fmt(Math.abs(expDiff))}
          desc={`Expenses ${expDiff >= 0 ? 'up' : 'down'} vs last month (${Math.abs(expDiffPct)}%)`}
          badge={expDiff >= 0 ? '📈 Increased Spend' : '📉 Reduced Spend'}
          badgeColor={expDiff >= 0 ? 'var(--red)' : 'var(--green)'}
        />
        <InsightCard
          icon={Target}
          iconBg="var(--accent-light)"
          iconColor="var(--accent)"
          title="Total Transactions"
          value={transactions.length}
          desc={`${transactions.filter(t=>t.type==='income').length} income · ${transactions.filter(t=>t.type==='expense').length} expense`}
          badge="📊 Activity"
          badgeColor="var(--accent)"
        />
        <InsightCard
          icon={PiggyBank}
          iconBg="var(--green-light)"
          iconColor="var(--green)"
          title="Net Balance"
          value={fmt(stats.balance)}
          desc="Total income minus all expenses"
          badge={stats.balance >= 0 ? '✅ Positive' : '❌ Negative'}
          badgeColor={stats.balance >= 0 ? 'var(--green)' : 'var(--red)'}
        />
        <InsightCard
          icon={BarChart3}
          iconBg="var(--purple-light)"
          iconColor="var(--purple)"
          title="Avg Monthly Spend"
          value={fmt(monthlyTrend.length ? Math.round(monthlyTrend.reduce((s,m)=>s+m.expenses,0)/monthlyTrend.length) : 0)}
          desc="Average across tracked months"
          badge="📆 Monthly Avg"
          badgeColor="var(--purple)"
        />
      </div>

      {/* Charts Row */}
      <div className="charts-grid">
        {/* This month by category bar */}
        <div className="chart-card">
          <div className="card-header">
            <div>
              <div className="card-title">This Month by Category</div>
              <div className="card-subtitle">Expense breakdown for {now.toLocaleString('default', { month: 'long' })}</div>
            </div>
          </div>
          {catBarData.length === 0 ? (
            <div className="empty-state" style={{ padding: 40 }}>
              <div className="empty-state-icon">📊</div>
              <div className="empty-state-title">No data this month</div>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={catBarData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  formatter={(v, _, p) => [`₹${v.toLocaleString('en-IN')}`, p.payload.fullName]}
                  contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 13 }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {catBarData.map(entry => (
                    <Cell key={entry.fullName} fill={CATEGORY_COLORS[entry.fullName] || '#6366f1'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Radar / Spending Pattern */}
        <div className="chart-card">
          <div className="card-header">
            <div>
              <div className="card-title">Spending Pattern</div>
              <div className="card-subtitle">Category distribution (% of total)</div>
            </div>
          </div>
          {topCatsForRadar.length === 0 ? (
            <div className="empty-state" style={{ padding: 40 }}>
              <div className="empty-state-icon">📡</div>
              <div className="empty-state-title">No data</div>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <RadarChart data={topCatsForRadar}>
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                <Radar
                  name="Spending %"
                  dataKey="value"
                  stroke="#6366f1"
                  fill="#6366f1"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Tooltip
                  formatter={v => [`${v}%`, 'Spending Share']}
                  contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 13 }}
                />
              </RadarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Day of week spending */}
        <div className="chart-card" style={{ gridColumn: 'span 2' }}>
          <div className="card-header">
            <div>
              <div className="card-title">Spending by Day of Week</div>
              <div className="card-subtitle">When do you spend the most?</div>
            </div>
          </div>
          {dayData.length === 0 ? (
            <div className="empty-state" style={{ padding: 40 }}>
              <div className="empty-state-icon">📅</div>
              <div className="empty-state-title">No data</div>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={dayData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                <XAxis dataKey="day" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  formatter={v => [`₹${v.toLocaleString('en-IN')}`, 'Total Spend']}
                  contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 13 }}
                />
                <Bar dataKey="amount" name="Spend" fill="#8b5cf6" radius={[6, 6, 0, 0]}>
                  {dayData.map((entry, i) => {
                    const maxAmt = Math.max(...dayData.map(d => d.amount));
                    return <Cell key={i} fill={entry.amount === maxAmt ? '#6366f1' : '#8b5cf680'} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8, textAlign: 'center' }}>
            Highlighted bar = highest spending day
          </p>
        </div>
      </div>

      {/* Monthly comparison table */}
      <div className="card" style={{ marginTop: 0 }}>
        <div className="card-header">
          <div>
            <div className="card-title">Monthly Summary</div>
            <div className="card-subtitle">Income, expenses & net by month</div>
          </div>
        </div>
        <div className="table-wrapper" style={{ border: 'none' }}>
          <table>
            <thead>
              <tr>
                <th>Month</th>
                <th>Income</th>
                <th>Expenses</th>
                <th>Net</th>
                <th>Savings Rate</th>
              </tr>
            </thead>
            <tbody>
              {monthlyTrend.map((m, i) => {
                const net = m.income - m.expenses;
                const rate = m.income > 0 ? Math.round((net / m.income) * 100) : 0;
                return (
                  <tr key={i}>
                    <td style={{ fontWeight: 600 }}>{m.month} 2026</td>
                    <td className="amount-positive">+{fmt(m.income)}</td>
                    <td className="amount-negative">-{fmt(m.expenses)}</td>
                    <td className={net >= 0 ? 'amount-positive' : 'amount-negative'}>
                      {net >= 0 ? '+' : ''}{fmt(net)}
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div className="progress-bar" style={{ flex: 1, margin: 0 }}>
                          <div
                            className="progress-fill"
                            style={{
                              width: `${Math.max(0, Math.min(100, rate))}%`,
                              background: rate >= 30 ? 'var(--green)' : rate >= 10 ? 'var(--amber)' : 'var(--red)'
                            }}
                          />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', width: 35, textAlign: 'right' }}>
                          {rate}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
