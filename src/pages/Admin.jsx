import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { useCart } from "../context/CartContext";
import { TrendingUp, ShoppingBag, Users, CircleDollarSign, Plus, ArrowRight, CheckCircle, Clock } from "lucide-react";

export default function Admin() {
  const { language } = useLanguage();
  const { orders, updateOrderStatus } = useCart();

  // Metrics calculations
  const totalRevenue = orders.reduce((acc, curr) => acc + curr.total, 0);
  const totalOrdersCount = orders.length;
  const avgOrderVal = totalOrdersCount > 0 ? Math.round(totalRevenue / totalOrdersCount) : 0;

  // Add Product State Simulator
  const [pName, setPName] = useState("");
  const [pPrice, setPPrice] = useState("");
  const [pCategory, setPCategory] = useState("gloves");
  const [customProducts, setCustomProducts] = useState([]);
  const [pSuccessMsg, setPSuccessMsg] = useState("");

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (pName && pPrice) {
      const newP = {
        id: Date.now(),
        name: pName,
        price: parseInt(pPrice),
        category: pCategory
      };
      setCustomProducts([...customProducts, newP]);
      setPName("");
      setPPrice("");
      setPSuccessMsg("Simulated product added successfully!");
      setTimeout(() => setPSuccessMsg(""), 4000);
    }
  };

  const getStatusBadgeClass = (status) => {
    if (status === "delivered") return "text-emerald-700 bg-emerald-100";
    if (status === "shipped") return "text-blue-700 bg-blue-100";
    if (status === "confirmed") return "text-purple-700 bg-purple-100";
    return "text-amber-700 bg-amber-100";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen space-y-8">
      
      {/* Page Header */}
      <div className="flex flex-wrap justify-between items-center gap-4 pb-4 border-b border-gray-100">
        <div>
          <h1 className="text-xl md:text-2xl font-extrabold text-gray-800 tracking-tight flex items-center gap-2">
            <span className="text-2xl">🏟️</span>
            <span>Rohan Sports BD Admin Manager</span>
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Store Metrics, Order Status modifications, and simulated product inventory additions.
          </p>
        </div>
        <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-100/80 border border-emerald-200 px-3 py-1 rounded-full uppercase tracking-wider">
          LIVE METRICS CONSOLE
        </span>
      </div>

      {/* Metrics Row Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        
        {/* Net Revenue */}
        <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-gray-400">Total Net Revenue</span>
            <span className="text-xl md:text-2xl font-extrabold text-pitch-green block">৳{totalRevenue}</span>
          </div>
          <div className="h-10 w-10 bg-emerald-50 text-pitch-green rounded-xl flex items-center justify-center">
            <CircleDollarSign size={20} />
          </div>
        </div>

        {/* Total Orders */}
        <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-gray-400">Total Orders Placed</span>
            <span className="text-xl md:text-2xl font-extrabold text-pitch-green block">{totalOrdersCount}</span>
          </div>
          <div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
            <ShoppingBag size={20} />
          </div>
        </div>

        {/* Avg Order Value */}
        <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-gray-400">Average Order Value</span>
            <span className="text-xl md:text-2xl font-extrabold text-pitch-green block">৳{avgOrderVal}</span>
          </div>
          <div className="h-10 w-10 bg-orange-50 text-soccer-orange rounded-xl flex items-center justify-center">
            <TrendingUp size={20} />
          </div>
        </div>

      </div>

      {/* Split Columns Grid: Left 8 cols orders tracker table, Right 4 cols adding mock products */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Order Logs Registry Table */}
        <div className="lg:col-span-8 bg-white border border-gray-150 rounded-2xl p-6 shadow-xs space-y-4">
          <h3 className="font-extrabold text-sm uppercase text-gray-800 pb-3 border-b border-gray-100 flex items-center gap-1.5">
            <Clock size={16} className="text-pitch-green" />
            <span>Active Store Orders Logs</span>
          </h3>

          {orders.length === 0 ? (
            <p className="text-xs text-gray-400 text-center py-10">No orders database yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-gray-400 uppercase font-bold">
                    <th className="p-3">Order ID</th>
                    <th className="p-3">Customer</th>
                    <th className="p-3">Total Amount</th>
                    <th className="p-3 text-center">Update Logistics Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-600 font-medium">
                  {orders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-gray-50/50">
                      <td className="p-3 font-extrabold text-pitch-green">{ord.id}</td>
                      <td className="p-3">
                        <div>
                          <span className="font-bold text-gray-800 block">{ord.fullName}</span>
                          <span className="text-[10px] text-gray-400">{ord.phone}</span>
                        </div>
                      </td>
                      <td className="p-3 font-bold text-gray-700">৳{ord.total}</td>
                      <td className="p-3">
                        <div className="flex items-center justify-center gap-1">
                          <select
                            value={ord.status}
                            onChange={(e) => updateOrderStatus(ord.id, e.target.value)}
                            className="bg-white border border-gray-200 py-1.5 px-2.5 rounded-lg font-bold text-[10px] focus:outline-hidden"
                          >
                            <option value="ordered">Ordered</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Right Column: Simulated Product Uploader */}
        <div className="lg:col-span-4 bg-white border border-gray-150 rounded-2xl p-6 shadow-xs space-y-6">
          <h3 className="font-extrabold text-sm uppercase text-gray-800 pb-3 border-b border-gray-100 flex items-center gap-1.5">
            <Plus size={16} className="text-soccer-orange" />
            <span>Add Mock Products</span>
          </h3>

          <form onSubmit={handleAddProduct} className="space-y-4 text-xs">
            
            <div>
              <label className="block font-bold text-gray-600 mb-1">Product Title Name *</label>
              <input
                type="text"
                placeholder="e.g. Rohan Pro Classic Glove"
                value={pName}
                onChange={(e) => setPName(e.target.value)}
                required
                className="w-full text-xs p-3 border border-gray-200 rounded-xl"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-600 mb-1">Category Category *</label>
              <select
                value={pCategory}
                onChange={(e) => setPCategory(e.target.value)}
                className="w-full text-xs p-3 border border-gray-200 rounded-xl bg-white font-bold"
              >
                <option value="gloves">Goalkeeper Gloves</option>
                <option value="boots">Football Shoes</option>
                <option value="jerseys">Jerseys</option>
                <option value="accessories">Accessories</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-gray-600 mb-1">Price (BDT) *</label>
              <input
                type="number"
                placeholder="e.g. 2500"
                value={pPrice}
                onChange={(e) => setPPrice(e.target.value)}
                required
                className="w-full text-xs p-3 border border-gray-200 rounded-xl font-bold"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-full glow-btn-orange font-bold text-xs uppercase tracking-wider block"
            >
              Upload Product
            </button>

            {pSuccessMsg && <p className="text-[10px] text-emerald-600 font-bold text-center mt-2">{pSuccessMsg}</p>}

          </form>

          {/* List of Simulated Custom Uploads */}
          {customProducts.length > 0 && (
            <div className="pt-6 border-t border-gray-100 space-y-3 text-xs">
              <span className="text-[10px] uppercase font-bold text-gray-400 block">Uploaded Inventory</span>
              
              <div className="space-y-2">
                {customProducts.map((p) => (
                  <div key={p.id} className="flex justify-between items-center p-2.5 bg-gray-50 border border-gray-150 rounded-lg">
                    <div>
                      <span className="font-bold text-gray-800 block truncate max-w-[150px]">{p.name}</span>
                      <span className="text-[9px] text-gray-400 capitalize">{p.category}</span>
                    </div>
                    <span className="font-extrabold text-pitch-green text-xs shrink-0">৳{p.price}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
