import { useEffect, useMemo, useState } from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { listTransactionsAPI } from "../../services/transactions/transactionService";

ChartJS.register(ArcElement, Tooltip, Legend);

const COLORS = ["#14b8a6", "#f87171", "#60a5fa", "#fbbf24", "#a78bfa", "#34d399", "#fb923c", "#f472b6", "#94a3b8"];
const fmt = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

const Shell = ({ children }) => (
  <div className="my-8 px-4">
    <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-100 p-6 md:p-8">
      {children}
    </div>
  </div>
);

const Skeleton = () => (
  <Shell>
    <div className="animate-pulse space-y-6">
      <div className="h-8 w-56 mx-auto rounded-lg bg-gray-200 dark:bg-gray-700" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-20 rounded-2xl bg-gray-200 dark:bg-gray-700" />
        ))}
      </div>
      <div className="h-[300px] rounded-2xl bg-gray-200 dark:bg-gray-700" />
    </div>
  </Shell>
);

const TransactionChart = () => {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [view, setView] = useState("expense");

  useEffect(() => {
    listTransactionsAPI()
      .then((t) => setTransactions(Array.isArray(t) ? t : []))
      .catch((e) => console.error("Failed to load transactions:", e))
      .finally(() => setIsLoading(false));
  }, []);

  const { income, expense, byCategory } = useMemo(() => {
    let income = 0;
    let expense = 0;
    const byCategory = {};
    transactions.forEach((t) => {
      const amt = Number(t.amount) || 0;
      if (t.type === "income") income += amt;
      else if (t.type === "expense") expense += amt;
      if (t.type === view) {
        const c = t.category || "other";
        byCategory[c] = (byCategory[c] || 0) + amt;
      }
    });
    return { income, expense, byCategory };
  }, [transactions, view]);

  if (isLoading) return <Skeleton />;

  if (!transactions.length) {
    return (
      <Shell>
        <h2 className="text-2xl font-bold text-center text-teal-600 mb-3">Transaction Overview</h2>
        <p className="text-center text-gray-500">No transactions yet. Add one to see your chart.</p>
      </Shell>
    );
  }

  const labels = Object.keys(byCategory);
  const balance = income - expense;

  const data = {
    labels: labels.map((l) => l.charAt(0).toUpperCase() + l.slice(1)),
    datasets: [
      {
        data: Object.values(byCategory),
        backgroundColor: labels.map((_, i) => COLORS[i % COLORS.length]),
        borderWidth: 0,
        hoverOffset: 10,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    cutout: "68%",
    plugins: {
      legend: { position: "bottom", labels: { color: "#9ca3af", padding: 16, boxWidth: 14 } },
      tooltip: { callbacks: { label: (ctx) => ` ${ctx.label}: ${fmt(ctx.raw)}` } },
    },
  };

  return (
    <Shell>
      <div className="text-center mb-6">
        <h1 className="text-3xl font-extrabold text-teal-600">Transaction Overview</h1>
        <p className="text-sm text-gray-500 mt-2">Your income, expenses and balance at a glance.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-teal-50 rounded-2xl p-4 text-center border border-teal-100">
          <p className="text-sm text-gray-500">Income</p>
          <h3 className="text-xl font-bold text-teal-600">{fmt(income)}</h3>
        </div>
        <div className="bg-red-50 rounded-2xl p-4 text-center border border-red-100">
          <p className="text-sm text-gray-500">Expense</p>
          <h3 className="text-xl font-bold text-red-500">{fmt(expense)}</h3>
        </div>
        <div className="bg-gray-50 rounded-2xl p-4 text-center border border-gray-200">
          <p className="text-sm text-gray-500">Balance</p>
          <h3 className={`text-xl font-bold ${balance >= 0 ? "text-teal-600" : "text-red-500"}`}>
            {fmt(balance)}
          </h3>
        </div>
      </div>

      <div className="flex justify-center gap-2 mb-4">
        {["expense", "income"].map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`px-4 py-2 rounded-full text-sm font-semibold border transition ${
              view === v
                ? "bg-teal-500 text-white border-teal-500"
                : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100"
            }`}
          >
            {v === "expense" ? "By Expense" : "By Income"}
          </button>
        ))}
      </div>

      <div className="h-[320px] bg-gray-50 rounded-2xl border border-gray-100 p-4">
        {labels.length ? (
          <Doughnut data={data} options={options} />
        ) : (
          <p className="text-center text-gray-500 pt-28">No {view} transactions yet.</p>
        )}
      </div>
    </Shell>
  );
};

export default TransactionChart;