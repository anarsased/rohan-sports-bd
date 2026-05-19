import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useCart } from "../context/CartContext";
import { RefreshCw, Trash2, ShoppingCart, HelpCircle } from "lucide-react";

export default function Compare() {
  const { language, t } = useLanguage();
  const { compareList, toggleCompare, addToCart } = useCart();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 min-h-screen space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 tracking-tight uppercase flex items-center justify-center gap-2">
          <RefreshCw className="text-pitch-green" size={28} />
          <span>{t("compare")}</span>
        </h1>
        <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
          {language === "en"
            ? "Evaluate goalkeeper glove palm latex, sizes, and pricing side-by-side."
            : "গ্লাভসের ল্যাটেক্স গ্রিপ, ফিটিংস এবং দামের তুলনা করুন পাশাপাশি।"}
        </p>
      </div>

      {compareList.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-gray-200 rounded-3xl space-y-4 max-w-md mx-auto">
          <div className="text-3xl">⚖️</div>
          <h4 className="font-bold text-gray-800">{language === "en" ? "No products to compare!" : "তুলনা করার মতো কোনো প্রোডাক্ট নেই!"}</h4>
          <p className="text-[11px] text-gray-400 mt-1">
            {language === "en" ? "Go to the Shop page and click the refresh icon on any product card." : "শপ পেজে যান এবং প্রোডাক্টের তুলনা আইকনে ক্লিক করুন।"}
          </p>
          <Link
            to="/shop"
            className="inline-block bg-pitch-green hover:bg-pitch-green-dark text-white font-bold text-xs py-2.5 px-6 rounded-full"
          >
            {t("startShopping")}
          </Link>
        </div>
      ) : (
        <div className="bg-white border border-gray-150 rounded-3xl overflow-hidden shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="p-4 font-extrabold text-gray-800 uppercase tracking-wider border-b border-gray-200 w-48">Spec Comparison</th>
                  {compareList.map((p) => (
                    <th key={p.id} className="p-4 border-b border-gray-200 min-w-[200px] relative">
                      <button
                        onClick={() => toggleCompare(p)}
                        className="absolute top-2 right-2 text-gray-400 hover:text-red-500 p-1 cursor-pointer"
                        title="Remove"
                      >
                        <Trash2 size={14} />
                      </button>
                      <div className="space-y-2.5 mt-2">
                        <img src={p.image} alt={p.name} className="h-20 w-20 object-cover rounded-lg bg-gray-50 border border-gray-100 mx-auto" />
                        <h4 className="font-bold text-gray-800 text-center truncate">{language === "en" ? p.name : p.nameBn}</h4>
                        <span className="text-pitch-green font-extrabold block text-center">৳{p.salePrice || p.price}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 leading-normal text-gray-600 font-medium">
                
                {/* Specs: Latex Palm */}
                <tr>
                  <td className="p-4 font-bold text-gray-800 bg-gray-50/40">Glove Latex Palm</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="p-4 text-center font-bold">
                      {p.specs?.Latex || p.specsBn?.Latex || "N/A"}
                    </td>
                  ))}
                </tr>

                {/* Specs: Backhand */}
                <tr>
                  <td className="p-4 font-bold text-gray-800 bg-gray-50/40">Backhand Body</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="p-4 text-center">
                      {p.specs?.Backhand || p.specsBn?.Backhand || "N/A"}
                    </td>
                  ))}
                </tr>

                {/* Specs: Glove Cut type */}
                <tr>
                  <td className="p-4 font-bold text-gray-800 bg-gray-50/40">Palm Cut Fitting</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="p-4 text-center">
                      {p.cuts ? p.cuts.join(", ") : "N/A"}
                    </td>
                  ))}
                </tr>

                {/* Specs: Wrist strap */}
                <tr>
                  <td className="p-4 font-bold text-gray-800 bg-gray-50/40">Wrist Closure Strap</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="p-4 text-center">
                      {p.specs?.Wrist || p.specsBn?.Wrist || "N/A"}
                    </td>
                  ))}
                </tr>

                {/* Action button */}
                <tr>
                  <td className="p-4 font-bold text-gray-800 bg-gray-50/40">Checkout Action</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="p-4 text-center">
                      <button
                        onClick={() => addToCart(p, 1)}
                        className="py-2 px-4 rounded-full bg-pitch-green hover:bg-pitch-green-dark text-white font-bold text-[10px] uppercase tracking-wider inline-flex items-center gap-1 shadow-sm cursor-pointer"
                      >
                        <ShoppingCart size={11} />
                        <span>Add To Cart</span>
                      </button>
                    </td>
                  ))}
                </tr>

              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
