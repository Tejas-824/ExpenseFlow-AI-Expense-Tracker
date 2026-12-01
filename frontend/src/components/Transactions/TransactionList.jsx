import { useState, useEffect, useCallback } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/solid";
import {
  FaRupeeSign,
  FaFilter,
  FaCalendarAlt,
  FaLayerGroup,
  FaEdit,
  FaTrash,
} from "react-icons/fa";
import toast from "react-hot-toast";
import {
  listTransactionsAPI,
  updateTransactionAPI,
  deleteTransactionAPI,
} from "../../services/transactions/transactionService";
import { listCategoriesAPI } from "../../services/category/categoryService";
import AlertMessage from "../Alert/AlertMessage";

const inputCls =
  "w-full p-3 rounded-xl border border-gray-300 bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition";

const TransactionList = ({ onChange, reload }) => {
  const [filters, setFilters] = useState({ startDate: "", endDate: "", type: "", category: "" });
  const [categories, setCategories] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    listCategoriesAPI()
      .then((d) => setCategories(Array.isArray(d) ? d : []))
      .catch(() => {});
  }, []);

  const load = useCallback(async () => {
    try {
      const data = await listTransactionsAPI(filters);
      setTransactions(Array.isArray(data) ? data : []);
      setError("");
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load transactions");
    }
  }, [filters]);

  useEffect(() => {
    load();
  }, [load, reload]);

  const handleFilterChange = (e) =>
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const refresh = () => {
    load();
    onChange?.();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this transaction?")) return;
    try {
      await deleteTransactionAPI(id);
      toast.success("Transaction deleted");
      refresh();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Delete failed");
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!(Number(editing.amount) > 0)) return toast.error("Amount must be greater than 0");
    if (!editing.category) return toast.error("Select a category");
    setSaving(true);
    try {
      await updateTransactionAPI({
        id: editing._id,
        type: editing.type,
        category: editing.category,
        amount: Number(editing.amount),
        date: editing.date,
        description: editing.description || "",
      });
      setEditing(null);
      toast.success("Transaction updated");
      refresh();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  const filterNames = [...new Set(categories.map((c) => c.name))];
  const editOptions = editing ? categories.filter((c) => c.type === editing.type) : [];

  return (
    <div className="my-8 px-4">
      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-100 p-6 md:p-8">
        <div className="mb-8">
          <h2 className="text-3xl font-extrabold text-teal-600">Transaction History</h2>
          <p className="text-sm text-gray-500 mt-2">
            View your transactions and filter them by date, type, and category.
          </p>
        </div>

        <div className="mb-8 bg-gray-50 border border-gray-100 rounded-2xl p-4 md:p-6">
          <div className="flex items-center gap-2 mb-4">
            <FaFilter className="text-teal-500" />
            <h3 className="text-lg font-semibold text-gray-800">Filter Transactions</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <FaCalendarAlt className="text-teal-500" /> Start Date
              </label>
              <input type="date" name="startDate" value={filters.startDate} onChange={handleFilterChange} className={inputCls} />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <FaCalendarAlt className="text-teal-500" /> End Date
              </label>
              <input type="date" name="endDate" value={filters.endDate} onChange={handleFilterChange} className={inputCls} />
            </div>
            <div className="relative">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <FaFilter className="text-teal-500" /> Transaction Type
              </label>
              <select name="type" value={filters.type} onChange={handleFilterChange} className={`${inputCls} appearance-none`}>
                <option value="">All Types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
              <ChevronDownIcon className="w-5 h-5 absolute right-3 top-[46px] text-gray-400 pointer-events-none" />
            </div>
            <div className="relative">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <FaLayerGroup className="text-teal-500" /> Category
              </label>
              <select name="category" value={filters.category} onChange={handleFilterChange} className={`${inputCls} appearance-none capitalize`}>
                <option value="">All Categories</option>
                {filterNames.map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
              <ChevronDownIcon className="w-5 h-5 absolute right-3 top-[46px] text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {error && <AlertMessage type="error" message={error} />}

        <div className="bg-gray-50 p-4 md:p-6 rounded-2xl border border-gray-100">
          <h3 className="text-xl font-bold mb-5 text-gray-800">Filtered Transactions</h3>

          <ul className="space-y-4">
            {transactions.length > 0 ? (
              transactions.map((t) => (
                <li
                  key={t._id}
                  className="bg-white p-4 md:p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 hover:shadow-md transition"
                >
                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4">
                    <span className="font-medium text-gray-500 text-sm">
                      {new Date(t.date).toLocaleDateString(undefined, { timeZone: "UTC" })}
                    </span>
                    <span
                      className={`inline-flex w-fit px-3 py-1 rounded-full text-xs font-semibold ${
                        t.type === "income" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                      }`}
                    >
                      {t.type.charAt(0).toUpperCase() + t.type.slice(1)}
                    </span>
                    <span className="text-gray-800 font-medium">
                      <span className="capitalize">{t.category}</span> -{" "}
                      <FaRupeeSign className="inline mb-1 mr-1" />
                      {Number(t.amount).toLocaleString("en-IN")}
                    </span>
                    {t.description && (
                      <span className="text-sm text-gray-500 italic">{t.description}</span>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditing({ ...t, date: t.date.slice(0, 10) })}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg border border-teal-200 text-teal-600 hover:bg-teal-50 transition"
                    >
                      <FaEdit /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(t._id)}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 transition"
                    >
                      <FaTrash /> Delete
                    </button>
                  </div>
                </li>
              ))
            ) : (
              <p className="text-gray-500 italic">No transactions found for the selected filters.</p>
            )}
          </ul>
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <form onSubmit={handleSave} className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 space-y-4">
            <h3 className="text-xl font-bold text-gray-800">Edit Transaction</h3>

            <select
              value={editing.type}
              onChange={(e) => setEditing({ ...editing, type: e.target.value, category: "" })}
              className={inputCls}
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>

            <select
              value={editing.category}
              onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              className={`${inputCls} capitalize`}
            >
              <option value="">Select a category</option>
              {editOptions.map((c) => (
                <option key={c._id} value={c.name}>{c.name}</option>
              ))}
            </select>

            <input
              type="number"
              value={editing.amount}
              onChange={(e) => setEditing({ ...editing, amount: e.target.value })}
              placeholder="Amount"
              className={inputCls}
            />
            <input
              type="date"
              value={editing.date}
              onChange={(e) => setEditing({ ...editing, date: e.target.value })}
              className={inputCls}
            />
            <textarea
              rows="3"
              value={editing.description || ""}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              placeholder="Description (optional)"
              className={`${inputCls} resize-none`}
            />

            <div className="flex gap-3 justify-end">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2.5 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-semibold disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default TransactionList;