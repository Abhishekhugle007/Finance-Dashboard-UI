# FinanceOS — Finance Dashboard UI

> **Frontend Developer Intern Assignment Submission**

A clean, interactive personal finance dashboard built with **React.js + JavaScript**. Tracks income, expenses, and spending patterns with real-time charts, filterable transactions, smart insights, and role-based UI — all in a polished dark-luxury theme.

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 16
- npm ≥ 8

### Installation

```bash
# 1. Clone or unzip the project
cd finance-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app opens at **http://localhost:3000**

### Build for production
```bash
npm run build
```

---

## 📁 Project Structure

```
src/
├── data/
│   └── mockData.js            # 40 realistic transactions + monthly/trend data
├── utils/
│   ├── theme.js               # Palette (P) + CATS config (colors & icons)
│   └── format.js              # fmt(), fmtD(), pct() helpers
├── context/
│   └── AppContext.js          # React Context + useReducer (ADD/EDIT/DELETE)
├── hooks/
│   └── useTransactionStats.js # Derived metrics via useMemo
├── components/
│   ├── Sidebar.js             # Navigation + role switcher
│   ├── SummaryCard.js         # Stat card with hover animation
│   ├── ChartTooltip.js        # Custom Recharts tooltip
│   ├── BalanceTrendChart.js   # 6-month area chart
│   ├── SpendingPieChart.js    # Donut chart + legend
│   ├── MonthlyBarChart.js     # Income vs expense bar chart
│   ├── TransactionRow.js      # Table row with admin edit/delete
│   └── TransactionModal.js    # Add/edit form with validation
├── views/
│   ├── DashboardView.js       # Overview: cards + charts
│   ├── TransactionsView.js    # CRUD table: filter, sort, search, export
│   └── InsightsView.js        # KPIs, observations, category bars
├── App.js                     # Root shell: layout, topbar, mobile drawer
├── App.css                    # App-level overrides
└── index.css                  # Global reset, fonts, animations, responsive
```

---

## ✅ Features & Requirements Coverage

### 1. Dashboard Overview
- **3 summary cards** — Total Balance, Monthly Income, Monthly Expenses with % change vs prior month
- **Balance Trend** (AreaChart) — 6-month cumulative net balance
- **Spending Breakdown** (PieChart) — top 7 expense categories with % labels

### 2. Transactions Section
- 40 pre-loaded realistic INR transactions (Jan–Jun 2025)
- **Live search** by description
- **Filter** by type (Income / Expense) and Category
- **Sort** by date (newest/oldest) or amount (high/low)
- **Export to CSV** — downloads filtered records
- **Empty state** — friendly message when no results match

### 3. Role-Based UI (Simulated RBAC)
| Feature         | Viewer | Admin |
|-----------------|--------|-------|
| View dashboard  | ✅     | ✅    |
| View transactions | ✅   | ✅    |
| View insights   | ✅     | ✅    |
| Add transaction | ❌     | ✅    |
| Edit transaction | ❌    | ✅    |
| Delete transaction | ❌  | ✅    |

Switch roles using the **Viewer / Admin toggle** in the sidebar. Role badge persists in the top bar.

### 4. Insights Section
- **KPI tiles** — Top category, savings rate, largest expense, monthly savings comparison
- **Monthly bar chart** — Income vs expenses side-by-side (6 months)
- **4 auto-generated observations** — savings rate health, top category analysis, month-over-month change, EMI health check
- **Category progress bars** — ranked spending visualization

### 5. State Management
| State              | Approach           |
|--------------------|--------------------|
| Transactions list  | `useReducer` with ADD / EDIT / DELETE actions |
| Filters, sort, search | Local `useState` per view |
| Selected role      | `useState` in Context, shared globally |
| Active view        | `useState` in Context |
| Derived metrics    | `useMemo` in custom hook |

### 6. UI / UX
- **Responsive** — sidebar collapses to slide-in drawer on mobile (≤768px)
- **Hover states** on cards, rows, and buttons
- **Page transitions** — fade-in animation when switching views
- **Custom Recharts tooltips** with INR formatting
- **Form validation** in the add/edit modal
- **Consistent dark-luxury design system** via centralized `P` palette

---

## 🎨 Design Decisions

**Aesthetic direction**: Dark luxury fintech — Bloomberg Terminal density with a warmer gold accent system.

**Color system**: All colors defined once in `src/utils/theme.js` as the `P` object. Changing the theme is a single-file edit.

**Typography**:
- **Syne** — bold brand/heading moments
- **DM Sans** — body text and UI labels
- **Courier New (monospace)** — all currency values for visual hierarchy

**No CSS framework**: All styles are inline objects or a single `index.css`. Zero class-name ambiguity, no Tailwind purge config, no build-time dependencies.

---

## 📦 Dependencies

| Package        | Purpose                     |
|----------------|-----------------------------|
| `react`        | UI framework                |
| `react-dom`    | DOM rendering               |
| `recharts`     | AreaChart, PieChart, BarChart |
| `lucide-react` | All icons                   |

No routing library (view switching via Context state). No CSS framework. No external data fetching.

---

## 🔮 What I'd Add With More Time

- **LocalStorage persistence** — transactions survive page refresh
- **Date range picker** — filter transactions between custom dates
- **Budget planner** — set monthly limits per category
- **Framer Motion** — smoother page/card entrance animations
- **Unit tests** — Jest + React Testing Library for reducer and hooks
- **Mock API layer** — MSW (Mock Service Worker) to simulate network calls
- **Dark/light toggle** — the palette object already supports it
