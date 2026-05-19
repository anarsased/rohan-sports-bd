import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useCart } from "../context/CartContext";
import { Home, ShoppingBag, ShoppingCart, Heart, User } from "lucide-react";

export default function BottomNav({ onOpenCart }) {
  const { t, language } = useLanguage();
  const { cart, wishlist } = useCart();
  const location = useLocation();

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 w-full glass-bottom shadow-lg py-2 px-6 flex justify-between items-center">
      
      {/* Home Page Link */}
      <Link
        to="/"
        className={`flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
          isActive("/") ? "text-pitch-green font-bold" : "text-gray-400 hover:text-gray-600"
        }`}
      >
        <Home size={20} />
        <span className="text-[9px] uppercase tracking-wider">{t("home")}</span>
      </Link>

      {/* Shop Link */}
      <Link
        to="/shop"
        className={`flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
          isActive("/shop") ? "text-pitch-green font-bold" : "text-gray-400 hover:text-gray-600"
        }`}
      >
        <ShoppingBag size={20} />
        <span className="text-[9px] uppercase tracking-wider">{t("shop")}</span>
      </Link>

      {/* Quick Open Cart Trigger */}
      <button
        onClick={onOpenCart}
        className="relative flex flex-col items-center justify-center gap-0.5 text-gray-400 hover:text-gray-600 cursor-pointer"
      >
        <div className="relative">
          <ShoppingCart size={20} />
          {totalCartItems > 0 && (
            <span className="absolute -top-1 -right-2 bg-soccer-orange text-white text-[8px] font-extrabold h-4 w-4 rounded-full flex items-center justify-center border border-white pulse-glow">
              {totalCartItems}
            </span>
          )}
        </div>
        <span className="text-[9px] uppercase tracking-wider">{t("cart")}</span>
      </button>

      {/* Wishlist Link */}
      <Link
        to="/wishlist"
        className={`flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
          isActive("/wishlist") ? "text-pitch-green font-bold" : "text-gray-400 hover:text-gray-600"
        }`}
      >
        <div className="relative">
          <Heart size={20} />
          {wishlist.length > 0 && (
            <span className="absolute -top-1 -right-2 bg-soccer-orange text-white text-[8px] font-extrabold h-4 w-4 rounded-full flex items-center justify-center border border-white">
              {wishlist.length}
            </span>
          )}
        </div>
        <span className="text-[9px] uppercase tracking-wider">{t("wishlist")}</span>
      </Link>

      {/* Account Dashboard Link */}
      <Link
        to="/dashboard"
        className={`flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
          isActive("/dashboard") ? "text-pitch-green font-bold" : "text-gray-400 hover:text-gray-600"
        }`}
      >
        <User size={20} />
        <span className="text-[9px] uppercase tracking-wider">{language === "en" ? "Profile" : "প্রোফাইল"}</span>
      </Link>

    </div>
  );
}
