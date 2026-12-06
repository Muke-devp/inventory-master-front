import { useState, useEffect } from "react";
import api from "../api/api";
import Layout from "../components/Layout.jsx";
import AddProductModal from "../components/AddProductModal.jsx";
import { Plus, Trash2, AlertTriangle } from "lucide-react";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await api.get("/products");
    setProducts(res.data);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete product?")) {
      await api.delete(`/products/${id}`);
      fetchProducts();
    }
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Products</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold"
        >
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-xs uppercase text-slate-600 border-b">
              <th className="p-3">SKU</th>
              <th className="p-3">Title</th>
              <th className="p-3">Category</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Price</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y text-sm">
            {products.map((p) => (
              <tr key={p.id}>
                <td className="p-3 font-mono">{p.sku}</td>
                <td className="p-3 font-semibold">{p.title}</td>
                <td className="p-3">{p.category_name || "-"}</td>
                <td className="p-3">
                  {p.quantity_in_stock} {p.unit}
                </td>
                <td className="p-3 font-semibold">${p.selling_price}</td>
                <td className="p-3">
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="text-red-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AddProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onProductAdded={fetchProducts}
      />
    </Layout>
  );
}
