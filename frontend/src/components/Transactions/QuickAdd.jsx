import { useState } from "react";
import { FaMagic } from "react-icons/fa";
import toast from "react-hot-toast";
import { parseTransactionAPI } from "../../services/ai/aiService";
import { addTransactionAPI } from "../../services/transactions/transactionService";

const QuickAdd = ({ onAdded }) => {
  const [text, setText] = useState("");
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleParse = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    try {
      setPreview(await parseTransactionAPI(text));
    } catch (err) {
      toast.error(err?.response?.data?.message || "AI failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await addTransactionAPI(preview);
      toast.success("Transaction added");
      setPreview(null);
      setText("");
      onAdded?.();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to add");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="my-8 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-teal-100 p-6">
        <div className="flex items-center gap-2 mb-3">
          <FaMagic className="text-teal-500" />
          <h2 className="text-lg font-bold text-gray-800">Quick Add with AI</h2>
        </div>

        <form onSubmit={handleParse} className="flex flex-col sm:flex-row gap-3">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={200}
            placeholder='e.g. "spent 450 on zomato yesterday" or "got 25k salary"'
            className="flex-1 p-3 rounded-xl border border-gray-300 bg-white outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition"
          />
          <button
            type="submit"
            disabled={loading || !text.trim()}
            className="px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-semibold disabled:opacity-60 transition"
          >
            {loading && !preview ? "Reading..." : "Parse"}
          </button>
        </form>

        {preview && (
          <div className="mt-4 p-4 rounded-2xl bg-teal-50 border border-teal-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-800">
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  preview.type === "income" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                }`}
              >
                {preview.type}
              </span>
              <span className="font-semibold capitalize">{preview.category}</span>
              <span>₹{preview.amount.toLocaleString("en-IN")}</span>
              <span className="text-gray-500">{preview.date}</span>
              {preview.description && <span className="italic text-gray-500">{preview.description}</span>}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setPreview(null)}
                className="px-4 py-2 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                disabled={loading}
                className="px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-semibold disabled:opacity-60"
              >
                {loading ? "Adding..." : "Confirm"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuickAdd;