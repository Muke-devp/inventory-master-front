import { useState, useEffect } from "react";
import api from "../api/api";
import Layout from "../components/Layout.jsx";
import { Tags, Trash2 } from "lucide-react";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const res = await api.get("/categories");
    setCategories(res.data);
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    await api.post("/categories", {
      name,
      description,
    });
    setName("");
    setDescription("");
    fetchCategories();
  };

  const handleDelete = async (id) => {
    await api.delete(`/categories/${id}`);
    fetchCategories();
  };

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Categories</h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Tags className="w-5 h-5 text-indigo-600" /> Add Category
          </h2>
          <form onSubmit={handleAdd} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border rounded text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Description
              </label>
              <textarea
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 border rounded text-sm"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full py-2 bg-indigo-600 text-white font-semibold rounded text-sm"
            >
              Save
            </button>
          </form>
        </div>
        <div className="md:col-span-2 bg-white rounded-xl shadow-sm border overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-xs uppercase text-slate-600 border-b">
                <th className="p-3">Name</th>
                <th className="p-3">Description</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y text-sm">
              {categories.map((c) => (
                <tr key={c.id}>
                  <td className="p-3 font-semibold">{c.name}</td>
                  <td className="p-3 text-slate-600">{c.description || "-"}</td>
                  <td className="p-3">
                    <button
                      onClick={() => handleDelete(c.id)}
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
      </div>
    </Layout>
  );
}
