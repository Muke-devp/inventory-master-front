import { useState, useEffect } from "react";
import api from "../api/api";
import Layout from "../components/Layout.jsx";
import {
  Package,
  AlertTriangle,
  ArrowLeftRight,
  DollarSign,
} from "lucide-react";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    lowStockCount: 0,
    totalValue: 0,
    totalTransactions: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [prodRes, lowRes, transRes] = await Promise.all([
        api.get("/products"),
        api.get("/products/low-stock"),
        api.get("/transactions"),
      ]);

      const val = prodRes.data.reduce(
        (sum, p) => sum + p.quantity_in_stock * p.selling_price,
        0,
      );

      setStats({
        totalProducts: prodRes.data.length,
        lowStockCount: lowRes.data.length,
        totalValue: val.toFixed(2),
        totalTransactions: transRes.data.length,
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">
          Dashboard Overview
        </h1>
        <p className="text-sm text-slate-500">
          Quick metrics of your inventory
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-indigo-100 text-indigo-600 rounded-lg">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">
              Total Products
            </p>
            <h3 className="text-2xl font-bold text-slate-800">
              {stats.totalProducts}
            </h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-red-100 text-red-600 rounded-lg">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">
              Low Stock Alerts
            </p>
            <h3 className="text-2xl font-bold text-red-600">
              {stats.lowStockCount}
            </h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-100 text-emerald-600 rounded-lg">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">
              Inventory Value
            </p>
            <h3 className="text-2xl font-bold text-slate-800">
              ${stats.totalValue}
            </h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
            <ArrowLeftRight className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">
              Movements
            </p>
            <h3 className="text-2xl font-bold text-slate-800">
              {stats.totalTransactions}
            </h3>
          </div>
        </div>
      </div>
    </Layout>
  );
}
