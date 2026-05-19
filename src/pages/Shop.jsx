import React, { useState, useEffect, useMemo } from "react";
import { useLocation, useSearchParams, Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";
import { Star, ShoppingCart, Heart, RefreshCw, SlidersHorizontal, ArrowDownAZ, Search, X } from "lucide-react";

export default function Shop() {
  const { language, t } = useLanguage();
  const { addToCart, toggleWishlist, wishlist, toggleCompare, compareList } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "all");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [priceRange, setPriceRange] = useState(6000);
  const [selectedRating, setSelectedRating] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const [currentPage, setCurrentPage] = useState(1);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Sync state if searchParams change
  useEffect(() => {
    const catParam = searchParams.get("category");
    const searchParam = searchParams.get("search");
    if (catParam) setSelectedCategory(catParam);
    if (searchParam) setSearchQuery(searchParam);
  }, [searchParams]);

  // Categories list
  const categories = [
    { id: "all", nameEn: "All Products", nameBn: "সব প্রোডাক্ট" },
    { id: "gloves", nameEn: "Goalkeeper Gloves", nameBn: "গোলকিপার গ্লাভস" },
    { id: "boots", nameEn: "Football Boots & Turfs", nameBn: "ফুটবল বুট ও টার্ফ" },
    { id: "jerseys", nameEn: "Kits & Jerseys", nameBn: "জার্সি ও কিটস" },
    { id: "accessories", nameEn: "Gear & Protection", nameBn: "এক্সেসরিজ ও প্রটেকশন" }
  ];

  // Brands list
  const brands = ["all", "Rohan Elite", "AeroGrip", "Striker", "Rohan Active", "Rohan Protection"];

  // Filter & Sort Calculation
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search Query Filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.nameBn.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Category Filter
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Brand Filter
    if (selectedBrand !== "all") {
      result = result.filter((p) => p.brand === selectedBrand);
    }

    // Price Filter
    result = result.filter((p) => (p.salePrice || p.price) <= priceRange);

    // Rating Filter
    if (selectedRating !== "all") {
      result = result.filter((p) => p.rating >= parseFloat(selectedRating));
    }

    // Sorting logic
    if (sortBy === "priceLowHigh") {
      result.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
    } else if (sortBy === "priceHighLow") {
      result.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
    } else if (sortBy === "newest") {
      result.sort((a, b) => b.id - a.id);
    } else if (sortBy === "popular") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [selectedCategory, selectedBrand, priceRange, selectedRating, sortBy, searchQuery]);

  // Reset page on search or filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedBrand, priceRange, selectedRating, sortBy, searchQuery]);

  const itemsPerPage = 6;
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const clearFilters = () => {
    setSelectedCategory("all");
    setSelectedBrand("all");
    setPriceRange(6000);
    setSelectedRating("all");
    setSortBy("default");
    setSearchQuery("");
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-screen">
      
      {/* Search Input Banner */}
      <div className="mb-8 max-w-xl mx-auto">
        <form onSubmit={(e) => e.preventDefault()} className="relative w-full shadow-xs">
          <input
            type="text"
            placeholder={t("searchPlaceholder")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs py-3 pl-4 pr-12 border border-gray-200 rounded-full focus:outline-hidden focus:ring-2 focus:ring-pitch-green focus:border-transparent transition-all"
          />
          <Search size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
        </form>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* DESKTOP SIDEBAR FILTERS PANEL */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="border border-gray-100 p-6 rounded-2xl bg-white space-y-6 sticky top-24">
            
            <div className="flex justify-between items-center pb-4 border-b border-gray-100">
              <h3 className="font-extrabold text-sm uppercase tracking-wider text-gray-800 flex items-center gap-2">
                <SlidersHorizontal size={16} className="text-pitch-green" />
                <span>{t("filterTitle")}</span>
              </h3>
              <button 
                onClick={clearFilters}
                className="text-[10px] font-bold text-soccer-orange hover:underline cursor-pointer"
              >
                {t("clearAll")}
              </button>
            </div>

            {/* Category Filter */}
            <div className="space-y-2.5">
              <h4 className="font-bold text-xs uppercase tracking-wider text-gray-700">{t("categoryFilter")}</h4>
              <div className="flex flex-col gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setSearchParams(cat.id === "all" ? {} : { category: cat.id });
                    }}
                    className={`text-left text-xs py-1 px-2.5 rounded-lg transition-colors cursor-pointer ${
                      selectedCategory === cat.id 
                        ? "bg-pitch-green text-white font-semibold" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {language === "en" ? cat.nameEn : cat.nameBn}
                  </button>
                ))}
              </div>
            </div>

            {/* Brand Filter */}
            <div className="space-y-2.5 pt-4 border-t border-gray-50">
              <h4 className="font-bold text-xs uppercase tracking-wider text-gray-700">{t("brandFilter")}</h4>
              <div className="flex flex-col gap-1.5">
                {brands.map((brand) => (
                  <button
                    key={brand}
                    onClick={() => setSelectedBrand(brand)}
                    className={`text-left text-xs py-1 px-2.5 rounded-lg transition-colors cursor-pointer ${
                      selectedBrand === brand 
                        ? "bg-pitch-green text-white font-semibold" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {brand === "all" ? (language === "en" ? "All Brands" : "সব ব্র্যান্ড") : brand}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="space-y-2.5 pt-4 border-t border-gray-50">
              <div className="flex justify-between items-center text-xs font-bold text-gray-700">
                <span>{t("priceRange")}</span>
                <span className="text-pitch-green">৳{priceRange}</span>
              </div>
              <input
                type="range"
                min="500"
                max="6000"
                step="100"
                value={priceRange}
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
                className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-pitch-green"
              />
              <div className="flex justify-between text-[10px] text-gray-400 font-bold">
                <span>৳৫০০</span>
                <span>৳৬,০০০</span>
              </div>
            </div>

            {/* Rating Filter */}
            <div className="space-y-2.5 pt-4 border-t border-gray-50">
              <h4 className="font-bold text-xs uppercase tracking-wider text-gray-700">{t("ratingFilter")}</h4>
              <div className="flex flex-col gap-1.5">
                {["all", "4.8", "4.6", "4.0"].map((rate) => (
                  <button
                    key={rate}
                    onClick={() => setSelectedRating(rate)}
                    className={`text-left text-xs py-1 px-2.5 rounded-lg transition-colors flex items-center gap-1 cursor-pointer ${
                      selectedRating === rate 
                        ? "bg-pitch-green text-white font-semibold" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {rate === "all" ? (
                      <span>{language === "en" ? "All Ratings" : "সব রেটিং"}</span>
                    ) : (
                      <>
                        <span className="font-bold">{rate}+</span>
                        <Star size={11} fill="currentColor" className="text-amber-500" />
                      </>
                    )}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </aside>

        {/* MOBILE FILTER MODAL TRIGGER ROW */}
        <div className="lg:hidden flex items-center justify-between bg-gray-50 border border-gray-200 p-3 rounded-xl mb-4">
          <button
            onClick={() => setShowMobileFilters(true)}
            className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer"
          >
            <SlidersHorizontal size={16} className="text-pitch-green" />
            <span>{t("filterTitle")}</span>
          </button>
          <span className="text-[10px] font-bold text-gray-500">
            {t("showingResults", { count: filteredProducts.length })}
          </span>
        </div>

        {/* MAIN PRODUCT GRID CATALOG */}
        <main className="flex-1">
          
          {/* Header Row */}
          <div className="hidden lg:flex items-center justify-between pb-4 border-b border-gray-100 mb-6 text-xs">
            <span className="font-bold text-gray-500">
              {t("showingResults", { count: filteredProducts.length })}
            </span>
            
            <div className="flex items-center gap-2">
              <ArrowDownAZ size={14} className="text-gray-400" />
              <span className="text-gray-500 font-bold">{t("sortBy")}:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white border border-gray-200 py-1.5 pl-2 pr-6 rounded-lg text-gray-700 font-semibold focus:outline-hidden focus:ring-1 focus:ring-pitch-green"
              >
                <option value="default">{t("sortDefault")}</option>
                <option value="priceLowHigh">{t("sortPriceLowHigh")}</option>
                <option value="priceHighLow">{t("sortPriceHighLow")}</option>
                <option value="newest">{t("sortNewest")}</option>
                <option value="popular">{t("sortPopular")}</option>
              </select>
            </div>
          </div>

          {/* Grid list */}
          {paginatedProducts.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-gray-200 rounded-3xl space-y-4">
              <div className="text-3xl">📭</div>
              <h4 className="font-bold text-gray-800">{language === "en" ? "No products match your filters." : "ফিল্টারের সাথে কোনো প্রোডাক্ট মিলছে না।"}</h4>
              <button 
                onClick={clearFilters}
                className="text-xs font-bold bg-pitch-green text-white px-5 py-2 rounded-full hover:bg-pitch-green-dark"
              >
                {t("clearAll")}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {paginatedProducts.map((p) => {
                const hasWishlisted = wishlist.some((item) => item.id === p.id);
                const hasCompared = compareList.some((item) => item.id === p.id);

                return (
                  <div key={p.id} className="premium-card relative group flex flex-col justify-between overflow-hidden">
                    {/* Discount Tag */}
                    {p.discountPercent && (
                      <span className="absolute top-3 left-3 bg-soccer-orange text-white text-[9px] font-extrabold px-2 py-1 rounded-md z-10 shadow-sm">
                        -{p.discountPercent}% OFF
                      </span>
                    )}

                    {/* Quick actions hover overlay */}
                    <div className="absolute top-3 right-3 flex flex-col gap-1.5 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => toggleWishlist(p)}
                        className={`h-8 w-8 rounded-full bg-white hover:bg-gray-50 flex items-center justify-center shadow-md transition-colors cursor-pointer ${hasWishlisted ? 'text-red-500' : 'text-gray-400'}`}
                      >
                        <Heart size={15} fill={hasWishlisted ? "currentColor" : "none"} />
                      </button>
                      <button 
                        onClick={() => toggleCompare(p)}
                        className={`h-8 w-8 rounded-full bg-white hover:bg-gray-50 flex items-center justify-center shadow-md transition-colors cursor-pointer ${hasCompared ? 'text-pitch-green' : 'text-gray-400'}`}
                        title={t("compare")}
                      >
                        <RefreshCw size={14} />
                      </button>
                    </div>

                    <Link to={`/product/${p.id}`} className="block overflow-hidden bg-gray-50 aspect-square cursor-pointer">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>

                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-extrabold text-pitch-green tracking-wider">{p.brand}</span>
                        <Link to={`/product/${p.id}`} className="block mt-1 font-bold text-xs text-gray-800 hover:text-pitch-green transition-colors cursor-pointer">
                          {language === "en" ? p.name : p.nameBn}
                        </Link>
                        <div className="flex items-center gap-1.5 mt-2">
                          <div className="flex items-center text-amber-500">
                            <Star size={12} fill="currentColor" />
                            <span className="text-[11px] font-extrabold ml-0.5">{p.rating}</span>
                          </div>
                          <span className="text-gray-300 text-xs">|</span>
                          <span className="text-gray-500 text-[10px] font-medium">{p.reviewsCount} {t("reviews")}</span>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between">
                        <div>
                          {p.discountPercent ? (
                            <>
                              <span className="text-xs text-gray-400 line-through block">৳{p.price}</span>
                              <span className="text-sm font-extrabold text-pitch-green">৳{p.salePrice}</span>
                            </>
                          ) : (
                            <span className="text-sm font-extrabold text-pitch-green">৳{p.price}</span>
                          )}
                        </div>
                        
                        <button 
                          onClick={() => addToCart(p, 1)}
                          className="h-8 w-8 bg-pitch-green hover:bg-pitch-green-dark text-white rounded-full flex items-center justify-center shadow-md transition-all hover:scale-105 cursor-pointer"
                          title={t("addToCart")}
                        >
                          <ShoppingCart size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination Tabs */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-12">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="h-8 px-3 rounded-lg border border-gray-300 text-xs font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-50 cursor-pointer"
              >
                {language === "en" ? "Prev" : "আগের"}
              </button>
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`h-8 w-8 rounded-lg text-xs font-bold cursor-pointer ${
                    currentPage === i + 1 
                      ? "bg-pitch-green text-white" 
                      : "border border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="h-8 px-3 rounded-lg border border-gray-300 text-xs font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-50 cursor-pointer"
              >
                {language === "en" ? "Next" : "পরের"}
              </button>
            </div>
          )}

        </main>
      </div>

      {/* MOBILE FILTERS SHEET MODAL */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowMobileFilters(false)} />
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-xs bg-white p-6 shadow-2xl flex flex-col gap-6 overflow-y-auto">
              
              <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                <h3 className="font-extrabold text-sm uppercase text-gray-800 flex items-center gap-2">
                  <SlidersHorizontal size={16} />
                  <span>{t("filterTitle")}</span>
                </h3>
                <button onClick={() => setShowMobileFilters(false)} className="text-gray-400">
                  <X size={20} />
                </button>
              </div>

              {/* Category Filter */}
              <div className="space-y-2">
                <h4 className="font-bold text-xs uppercase text-gray-700">{t("categoryFilter")}</h4>
                <div className="flex flex-col gap-1.5">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        setSearchParams(cat.id === "all" ? {} : { category: cat.id });
                        setShowMobileFilters(false);
                      }}
                      className={`text-left text-xs py-1.5 px-3 rounded-lg ${
                        selectedCategory === cat.id ? "bg-pitch-green text-white font-bold" : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {language === "en" ? cat.nameEn : cat.nameBn}
                    </button>
                  ))}
                </div>
              </div>

              {/* Brand Filter */}
              <div className="space-y-2 pt-4 border-t border-gray-100">
                <h4 className="font-bold text-xs uppercase text-gray-700">{t("brandFilter")}</h4>
                <div className="flex flex-col gap-1.5">
                  {brands.map((b) => (
                    <button
                      key={b}
                      onClick={() => {
                        setSelectedBrand(b);
                        setShowMobileFilters(false);
                      }}
                      className={`text-left text-xs py-1.5 px-3 rounded-lg ${
                        selectedBrand === b ? "bg-pitch-green text-white font-bold" : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {b === "all" ? (language === "en" ? "All Brands" : "সব ব্র্যান্ড") : b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="space-y-2 pt-4 border-t border-gray-100">
                <div className="flex justify-between text-xs font-bold text-gray-700">
                  <span>{t("priceRange")}</span>
                  <span>৳{priceRange}</span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="6000"
                  step="100"
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                  className="w-full accent-pitch-green"
                />
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
