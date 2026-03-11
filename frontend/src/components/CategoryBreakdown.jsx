export default function CategoryBreakdown({ breakdown }) {
  const rows = Object.entries(breakdown);

  if (rows.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-2xl shadow overflow-hidden">
      <div className="px-5 py-3 border-b border-gray-100">
        <h2 className="text-sm font-semibold text-gray-700">Breakdown by Category</h2>
      </div>
      <table className="w-full text-sm">
        <thead className="bg-gray-50 border-b border-gray-100">
          <tr>
            <th className="text-left px-4 py-2 text-gray-500 font-medium">Category</th>
            <th className="text-right px-4 py-2 text-gray-500 font-medium">Income</th>
            <th className="text-right px-4 py-2 text-gray-500 font-medium">Expense</th>
            <th className="text-right px-4 py-2 text-gray-500 font-medium">Net</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {rows.map(([category, { income, expense }]) => {
            const net = income - expense;
            return (
              <tr key={category} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-2 text-gray-800 font-medium">{category}</td>
                <td className="px-4 py-2 text-right text-green-600">
                  {income > 0 ? `+Rs${income.toFixed(2)}` : "—"}
                </td>
                <td className="px-4 py-2 text-right text-red-500">
                  {expense > 0 ? `-Rs${expense.toFixed(2)}` : "—"}
                </td>
                <td className={`px-4 py-2 text-right font-semibold ${net >= 0 ? "text-blue-600" : "text-red-500"}`}>
                  {net >= 0 ? "+" : "-"}Rs{Math.abs(net).toFixed(2)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
