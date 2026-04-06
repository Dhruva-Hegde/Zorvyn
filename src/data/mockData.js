// ─── Mock Transactions ────────────────────────────────────────────────────────
export const CATEGORIES = [
  'Food & Dining',
  'Transport',
  'Shopping',
  'Entertainment',
  'Health',
  'Utilities',
  'Education',
  'Housing',
  'Salary',
  'Freelance',
  'Investment',
  'Other',
];

export const CATEGORY_COLORS = {
  'Food & Dining': '#f97316',
  Transport: '#06b6d4',
  Shopping: '#ec4899',
  Entertainment: '#8b5cf6',
  Health: '#10b981',
  Utilities: '#f59e0b',
  Education: '#a855f7',
  Housing: '#ef4444',
  Salary: '#6366f1',
  Freelance: '#3b82f6',
  Investment: '#10b981',
  Other: '#64748b',
};

export const CATEGORY_CSS = {
  'Food & Dining': 'cat-food',
  Transport: 'cat-transport',
  Shopping: 'cat-shopping',
  Entertainment: 'cat-entertainment',
  Health: 'cat-health',
  Utilities: 'cat-utilities',
  Education: 'cat-education',
  Housing: 'cat-housing',
  Salary: 'cat-salary',
  Freelance: 'cat-freelance',
  Investment: 'cat-investment',
  Other: 'cat-other',
};

export const CATEGORY_ICONS = {
  'Food & Dining': '🍽️',
  Transport: '🚗',
  Shopping: '🛍️',
  Entertainment: '🎬',
  Health: '💊',
  Utilities: '⚡',
  Education: '📚',
  Housing: '🏠',
  Salary: '💼',
  Freelance: '💻',
  Investment: '📈',
  Other: '💰',
};

let _id = 1;
const mkId = () => `txn_${String(_id++).padStart(4, '0')}`;

function makeDate(y, m, d) {
  return new Date(y, m - 1, d).toISOString().split('T')[0];
}

