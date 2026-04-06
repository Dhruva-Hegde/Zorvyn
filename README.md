# 💹 FinDash — Finance Dashboard

A modern, interactive personal finance dashboard built for the **Zorvyn Frontend Developer Intern Assignment**. Designed to track financial activity, visualize spending patterns, and simulate role-based access — all on the frontend with mock data.

---

## ✨ Live Preview

Run locally with:
```bash
npm install
npm run dev
```
Then open **http://localhost:5173**

---

## 🗂 Project Structure

```
src/
├── context/
│   └── AppContext.jsx       # Global state (useReducer + Context API)
├── data/
│   └── mockData.js          # 51 mock transactions + chart seeds
├── components/
│   ├── Sidebar.jsx          # Navigation sidebar
│   ├── Header.jsx           # Top bar (role switcher, theme toggle, export)
│   ├── TransactionModal.jsx # Add/Edit transaction modal
│   └── ToastContainer.jsx   # Notification toasts
├── pages/
│   ├── Dashboard.jsx        # Overview: summary cards + charts
│   ├── Transactions.jsx     # Table: search/filter/sort/paginate
│   ├── Insights.jsx         # Observations + radar/bar charts
│   └── Analytics.jsx        # Deep dive: cumulative + composed charts
├── App.jsx                  # Root layout and routing
├── main.jsx                 # Entry point
└── index.css                # Design system (CSS custom properties)
```

---

## 🚀 Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 + Vite |
| Charts | Recharts |
| Icons | Lucide React |
| Styling | Vanilla CSS (custom design system) |
| State | React Context API + useReducer |
| Persistence | localStorage |

---

## 📋 Features

### 1. Dashboard Overview
- **4 Summary cards**: Total Balance, Income, Expenses, Savings Rate — with color-coded trend indicators
- **Balance Trend chart**: Switchable Area / Bar chart (Income vs Expenses over 6 months)
- **Spending Breakdown**: Donut/Pie chart by category
- **Top Categories**: Ranked progress bars
- **Recent Transactions**: Quick-glance list of latest activity

### 2. Transactions
- **51 mock transactions** spanning Jan–Apr 2026 with realistic Indian finance data
- **Search**: Full-text across description & category
- **Filter**: By type (income/expense) and category
- **Sort**: Click any column header (date, description, amount) — ascending or descending
- **Pagination**: 10 / 20 / 50 rows per page
- **Admin actions**: Add, Edit, Delete (gated by role)
- **CSV Export**: Properly quoted values — no `####` in Excel

### 3. Role-Based UI (Frontend Simulated)
- **Admin**: Full CRUD access (Add / Edit / Delete transactions) with an orange `ADMIN` badge
- **Viewer**: Read-only mode — action buttons hidden
- **Switch roles** via the dropdown in the header — persisted across refreshes via localStorage

### 4. Insights
- **Highest spending category** with total
- **Savings Health Score** (Excellent / Good / Fair / Poor)
- **Monthly Comparison**: Expense delta vs last month
- **This Month by Category**: Bar chart
- **Spending Pattern**: Radar chart (% share per category)
- **Spending by Day of Week**: When do you spend most?
- **Monthly Summary Table**: Income, Expenses, Net, Savings Rate with progress bars

### 5. Analytics
- **KPI cards**: Expense Ratio, Avg Income/Month, Avg Spend/Month, Best Month
- **Composed Chart**: Income bars + Expense bars + Cumulative Balance line
- **Monthly Net Savings**: Area chart

### 6. State Management
Managed with `React Context API + useReducer`:
- Transactions list (add / edit / delete)
- Filters (search, type, category, sort, pagination)
- Selected role
- Theme preference
- All state is **persisted to localStorage** automatically

---

## 🎨 Design

- **Dark mode by default** (system-level CSS custom properties)
- **Light mode toggle** in the header
- Curated color palette: Indigo/Violet accent, Emerald for income, Red for expenses
- Google Fonts: **Inter** typeface
- Smooth micro-animations on cards and buttons
- Fully **responsive**: Desktop sidebar → hidden on mobile with hamburger menu

---

## ⚙️ Optional Enhancements Implemented

| Enhancement | Status |
|---|---|
| Dark mode | ✅ Default dark + toggle |
| Local storage persistence | ✅ Transactions, role, theme |
| Animations / transitions | ✅ Cards, progress bars, modals |
| Export functionality (CSV) | ✅ Properly escaped dates |
| Advanced filtering & sorting | ✅ Multi-column, direction toggle |

---

## 🧠 Approach

I focused on **data-first design** — the mock data was built to be realistic (Indian Rupee transactions, real-world categories, salary + freelance income patterns) so all derived insights are meaningful. The state shape was designed upfront so computed values (filtered list, stats, pie data, monthly trend) are derived in-context from a single source of truth, avoiding stale data issues.

Role-based UI is simulated purely on the frontend using a dropdown that updates context state — no backend needed. The distinction is enforced through conditional rendering of admin-only controls.

---

## 📦 Setup

```bash
# Clone or unzip the project
cd Zorvyn

# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

---

*Built by Dhruva Hegde — Zorvyn Frontend Developer Intern Assignment, April 2026*
