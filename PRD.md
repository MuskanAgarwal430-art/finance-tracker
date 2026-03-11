# Product Requirements Document (PRD)
## Simple Personal Finance Tracker

**Version:** 1.0
**Date:** 2026-03-11
**Status:** Draft

---

## 1. Overview

A simple, single-user personal finance tracker that allows users to log income and expenses, categorize them, and view a summary of their financial activity. No login, no bank integrations — just a clean, fast tool to track money in and out.

---

## 2. Goals

- Make it easy to log daily transactions in under 10 seconds
- Give a clear snapshot of income vs. expenses
- Keep the UI minimal and distraction-free
- Persist data locally so nothing is lost on refresh

---

## 3. Non-Goals

- User authentication or multi-user support
- Bank / API integrations
- Budgets, savings goals, or financial planning
- Recurring transactions
- Multi-currency support
- Mobile app

---

## 4. Tech Stack

| Layer      | Choice         | Reason                                           |
|------------|----------------|--------------------------------------------------|
| Frontend   | React          | Component-based, easy state management           |
| Styling    | Tailwind CSS   | Utility-first, fast to build clean UIs           |
| Backend    | FastAPI        | Lightweight Python API, minimal boilerplate      |
| Database   | SQLite         | File-based, no server setup, persistent storage  |
| ORM        | SQLModel       | Simple models, works great with FastAPI + SQLite |
| Build Tool | Vite           | Fast dev server, minimal config                  |

---

## 5. Features

### 5.1 Add Transaction
- Fields: **Amount**, **Type** (Income / Expense), **Category**, **Date**, **Note** (optional)
- Submit via a simple form
- Validation: amount must be a positive number, category and type are required

### 5.2 Transaction List
- Display all transactions in reverse-chronological order
- Each row shows: date, category, type badge, note, amount
- Delete button per transaction (with a simple confirmation)

### 5.3 Dashboard Summary
- **Total Income** — sum of all income entries
- **Total Expenses** — sum of all expense entries
- **Net Balance** — income minus expenses (color-coded: green if positive, red if negative)
- **Breakdown by Category** — a simple table showing spend/earn per category

### 5.4 Filtering
- Filter transaction list by **month** using a dropdown (e.g. "March 2026")
- Summary cards update to reflect the filtered period

---

## 6. Categories

Fixed list — no user-defined categories in v1:

**Income:** Salary, Freelance, Investment, Gift, Other Income
**Expense:** Food, Rent, Transport, Utilities, Entertainment, Health, Shopping, Other Expense

---

## 7. Data Model

**SQLite table: `transactions`**

| Column     | Type    | Constraints              |
|------------|---------|--------------------------|
| id         | INTEGER | Primary key, autoincrement |
| type       | TEXT    | "income" or "expense"    |
| amount     | REAL    | > 0                      |
| category   | TEXT    | Not null                 |
| date       | TEXT    | ISO format (YYYY-MM-DD)  |
| note       | TEXT    | Nullable                 |

Stored in a local file `finance.db` in the backend directory.

---

## 8. UI Layout

```
┌─────────────────────────────────────────┐
│  Simple Finance Tracker                 │
├──────────────┬──────────────────────────┤
│  Add Form    │  Summary Cards           │
│              │  [Income] [Expense] [Net]│
│              ├──────────────────────────┤
│              │  Category Breakdown      │
├──────────────┴──────────────────────────┤
│  [Filter by Month ▼]                    │
│  Transaction List                       │
│  date | category | type | note | amount │
└─────────────────────────────────────────┘
```

---

## 9. Acceptance Criteria

| # | Criteria |
|---|----------|
| 1 | User can add an income or expense transaction |
| 2 | Transaction appears in the list immediately after adding |
| 3 | User can delete a transaction |
| 4 | Summary cards reflect correct totals |
| 5 | Filtering by month updates the list and summary |
| 6 | Data persists after page refresh and server restart |
| 7 | App works without internet connection (local SQLite file) |

---

## 10. Out of Scope (Future Versions)

- Export to CSV
- Dark mode
- Charts / graphs
- Edit transaction (v1 only supports delete + re-add)
- Tags or custom categories
