export default function SummaryCards({ summary }) {
  const { total_income = 0, total_expense = 0, net_balance = 0 } = summary;

  const cards = [
    {
      label: "Total Income",
      value: total_income,
      color: "text-green-600",
      bg: "bg-green-50",
      border: "border-green-200",
      prefix: "+",
    },
    {
      label: "Total Expenses",
      value: total_expense,
      color: "text-red-500",
      bg: "bg-red-50",
      border: "border-red-200",
      prefix: "-",
    },
    {
      label: "Net Balance",
      value: net_balance,
      color: net_balance >= 0 ? "text-blue-600" : "text-red-500",
      bg: net_balance >= 0 ? "bg-blue-50" : "bg-red-50",
      border: net_balance >= 0 ? "border-blue-200" : "border-red-200",
      prefix: net_balance >= 0 ? "+" : "-",
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`rounded-2xl border ${card.border} ${card.bg} px-5 py-4`}
        >
          <p className="text-xs text-gray-500 font-medium mb-1">{card.label}</p>
          <p className={`text-2xl font-bold ${card.color}`}>
            {card.prefix === "-" ? "-" : ""}Rs{Math.abs(card.value).toFixed(2)}
          </p>
        </div>
      ))}
    </div>
  );
}
