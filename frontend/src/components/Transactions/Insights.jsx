import { useEffect, useMemo, useState } from "react";
import { FaLightbulb } from "react-icons/fa";
import { listTransactionsAPI } from "../../services/transactions/transactionService";

const fmt = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const monthKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;

const Insights = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const { cur, prev } = useMemo(() => {
    const now = new Date();
    return {
      cur: monthKey(now),
      prev: monthKey(new Date(now.getFullYear(), now.getMonth() - 1, 1)),
    };
  }, []);

  useEffect(() => {
    listTransactionsAPI({ startDate: `${prev}-01` })
      .then((data) => setTransactions(Array.isArray(data) ? data : []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [prev]);

  const tips = useMemo(() => {
    const thisM = transactions.filter((t) => t.date.slice(0, 7) === cur);
    const prevM = transactions.filter((t) => t.date.slice(0, 7) === prev);
    if (!thisM.length) return [];

    const sum = (list, type) =>
      list.filter((t) => t.type === type).reduce((s, t) => s + Number(t.amount), 0);
    const byCat = (list) =>
      list
        .filter((t) => t.type === "expense")
        .reduce((m, t) => ({ ...m, [t.category]: (m[t.category] || 0) + Number(t.amount) }), {});

    const inc = sum(thisM, "income");
    const exp = sum(thisM, "expense");
    const prevExp = sum(prevM, "expense");
    const cats = byCat(thisM);
    const prevCats = byCat(prevM);
    const out = [];

    if (inc > 0) {
      const rate = Math.round(((inc - exp) / inc) * 100);
      out.push({
        icon: rate >= 20 ? "🟢" : rate >= 0 ? "🟡" : "🔴",
        text: rate >= 0 ? `You're saving ${rate}% of your income this month.` : `You've spent ${fmt(exp - inc)} more than you earned this month.`,
      });
    }

    if (prevExp > 0 && exp > 0) {
      const ch = Math.round(((exp - prevExp) / prevExp) * 100);
      out.push({
        icon: ch > 0 ? "📈" : "📉",
        text: `Spending is ${Math.abs(ch)}% ${ch > 0 ? "higher" : "lower"} than last month (${fmt(exp)} vs ${fmt(prevExp)}).`,
      });
    }

    const top = Object.entries(cats).sort((a, b) => b[1] - a[1])[0];
    if (top) {
      out.push({
        icon: "🏷️",
        text: `Top category: ${cap(top[0])} (${fmt(top[1])}, ${Math.round((top[1] / exp) * 100)}% of spending).`,
      });
    }

    const spike = Object.entries(cats)
      .filter(([c, v]) => prevCats[c] > 0 && v >= prevCats[c] * 1.5 && v - prevCats[c] >= 500)
      .sort((a, b) => b[1] - a[1])[0];
    if (spike) {
      out.push({
        icon: "⚠️",
        text: `${cap(spike[0])} is up ${Math.round(((spike[1] - prevCats[spike[0]]) / prevCats[spike[0]]) * 100)}% from last month.`,
      });
    }

    const big = thisM.filter((t) => t.type === "expense").sort((a, b) => b.amount - a.amount)[0];
    if (big) {
      out.push({
        icon: "💸",
        text: `Biggest expense: ${fmt(big.amount)} on ${cap(big.category)}.`,
      });
    }

    return out;
  }, [transactions, cur, prev]);

  if (loading || !tips.length) return null;

  return (
    <div className="my-8 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-teal-100 p-6">
        <div className="flex items-center gap-2 mb-4">
          <FaLightbulb className="text-yellow-500" />
          <h2 className="text-lg font-bold text-gray-800">This Month's Insights</h2>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {tips.map((t, i) => (
            <li key={i} className="flex gap-3 items-start bg-gray-50 border border-gray-100 rounded-2xl p-4 text-sm text-gray-700">
              <span className="text-lg leading-none">{t.icon}</span>
              <span>{t.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Insights;