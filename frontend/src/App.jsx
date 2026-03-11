import { useState, useEffect, useCallback } from "react";
import AddTransactionForm from "./components/AddTransactionForm";
import TransactionList from "./components/TransactionList";
import SummaryCards from "./components/SummaryCards";
import CategoryBreakdown from "./components/CategoryBreakdown";
import { fetchTransactions, fetchSummary } from "./api";

function getMonthOptions(transactions) {
  const months = new Set(transactions.map((t) => t.date.slice(0, 7)));
  return Array.from(months).sort((a, b) => b.localeCompare(a));
}

function formatMonth(ym) {
  const [year, month] = ym.split("-");
  return new Date(year, month - 1).toLocaleString("default", { month: "long", year: "numeric" });
}

export default function App() {
  const [allTransactions, setAllTransactions] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ total_income: 0, total_expense: 0, net_balance: 0, breakdown: {} });
  const [selectedMonth, setSelectedMonth] = useState("");

  const reload = useCallback(async (month = "") => {
    const [txns, sum] = await Promise.all([
      fetchTransactions(month || null),
      fetchSummary(month || null),
    ]);
    setTransactions(txns);
    setSummary(sum);

    // Always fetch all to build month dropdown
    if (!month) setAllTransactions(txns);
  }, []);

  // On first load and after add/delete, reload with current filter
  const refresh = useCallback(() => {
    reload(selectedMonth);
    // Refresh all transactions for dropdown (unfiltered)
    fetchTransactions(null).then(setAllTransactions);
  }, [reload, selectedMonth]);

  useEffect(() => { refresh(); }, []);  // eslint-disable-line react-hooks/exhaustive-deps

  function handleMonthChange(e) {
    const month = e.target.value;
    setSelectedMonth(month);
    reload(month);
  }

  const monthOptions = getMonthOptions(allTransactions);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <h1 className="text-xl font-bold text-gray-900">Simple Finance Tracker</h1>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left column: Add form */}
        <div className="md:col-span-1">
          <AddTransactionForm onAdded={refresh} />
        </div>

        {/* Right column */}
        <div className="md:col-span-2 space-y-4">
          <SummaryCards summary={summary} />
          <CategoryBreakdown breakdown={summary.breakdown || {}} />

          {/* Month filter */}
          <div className="flex items-center gap-3">
            <label className="text-sm text-gray-500 font-medium">Filter by month:</label>
            <select
              value={selectedMonth}
              onChange={handleMonthChange}
              className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="">All time</option>
              {monthOptions.map((m) => (
                <option key={m} value={m}>{formatMonth(m)}</option>
              ))}
            </select>
            {selectedMonth && (
              <button
                onClick={() => { setSelectedMonth(""); reload(""); }}
                className="text-xs text-blue-600 hover:underline"
              >
                Clear
              </button>
            )}
          </div>

          <TransactionList transactions={transactions} onDeleted={refresh} />
        </div>
      </main>
    </div>
  );
}
