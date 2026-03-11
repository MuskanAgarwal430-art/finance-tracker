import { deleteTransaction } from "../api";

const TYPE_STYLES = {
  income: "bg-green-100 text-green-700",
  expense: "bg-red-100 text-red-700",
};

export default function TransactionList({ transactions, onDeleted }) {
  async function handleDelete(id) {
    if (!window.confirm("Delete this transaction?")) return;
    await deleteTransaction(id);
    onDeleted();
  }

  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow p-6 text-center text-gray-400 text-sm">
        No transactions yet. Add one to get started.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="text-left px-4 py-3 text-gray-500 font-medium">Date</th>
            <th className="text-left px-4 py-3 text-gray-500 font-medium">Category</th>
            <th className="text-left px-4 py-3 text-gray-500 font-medium">Type</th>
            <th className="text-left px-4 py-3 text-gray-500 font-medium">Note</th>
            <th className="text-right px-4 py-3 text-gray-500 font-medium">Amount</th>
            <th className="px-4 py-3"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {transactions.map((t) => (
            <tr key={t.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3 text-gray-600">{t.date}</td>
              <td className="px-4 py-3 text-gray-800 font-medium">{t.category}</td>
              <td className="px-4 py-3">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${TYPE_STYLES[t.type]}`}>
                  {t.type}
                </span>
              </td>
              <td className="px-4 py-3 text-gray-500">{t.note || "—"}</td>
              <td className={`px-4 py-3 text-right font-semibold ${t.type === "income" ? "text-green-600" : "text-red-500"}`}>
                {t.type === "income" ? "+" : "-"}Rs{t.amount.toFixed(2)}
              </td>
              <td className="px-4 py-3 text-right">
                <button
                  onClick={() => handleDelete(t.id)}
                  className="text-gray-300 hover:text-red-500 transition-colors text-lg leading-none"
                  title="Delete"
                >
                  ×
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
