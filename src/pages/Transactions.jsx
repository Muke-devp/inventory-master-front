import { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../components/Layout.jsx";
import { ArrowDownRight, ArrowUpRight, ArrowLeftRight } from "lucide-react";

export default function Transactions() {
  const [products, setProducts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [formData, setFormData] = useState({
    product_id: "",
    transaction_type: "IN",
    quantity: 1,
    reference_number: "",
    notes: "",
  });
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [prodRes, transRes] = await Promise.all([
      api.get("/products"),
      api.get("/transactions"),
    ]);
    setProducts(prodRes.data);
    setTransactions(transRes.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/transactions", formData);
      setMessage({ type: "success", text: res.data.message });
      setFormData({
        product_id: "",
        transaction_type: "IN",
        quantity: 1,
        reference_number: "",
        notes: "",
      });
      fetchData();
    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.message || "Failed",
      });
    }
  };

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Stock Movements</h1>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <ArrowLeftRight className="w-5 h-5 text-indigo-600" /> New Movement
          </h2>
          {message.text && (
            <div
              className={`mb-4 p-3 rounded text-sm ${message.type === "success" ? "bg-indigo-100 text-indigo-800" : "bg-red-100 text-red-700"}`}
            >
              {message.text}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1">
                Product
              </label>
              <select
                required
                value={formData.product_id}
                onChange={(e) =>
                  setFormData({ ...formData, product_id: e.target.value })
                }
                className="w-full px-3 py-2 border rounded text-sm"
              >
                <option value="">Select Product</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} (Stock: {p.quantity_in_stock})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Type</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, transaction_type: "IN" })
                  }
                  className={`py-2 text-xs font-bold rounded border ${formData.transaction_type === "IN" ? "bg-indigo-600 text-white" : "bg-slate-50"}`}
                >
                  Stock IN
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, transaction_type: "OUT" })
                  }
                  className={`py-2 text-xs font-bold rounded border ${formData.transaction_type === "OUT" ? "bg-red-600 text-white" : "bg-slate-50"}`}
                >
                  Stock OUT
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Quantity
              </label>
              <input
                type="number"
                min="1"
                required
                value={formData.quantity}
                onChange={(e) =>
                  setFormData({ ...formData, quantity: e.target.value })
                }
                className="w-full px-3 py-2 border rounded text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Reference No
              </label>
              <input
                type="text"
                value={formData.reference_number}
                onChange={(e) =>
                  setFormData({ ...formData, reference_number: e.target.value })
                }
                className="w-full px-3 py-2 border rounded text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-indigo-600 text-white font-semibold rounded text-sm"
            >
              Submit
            </button>
          </form>
        </div>
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-xs uppercase text-slate-600 border-b">
                <th className="p-3">Type</th>
                <th className="p-3">Product</th>
                <th className="p-3">Qty</th>
                <th className="p-3">Ref</th>
                <th className="p-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y text-xs">
              {transactions.map((t) => (
                <tr key={t.id}>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded font-bold ${t.transaction_type === "IN" ? "bg-indigo-100 text-indigo-700" : "bg-red-100 text-red-700"}`}
                    >
                      {t.transaction_type}
                    </span>
                  </td>
                  <td className="p-3 font-semibold">{t.product_title}</td>
                  <td className="p-3 font-bold">{t.quantity}</td>
                  <td className="p-3 font-mono">{t.reference_number || "-"}</td>
                  <td className="p-3 text-slate-500">
                    {new Date(t.created_at).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