export const INITIAL_TRANSACTIONS = [
  // ── January 2026 ────────────────────────────────────────────
  { id: mkId(), date: makeDate(2026,1,3),  description: 'Monthly Salary',         category: 'Salary',       type: 'income',  amount: 85000 },
  { id: mkId(), date: makeDate(2026,1,5),  description: 'Apartment Rent',          category: 'Housing',      type: 'expense', amount: 22000 },
  { id: mkId(), date: makeDate(2026,1,7),  description: 'Swiggy Order',            category: 'Food & Dining',type: 'expense', amount: 480  },
  { id: mkId(), date: makeDate(2026,1,9),  description: 'Electricity Bill',        category: 'Utilities',    type: 'expense', amount: 1850 },
  { id: mkId(), date: makeDate(2026,1,10), description: 'Freelance Project A',     category: 'Freelance',    type: 'income',  amount: 18000 },
  { id: mkId(), date: makeDate(2026,1,11), description: 'Zomato Delivery',         category: 'Food & Dining',type: 'expense', amount: 620  },
  { id: mkId(), date: makeDate(2026,1,12), description: 'Uber Ride',               category: 'Transport',    type: 'expense', amount: 340  },
  { id: mkId(), date: makeDate(2026,1,14), description: 'Amazon Shopping',         category: 'Shopping',     type: 'expense', amount: 3200 },
  { id: mkId(), date: makeDate(2026,1,15), description: 'Netflix Subscription',    category: 'Entertainment',type: 'expense', amount: 649  },
  { id: mkId(), date: makeDate(2026,1,16), description: 'Medicine Purchase',       category: 'Health',       type: 'expense', amount: 780  },
  { id: mkId(), date: makeDate(2026,1,18), description: 'Mutual Fund SIP',         category: 'Investment',   type: 'expense', amount: 5000 },
  { id: mkId(), date: makeDate(2026,1,20), description: 'Grocery Store',           category: 'Food & Dining',type: 'expense', amount: 2400 },
  { id: mkId(), date: makeDate(2026,1,22), description: 'Ola Auto',                category: 'Transport',    type: 'expense', amount: 180  },
  { id: mkId(), date: makeDate(2026,1,25), description: 'Internet Bill',           category: 'Utilities',    type: 'expense', amount: 999  },
  { id: mkId(), date: makeDate(2026,1,28), description: 'Movie Tickets',           category: 'Entertainment',type: 'expense', amount: 850  },

  // ── February 2026 ────────────────────────────────────────────
  { id: mkId(), date: makeDate(2026,2,3),  description: 'Monthly Salary',         category: 'Salary',       type: 'income',  amount: 85000 },
  { id: mkId(), date: makeDate(2026,2,5),  description: 'Apartment Rent',         category: 'Housing',      type: 'expense', amount: 22000 },
  { id: mkId(), date: makeDate(2026,2,6),  description: 'Blinkit Groceries',      category: 'Food & Dining',type: 'expense', amount: 1850 },
  { id: mkId(), date: makeDate(2026,2,8),  description: 'Rapido Ride',            category: 'Transport',    type: 'expense', amount: 95   },
  { id: mkId(), date: makeDate(2026,2,10), description: 'Freelance Project B',    category: 'Freelance',    type: 'income',  amount: 22000 },
  { id: mkId(), date: makeDate(2026,2,12), description: 'Coursera Course',        category: 'Education',    type: 'expense', amount: 4999 },
  { id: mkId(), date: makeDate(2026,2,14), description: 'Valentine\'s Dinner',   category: 'Food & Dining',type: 'expense', amount: 3200 },
  { id: mkId(), date: makeDate(2026,2,15), description: 'Spotify Premium',        category: 'Entertainment',type: 'expense', amount: 119  },
  { id: mkId(), date: makeDate(2026,2,18), description: 'Mutual Fund SIP',        category: 'Investment',   type: 'expense', amount: 5000 },
  { id: mkId(), date: makeDate(2026,2,19), description: 'Gym Membership',         category: 'Health',       type: 'expense', amount: 1800 },
  { id: mkId(), date: makeDate(2026,2,21), description: 'Flipkart Purchase',      category: 'Shopping',     type: 'expense', amount: 5400 },
  { id: mkId(), date: makeDate(2026,2,23), description: 'Gas Bill',               category: 'Utilities',    type: 'expense', amount: 620  },
  { id: mkId(), date: makeDate(2026,2,26), description: 'Dividend Income',        category: 'Investment',   type: 'income',  amount: 2800 },
  { id: mkId(), date: makeDate(2026,2,27), description: 'Book Purchase',          category: 'Education',    type: 'expense', amount: 680  },

  // ── March 2026 ────────────────────────────────────────────
  { id: mkId(), date: makeDate(2026,3,3),  description: 'Monthly Salary',         category: 'Salary',       type: 'income',  amount: 85000 },
  { id: mkId(), date: makeDate(2026,3,4),  description: 'Apartment Rent',         category: 'Housing',      type: 'expense', amount: 22000 },
  { id: mkId(), date: makeDate(2026,3,6),  description: 'Zomato Order',           category: 'Food & Dining',type: 'expense', amount: 890  },
  { id: mkId(), date: makeDate(2026,3,7),  description: 'Uber Pool',              category: 'Transport',    type: 'expense', amount: 220  },
  { id: mkId(), date: makeDate(2026,3,9),  description: 'Freelance Project C',    category: 'Freelance',    type: 'income',  amount: 15000 },
  { id: mkId(), date: makeDate(2026,3,10), description: 'Doctor Consultation',    category: 'Health',       type: 'expense', amount: 600  },
  { id: mkId(), date: makeDate(2026,3,12), description: 'Amazon Prime',           category: 'Entertainment',type: 'expense', amount: 299  },
  { id: mkId(), date: makeDate(2026,3,14), description: 'Water Bill',             category: 'Utilities',    type: 'expense', amount: 420  },
  { id: mkId(), date: makeDate(2026,3,15), description: 'Mutual Fund SIP',        category: 'Investment',   type: 'expense', amount: 5000 },
  { id: mkId(), date: makeDate(2026,3,17), description: 'Myntra Shopping',        category: 'Shopping',     type: 'expense', amount: 4200 },
  { id: mkId(), date: makeDate(2026,3,19), description: 'Metro Card Recharge',    category: 'Transport',    type: 'expense', amount: 500  },
  { id: mkId(), date: makeDate(2026,3,20), description: 'Grocery Store',          category: 'Food & Dining',type: 'expense', amount: 3100 },
  { id: mkId(), date: makeDate(2026,3,22), description: 'Online Course',          category: 'Education',    type: 'expense', amount: 2500 },
  { id: mkId(), date: makeDate(2026,3,25), description: 'Concert Tickets',        category: 'Entertainment',type: 'expense', amount: 2400 },
  { id: mkId(), date: makeDate(2026,3,28), description: 'Electricity Bill',       category: 'Utilities',    type: 'expense', amount: 2100 },
  { id: mkId(), date: makeDate(2026,3,30), description: 'Dividend Income',        category: 'Investment',   type: 'income',  amount: 3200 },

  // ── April 2026 (partial) ────────────────────────────────────
  { id: mkId(), date: makeDate(2026,4,1),  description: 'Monthly Salary',         category: 'Salary',       type: 'income',  amount: 85000 },
  { id: mkId(), date: makeDate(2026,4,2),  description: 'Apartment Rent',         category: 'Housing',      type: 'expense', amount: 22000 },
  { id: mkId(), date: makeDate(2026,4,3),  description: 'Swiggy Breakfast',       category: 'Food & Dining',type: 'expense', amount: 245  },
  { id: mkId(), date: makeDate(2026,4,4),  description: 'Freelance Project D',    category: 'Freelance',    type: 'income',  amount: 28000 },
  { id: mkId(), date: makeDate(2026,4,5),  description: 'Amazon Shopping',        category: 'Shopping',     type: 'expense', amount: 6800 },
  { id: mkId(), date: makeDate(2026,4,6),  description: 'Mutual Fund SIP',        category: 'Investment',   type: 'expense', amount: 5000 },
];

// ─── Monthly Trend Data ────────────────────────────────────────────────────────
export const MONTHLY_TREND = [
  { month: 'Oct', income: 85000, expenses: 42000, balance: 43000 },
  { month: 'Nov', income: 95000, expenses: 48000, balance: 47000 },
  { month: 'Dec', income: 98000, expenses: 62000, balance: 36000 },
  { month: 'Jan', income: 103000, expenses: 38596, balance: 64404 },
  { month: 'Feb', income: 109800, expenses: 49485, balance: 60315 },
  { month: 'Mar', income: 103200, expenses: 44030, balance: 59170 },
];
