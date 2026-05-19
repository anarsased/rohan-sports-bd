import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useCart } from "../context/CartContext";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";

export default function Wishlist() {
  const { language, t } = useLanguage();
  const { wishlist, toggleWishlist, addToCart } = useCart();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 min-h-screen space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 tracking-tight uppercase flex items-center justify-center gap-2">
          <Heart className="text-red-500 fill-red-500 animate-pulse" size={28} />
          <span>{t("wishlist")}</span>
        </h1>
        <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
          {language === "en"
            ? "Your curated collection of premium goalkeeper gloves, turf shoes, and athletic kits."
            : "আপনার পছন্দসই গোলকিপার গ্লাভস এবং ফুটবল বুটের বিশেষ কালেকশন।"}
        </p>
      </div>

      {wishlist.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-gray-200 rounded-3xl space-y-4 max-w-md mx-auto">
          <div className="text-3xl">💔</div>
          <h4 className="font-bold text-gray-800">{language === "en" ? "Your wishlist is empty!" : "আপনার উইশলিস্ট খালি!"}</h4>
          <Link
            to="/shop"
            className="inline-block bg-pitch-green hover:bg-pitch-green-dark text-white font-bold text-xs py-2.5 px-6 rounded-full"
          >
            {t("startShopping")}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map((p) => (
            <div key={p.id} className="premium-card relative group flex flex-col justify-between overflow-hidden">
              
              {/* Delete from wishlist icon */}
              <button
                onClick={() => toggleWishlist(p)}
                className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white text-red-500 shadow-md flex items-center justify-center cursor-pointer hover:bg-red-50 transition-colors z-10"
                title="Remove from wishlist"
              >
                <Trash2 size={14} />
              </button>

              <Link to={`/product/${p.id}`} className="block overflow-hidden bg-gray-50 aspect-square">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </Link>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-extrabold text-pitch-green tracking-wider">{p.brand}</span>
                  <Link to={`/product/${p.id}`} className="block mt-1 font-bold text-xs text-gray-800 hover:text-pitch-green transition-colors">
                    {language === "en" ? p.name : p.nameBn}
                  </Link>
                </div>
                
                <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between">
                  <span className="text-sm font-extrabold text-pitch-green">৳{p.salePrice || p.price}</span>
                  
                  <button
                    onClick={() => {
                      addToCart(p, 1);
                      toggleWishlist(p); // Remove from wishlist once added to cart
                    }}
                    className="py-1.5 px-3 bg-pitch-green hover:bg-pitch-green-dark text-white rounded-full flex items-center gap-1 cursor-pointer text-[10px] font-bold shadow-sm"
                  >
                    <ShoppingCart size={12} />
                    <span>Buy</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
