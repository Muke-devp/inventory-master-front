import { useState, useEffect } from "react";
import axios from "axios";
import { X } from "lucide-react";
import api from "../api";

export default function AddProductModal({ isOpen, onClose, onProductAdded }) {
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [formData, setFormData] = useState({
    sku: "",
    title: "",
    category_id: "",
    supplier_id: "",
    cost_price: "",
    selling_price: "",
    quantity_in_stock: 0,
    min_reorder_level: 5,
    unit: "Pcs",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      api.get("/categories").then((res) => setCategories(res.data));
      api.get("/suppliers").then((res) => setSuppliers(res.data));
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/products", formData);
      onProductAdded();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Failed");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Add Product</h2>
          <button onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>
        {error && (
          <div className="mb-3 p-2 bg-red-100 text-red-700 text-xs rounded">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              required
              placeholder="SKU Code"
              value={formData.sku}
              onChange={(e) =>
                setFormData({ ...formData, sku: e.target.value })
              }
              className="w-full px-3 py-2 border rounded text-sm"
            />
            <input
              type="text"
              required
              placeholder="Title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className="w-full px-3 py-2 border rounded text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <select
              value={formData.category_id}
              onChange={(e) =>
                setFormData({ ...formData, category_id: e.target.value })
              }
              className="w-full px-3 py-2 border rounded text-sm"
            >
              <option value="">Select Category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <select
              value={formData.supplier_id}
              onChange={(e) =>
                setFormData({ ...formData, supplier_id: e.target.value })
              }
              className="w-full px-3 py-2 border rounded text-sm"
            >
              <option value="">Select Supplier</option>
              {suppliers.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              step="0.01"
              required
              placeholder="Cost Price"
              value={formData.cost_price}
              onChange={(e) =>
                setFormData({ ...formData, cost_price: e.target.value })
              }
              className="w-full px-3 py-2 border rounded text-sm"
            />
            <input
              type="number"
              step="0.01"
              required
              placeholder="Selling Price"
              value={formData.selling_price}
              onChange={(e) =>
                setFormData({ ...formData, selling_price: e.target.value })
              }
              className="w-full px-3 py-2 border rounded text-sm"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <input
              type="number"
              placeholder="Stock"
              value={formData.quantity_in_stock}
              onChange={(e) =>
                setFormData({ ...formData, quantity_in_stock: e.target.value })
              }
              className="w-full px-3 py-2 border rounded text-sm"
            />
            <input
              type="number"
              placeholder="Min Alert"
              value={formData.min_reorder_level}
              onChange={(e) =>
                setFormData({ ...formData, min_reorder_level: e.target.value })
              }
              className="w-full px-3 py-2 border rounded text-sm"
            />
            <input
              type="text"
              placeholder="Unit"
              value={formData.unit}
              onChange={(e) =>
                setFormData({ ...formData, unit: e.target.value })
              }
              className="w-full px-3 py-2 border rounded text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 bg-indigo-600 text-white font-semibold rounded text-sm"
          >
            Save Product
          </button>
        </form>
      </div>
    </div>
  );
}
