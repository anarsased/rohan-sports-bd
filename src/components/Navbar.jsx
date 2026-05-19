import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useCart } from "../context/CartContext";
import { Search, ShoppingBag, Heart, RefreshCw, Menu, X, Shield, Globe } from "lucide-react";

export default function Navbar({ onOpenCart }) {
  const { language, toggleLanguage, t } = useLanguage();
  const { cart, wishlist, compareList } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { name: t("home"), path: "/" },
    { name: t("shop"), path: "/shop" },
    { name: t("faq"), path: "/faq" },
    { name: t("blog"), path: "/blog" },
    { name: t("aboutUs"), path: "/about" },
    { name: t("contactUs"), path: "/contact" },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full glass-nav shadow-xs">
        {/* Top Info Bar */}
        <div className="bg-pitch-green-dark text-white text-xs py-1.5 px-4 flex justify-between items-center">
          <p className="font-medium tracking-wide">
            {language === "en" 
              ? "⚡ FREE SHIPPING in Dhaka for orders over ৳5000! ⚡" 
              : "⚡ ৫০০০ টাকার বেশি অর্ডারে ঢাকায় ফ্রি শিপিং! ⚡"}
          </p>
          <div className="flex items-center gap-4">
            <Link to="/track-order" className="hover:underline flex items-center gap-1">
              <span>{t("trackOrder")}</span>
            </Link>
            <span className="opacity-40">|</span>
            <Link to="/admin" className="hover:underline flex items-center gap-1 text-soccer-orange font-semibold">
              <Shield size={12} />
              <span>{t("admin")}</span>
            </Link>
          </div>
        </div>

        {/* Main Header Row */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="h-10 w-10 bg-pitch-green rounded-xl flex items-center justify-center text-white font-extrabold text-lg border-2 border-soccer-orange shadow-md">
              RS
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-pitch-green leading-none block">
                ROHAN SPORTS
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-soccer-orange leading-none block">
                BD Store
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="font-medium text-sm text-gray-700 hover:text-pitch-green transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Search Box - Desktop */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex relative max-w-xs w-full grow">
            <input
              type="text"
              placeholder={t("searchPlaceholder")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs py-2 pl-3 pr-10 border border-gray-200 rounded-full focus:outline-hidden focus:ring-2 focus:ring-pitch-green focus:border-transparent transition-all"
            />
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-pitch-green">
              <Search size={16} />
            </button>
          </form>

          {/* Controls Panel */}
          <div className="flex items-center gap-3 md:gap-4 shrink-0">
            
            {/* Language Switcher Button */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 text-xs border border-gray-200 rounded-full px-2.5 py-1 text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <Globe size={14} className="text-pitch-green" />
              <span className="font-bold">{language === "en" ? "বাংলা" : "EN"}</span>
            </button>

            {/* Compare Badge */}
            <Link
              to="/compare"
              className="relative p-2 text-gray-600 hover:text-pitch-green transition-colors hidden sm:block"
              title={t("compare")}
            >
              <RefreshCw size={20} />
              {compareList.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-soccer-orange text-white text-[9px] font-extrabold h-4 w-4 rounded-full flex items-center justify-center border border-white">
                  {compareList.length}
                </span>
              )}
            </Link>

            {/* Wishlist Badge */}
            <Link
              to="/wishlist"
              className="relative p-2 text-gray-600 hover:text-pitch-green transition-colors"
              title={t("wishlist")}
            >
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-soccer-orange text-white text-[9px] font-extrabold h-4 w-4 rounded-full flex items-center justify-center border border-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-gray-600 hover:text-pitch-green transition-colors cursor-pointer"
              title={t("cart")}
            >
              <ShoppingBag size={20} />
              {totalCartItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-soccer-orange text-white text-[9px] font-extrabold h-4 w-4 rounded-full flex items-center justify-center border border-white pulse-glow">
                  {totalCartItems}
                </span>
              )}
            </button>

            {/* Dashboard Button */}
            <Link
              to="/dashboard"
              className="hidden sm:inline-flex items-center text-xs font-bold bg-pitch-green text-white px-4 py-2 rounded-full hover:bg-pitch-green-dark transition-colors shadow-xs"
            >
              {t("loginRegister")}
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-600 hover:text-pitch-green transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

          </div>
        </div>

        {/* Mobile Navigation Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white px-4 pt-3 pb-6 space-y-4 shadow-xl">
            {/* Search - Mobile */}
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <input
                type="text"
                placeholder={t("searchPlaceholder")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs py-2 pl-3 pr-10 border border-gray-200 rounded-full focus:outline-hidden focus:ring-2 focus:ring-pitch-green focus:border-transparent transition-all"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Search size={16} />
              </button>
            </form>

            <nav className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-semibold text-gray-700 hover:text-pitch-green py-1.5 transition-colors text-sm"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-2 flex flex-col gap-2 border-t border-gray-100">
                <Link
                  to="/compare"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between text-sm font-semibold text-gray-600 py-1"
                >
                  <span>{t("compare")}</span>
                  <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full text-xs">
                    {compareList.length}
                  </span>
                </Link>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center mt-2 font-bold bg-pitch-green text-white px-4 py-2 rounded-full text-xs shadow-xs"
                >
                  {t("loginRegister")}
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
