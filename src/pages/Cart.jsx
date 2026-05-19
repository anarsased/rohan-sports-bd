import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useCart } from "../context/CartContext";
import { ShoppingBag, Trash2, Plus, Minus, Ticket, ShieldCheck } from "lucide-react";

export default function Cart() {
  const { language, t } = useLanguage();
  const { 
    cart, 
    updateQuantity, 
    removeFromCart, 
    getCartSubtotal, 
    getDiscountAmount, 
    couponCode, 
    applyCoupon 
  } = useCart();

  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState("");

  const subtotal = getCartSubtotal();
  const discount = getDiscountAmount();
  const total = subtotal - discount;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponInput.trim()) {
      const res = applyCoupon(couponInput);
      if (!res.success) {
        setCouponError(res.message);
      } else {
        setCouponError("");
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen">
      
      {/* Page Header */}
      <div className="text-center space-y-3 mb-8">
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight uppercase flex items-center justify-center gap-2">
          <ShoppingBag className="text-pitch-green" size={26} />
          <span>{t("cart")}</span>
        </h1>
        <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
          {language === "en"
            ? "Review goalkeeper gloves, cuts, and sports accessories before check out."
            : "চেকআউট করার আগে আপনার কার্টে থাকা গোলকিপার গ্লাভস ও গিয়ার রিভিউ করুন।"}
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-gray-200 rounded-3xl space-y-4 max-w-md mx-auto">
          <div className="text-3xl">🛒</div>
          <h4 className="font-bold text-gray-800">{t("emptyCart")}</h4>
          <Link
            to="/shop"
            className="inline-block bg-pitch-green hover:bg-pitch-green-dark text-white font-bold text-xs py-2.5 px-6 rounded-full"
          >
            {t("startShopping")}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT 8 COLS: Cart Items List */}
          <div className="lg:col-span-8 bg-white border border-gray-100 rounded-3xl p-6 shadow-xs space-y-4">
            
            {cart.map((item) => (
              <div 
                key={`${item.id}-${item.selectedSize}-${item.selectedCut}`}
                className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl border border-gray-100 bg-white hover:border-gray-200 transition-all text-xs"
              >
                {/* Thumb */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 object-cover rounded-lg border border-gray-100 shrink-0"
                />

                {/* Details */}
                <div className="flex-1 min-w-0 text-center sm:text-left">
                  <h4 className="font-bold text-gray-800 text-sm truncate">
                    {language === "en" ? item.name : item.nameBn}
                  </h4>
                  <p className="text-[10px] text-gray-400 mt-1">
                    {item.selectedSize && `Size: ${item.selectedSize}`}
                    {item.selectedCut && ` | Palm Cut: ${item.selectedCut}`}
                  </p>
                </div>

                {/* Steppers */}
                <div className="flex items-center border border-gray-200 rounded-full py-1 px-3 bg-gray-50 shrink-0">
                  <button
                    onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedCut, item.quantity - 1)}
                    className="text-gray-500 hover:text-pitch-green font-bold text-sm cursor-pointer p-0.5"
                  >
                    <Minus size={13} />
                  </button>
                  <span className="text-xs font-bold w-8 text-center text-gray-700">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedCut, item.quantity + 1)}
                    className="text-gray-500 hover:text-pitch-green font-bold text-sm cursor-pointer p-0.5"
                  >
                    <Plus size={13} />
                  </button>
                </div>

                {/* Prices */}
                <div className="text-center sm:text-right shrink-0">
                  <span className="font-extrabold text-sm text-pitch-green block">
                    ৳{(item.salePrice || item.price) * item.quantity}
                  </span>
                  <span className="text-[10px] text-gray-400">
                    ৳{item.salePrice || item.price} each
                  </span>
                </div>

                {/* Remove */}
                <button
                  onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedCut)}
                  className="text-gray-400 hover:text-red-500 p-1 cursor-pointer shrink-0"
                >
                  <Trash2 size={16} />
                </button>

              </div>
            ))}

          </div>

          {/* RIGHT 4 COLS: Pricing Subtotals & Actions */}
          <div className="lg:col-span-4 bg-white border border-gray-100 rounded-3xl p-6 shadow-xs space-y-6">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-gray-800 pb-3 border-b border-gray-100">
              {t("orderSummary")}
            </h3>

            {/* Calculations Box */}
            <div className="space-y-3.5 text-xs text-gray-500 leading-normal">
              
              <div className="flex justify-between">
                <span>{t("subtotal")}</span>
                <span className="font-semibold text-gray-700">৳{subtotal}</span>
              </div>
              
              <div className="flex justify-between">
                <span>{t("discount")}</span>
                <span className="font-semibold text-emerald-600">-৳{discount}</span>
              </div>

              <div className="flex justify-between text-gray-800 font-extrabold text-sm border-t border-gray-200/80 pt-3.5">
                <span>Total Subtotal</span>
                <span className="text-pitch-green">৳{total}</span>
              </div>

            </div>

            {/* Coupon Code Block */}
            <form onSubmit={handleApplyCoupon} className="pt-4 border-t border-gray-100 flex items-center gap-2 text-xs">
              <div className="relative grow">
                <input
                  type="text"
                  placeholder={t("couponPlaceholder")}
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="w-full p-2.5 pl-8 border border-gray-200 rounded-xl focus:ring-1 focus:ring-pitch-green focus:outline-hidden"
                />
                <Ticket size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
              <button
                type="submit"
                className="bg-pitch-green hover:bg-pitch-green-dark text-white font-bold px-4 py-2.5 rounded-xl cursor-pointer"
              >
                {t("apply")}
              </button>
            </form>
            
            {couponCode && (
              <p className="text-[10px] text-emerald-600 font-bold">
                Coupon code `{couponCode}` applied successfully! 10% discount subtracted.
              </p>
            )}
            {couponError && <p className="text-[10px] text-red-500 font-bold">{couponError}</p>}

            {/* Security */}
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 flex items-start gap-2 text-[10px] text-emerald-800 font-semibold leading-normal">
              <ShieldCheck size={16} className="text-emerald-600 shrink-0" />
              <span>Checkout matches SSL secure protocol standards in Bangladesh. Factory glove guarantees active.</span>
            </div>

            {/* CTA */}
            <Link
              to="/checkout"
              className="w-full py-3 rounded-full glow-btn-orange text-center font-bold text-xs uppercase tracking-wider block"
            >
              {t("checkout")}
            </Link>

          </div>

        </div>
      )}

    </div>
  );
}
