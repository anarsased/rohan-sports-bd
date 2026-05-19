import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useCart } from "../context/CartContext";
import { X, ShoppingBag, Plus, Minus, Trash2, ShieldCheck } from "lucide-react";

export default function CartDrawer({ isOpen, onClose }) {
  const { language, t } = useLanguage();
  const { cart, updateQuantity, removeFromCart, getCartSubtotal } = useCart();

  if (!isOpen) return null;

  const subtotal = getCartSubtotal();

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity" 
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        {/* Drawer Panel */}
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col slide-in-up">
          
          {/* Header */}
          <div className="px-6 py-5 bg-pitch-green text-white flex justify-between items-center">
            <div className="flex items-center gap-2">
              <ShoppingBag size={20} className="text-soccer-orange" />
              <h3 className="font-extrabold text-base uppercase tracking-wider">{t("cart")}</h3>
            </div>
            <button 
              onClick={onClose}
              className="text-white hover:text-gray-200 p-1 rounded-full hover:bg-white/10 transition-all cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 py-6 overflow-y-auto px-6 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="h-16 w-16 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                  <ShoppingBag size={32} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{t("emptyCart")}</h4>
                  <p className="text-xs text-gray-500 mt-1">
                    {language === "en" ? "Add athletic goalkeeper gloves & boots!" : "প্রয়োজনীয় স্পোর্টস গিয়ার কার্টে যোগ করুন!"}
                  </p>
                </div>
                <Link
                  to="/shop"
                  onClick={onClose}
                  className="inline-flex items-center justify-center bg-pitch-green text-white font-bold text-xs py-2.5 px-6 rounded-full hover:bg-pitch-green-dark transition-colors shadow-sm"
                >
                  {t("startShopping")}
                </Link>
              </div>
            ) : (
              cart.map((item) => (
                <div 
                  key={`${item.id}-${item.selectedSize}-${item.selectedCut}`}
                  className="flex items-center gap-4 p-3 rounded-xl border border-gray-100 hover:border-gray-200 transition-all bg-white"
                >
                  {/* Thumb */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 object-cover rounded-lg bg-gray-50 border border-gray-100"
                  />

                  {/* Meta Details */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-xs text-gray-800 truncate">
                      {language === "en" ? item.name : item.nameBn}
                    </h4>
                    <p className="text-[10px] text-gray-500 mt-0.5">
                      {item.selectedSize && `Size: ${item.selectedSize}`}
                      {item.selectedCut && ` | ${item.selectedCut}`}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-extrabold text-sm text-pitch-green">
                        ৳{item.salePrice || item.price}
                      </span>
                      
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-gray-200 rounded-full py-0.5 px-2 bg-gray-50">
                        <button
                          onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedCut, item.quantity - 1)}
                          className="text-gray-500 hover:text-pitch-green cursor-pointer p-0.5"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-xs font-bold w-6 text-center text-gray-700">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedCut, item.quantity + 1)}
                          className="text-gray-500 hover:text-pitch-green cursor-pointer p-0.5"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedCut)}
                    className="text-gray-400 hover:text-red-500 p-1 cursor-pointer"
                    title="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Bottom Panel Summary */}
          {cart.length > 0 && (
            <div className="border-t border-gray-100 px-6 py-6 bg-gray-50 space-y-4">
              <div className="flex justify-between items-center text-sm font-bold text-gray-800">
                <span>{t("subtotal")}</span>
                <span className="text-pitch-green text-lg">৳{subtotal}</span>
              </div>
              <p className="text-[10px] text-gray-500 leading-normal">
                {language === "en" 
                  ? "Shipping fees (৳80 inside / ৳150 outside Dhaka) will be computed during checkout." 
                  : "ডেলিভারি চার্জ (ঢাকার ভেতরে ৳৮০ / ঢাকার বাইরে ৳১৫০) চেকআউটের সময় যোগ করা হবে।"}
              </p>
              
              <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 p-2.5 rounded-lg border border-emerald-100 text-[10px] font-semibold">
                <ShieldCheck size={14} className="shrink-0" />
                <span>{language === "en" ? "100% Secure Checkout guaranteed" : "১০০% নিরাপদ শপিং ও পেমেন্ট নিরাপত্তা"}</span>
              </div>

              <div className="grid grid-cols-1 gap-2 pt-2">
                <Link
                  to="/checkout"
                  onClick={onClose}
                  className="w-full py-3 rounded-full glow-btn-orange text-center font-bold text-xs uppercase tracking-wider block"
                >
                  {t("checkout")}
                </Link>
                <Link
                  to="/cart"
                  onClick={onClose}
                  className="w-full py-2.5 rounded-full border border-gray-300 text-center font-bold text-xs text-gray-700 hover:bg-gray-100 transition-colors block"
                >
                  {language === "en" ? "View Shopping Cart" : "কার্ট পেজে যান"}
                </Link>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
