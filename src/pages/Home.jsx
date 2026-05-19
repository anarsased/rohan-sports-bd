import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";
import { ChevronLeft, ChevronRight, ShoppingCart, Heart, RefreshCw, Star, ArrowRight, ShieldCheck, Flame } from "lucide-react";

export default function Home() {
  const { language, t } = useLanguage();
  const { addToCart, toggleWishlist, wishlist, toggleCompare, compareList } = useCart();
  
  // Hero Slider State
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroSlides = [
    {
      title: t("heroTitle1"),
      subtitle: t("heroSubtitle1"),
      image: "https://images.unsplash.com/photo-1606907297371-460614f09d1c?auto=format&fit=crop&q=80&w=1200",
      cta: t("shopNow"),
      path: "/shop?category=gloves",
      badgeEn: "🧤 GERMAN CONTACT LATEX",
      badgeBn: "🧤 জার্মান কন্টাক্ট ল্যাটেক্স"
    },
    {
      title: t("heroTitle2"),
      subtitle: t("heroSubtitle2"),
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1200",
      cta: t("shopNow"),
      path: "/shop?category=boots",
      badgeEn: "👟 DYNAMIC MULTI-STUD TF",
      badgeBn: "👟 ডাইনামিক মাল্টি-স্টাড টার্ফ"
    }
  ];

  // Autoplay Hero Slider
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(slideTimer);
  }, [heroSlides.length]);

  // Flash Sale Timer State
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 34, seconds: 22 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          clearInterval(timer);
          return prev;
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num) => String(num).padStart(2, "0");

  const categories = [
    { id: "gloves", name: t("categories").split("/")[0] || "Gloves", nameEn: "Goalkeeper Gloves", nameBn: "গোলকিপার গ্লাভস", icon: "🧤", bg: "bg-emerald-50 text-emerald-800" },
    { id: "boots", name: "Boots", nameEn: "Turf Shoes & Boots", nameBn: "ফুটবল বুট ও টার্ফ", icon: "👟", bg: "bg-orange-50 text-orange-800" },
    { id: "jerseys", name: "Jerseys", nameEn: "Club Kits & Jerseys", nameBn: "জার্সি ও কিটস", icon: "👕", bg: "bg-blue-50 text-blue-800" },
    { id: "accessories", name: "Accessories", nameEn: "Gear & Protection", nameBn: "এক্সেসরিজ ও প্রটেকশন", icon: "⚽", bg: "bg-purple-50 text-purple-800" }
  ];

  // Featured lists
  const flashSaleProducts = products.filter((p) => p.flashSale);
  const bestSellers = products.filter((p) => p.bestSeller);
  const newArrivals = products.slice(0, 4);

  // Reviews slider
  const reviews = [
    { name: "Sabbir Al-Hadi", role: "BKSP Goalkeeper Coach", quote: "The latex foam quality on the Rohan Elite Pro gloves is outstanding. Easily rivals premium international brands at half the price.", quoteBn: "রোহান এলিট প্রোর ল্যাটেক্স কোয়ালিটি অত্যন্ত চমৎকার। অর্ধেক দামে এটি যেকোনো আন্তর্জাতিক ব্র্যান্ডকে টক্কর দেওয়ার মতো।" },
    { name: "Imtiaz Ahmed", role: "Dhaka League Keeper", quote: "Stunning grip on muddy pitches during the monsoon season. Extremely satisfied with the negative cut fitting.", quoteBn: "বর্ষার সময় কর্দমাক্ত পিচেও দারুণ গ্রিপ পেয়েছি। নেগেটিভ কাটের ফিটিংস নিয়ে আমি শতভাগ সন্তুষ্ট।" }
  ];
  const [currentReview, setCurrentReview] = useState(0);

  return (
    <div className="bg-white pb-12">
      
      {/* 1. Improved Premium Hero Banner Carousel */}
      <section className="relative h-[450px] md:h-[540px] overflow-hidden bg-gray-950">
        
        {/* Slide layers */}
        {heroSlides.map((slide, idx) => {
          const isActive = currentSlide === idx;
          return (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {/* Background Image with scale effect */}
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-40 transform scale-102 hover:scale-100 transition-transform duration-10000"
                style={{ backgroundImage: `url(${slide.image})` }}
              />
              {/* Pitch-Dark Stadium overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/75 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/30 via-transparent to-transparent" />

              {/* Contents block */}
              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-start text-white">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-extrabold bg-pitch-green text-emerald-300 uppercase tracking-widest border border-emerald-500/20 mb-4 shadow-sm animate-pulse">
                  {language === "en" ? slide.badgeEn : slide.badgeBn}
                </span>
                
                <h1 className="text-3xl sm:text-4xl md:text-6xl font-black max-w-2xl leading-none tracking-tight uppercase [text-shadow:_0_2px_10px_rgba(0,0,0,0.5)]">
                  {slide.title}
                </h1>
                
                <p className="mt-4 text-xs md:text-sm text-gray-300 max-w-lg leading-relaxed font-medium">
                  {slide.subtitle}
                </p>
                
                <div className="mt-8">
                  <Link 
                    to={slide.path} 
                    className="group/btn px-8 py-3.5 rounded-full bg-soccer-orange hover:bg-soccer-orange-hover text-white text-xs font-black uppercase tracking-widest flex items-center gap-2 shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] hover:scale-102 transition-all cursor-pointer duration-300"
                  >
                    <span>{slide.cta}</span>
                    <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}

        {/* Carousel arrows */}
        <button 
          onClick={() => setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1))}
          className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all cursor-pointer z-20"
        >
          <ChevronLeft size={20} />
        </button>
        <button 
          onClick={() => setCurrentSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1))}
          className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all cursor-pointer z-20"
        >
          <ChevronRight size={20} />
        </button>

        {/* Dynamic segmented progress dots indicator bar */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5 z-20">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className="group p-1.5 cursor-pointer"
            >
              <div className={`h-1.5 rounded-full transition-all duration-500 ${
                currentSlide === idx ? 'bg-soccer-orange w-10' : 'bg-white/30 hover:bg-white/60 w-4'
              }`} />
            </button>
          ))}
        </div>

      </section>

      {/* 2. Featured Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <h2 className="text-xl md:text-2xl font-extrabold text-gray-800 tracking-tight text-center mb-8">
          {t("featuredCategories")}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.id}`}
              className="p-5 rounded-2xl border border-gray-100 hover:border-pitch-green/20 hover:shadow-lg transition-all bg-white flex flex-col items-center justify-center text-center group cursor-pointer"
            >
              <span className="text-3xl mb-3 transform group-hover:scale-110 transition-transform">{cat.icon}</span>
              <h3 className="font-extrabold text-xs text-gray-800 uppercase tracking-wider group-hover:text-pitch-green transition-colors">
                {language === "en" ? cat.nameEn : cat.nameBn}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Flash Sale Countdown & Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="bg-orange-50 border border-orange-200 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-soccer-orange text-white rounded-xl flex items-center justify-center shadow-md animate-pulse">
              <Flame size={20} />
            </div>
            <div>
              <h2 className="text-lg md:text-xl font-extrabold text-gray-800 tracking-tight flex items-center gap-2">
                <span>{t("flashSale")}</span>
                <span className="bg-soccer-orange text-white text-[10px] font-extrabold px-2 py-0.5 rounded-sm">HOT</span>
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                {language === "en" ? "Exclusive goalkeeper glove drops & turf shoe deals" : "গোলকিপার গ্লাভস ও টার্ফ শুয়ে প্রিমিয়াম ছাড়"}
              </p>
            </div>
          </div>

          {/* Countdown Clock */}
          <div className="flex items-center gap-2.5">
            <span className="text-xs text-gray-500 font-bold mr-1">{t("endsIn")}:</span>
            <div className="flex items-center gap-1">
              <div className="h-9 w-9 bg-gray-900 text-white rounded-lg flex items-center justify-center font-extrabold text-sm shadow-xs">{formatNumber(timeLeft.hours)}</div>
              <span className="text-gray-900 font-extrabold text-sm">:</span>
              <div className="h-9 w-9 bg-gray-900 text-white rounded-lg flex items-center justify-center font-extrabold text-sm shadow-xs">{formatNumber(timeLeft.minutes)}</div>
              <span className="text-gray-900 font-extrabold text-sm">:</span>
              <div className="h-9 w-9 bg-gray-900 text-white rounded-lg flex items-center justify-center font-extrabold text-sm shadow-xs">{formatNumber(timeLeft.seconds)}</div>
            </div>
          </div>
        </div>

        {/* Flash Sale Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {flashSaleProducts.slice(0, 4).map((p) => {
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
                  >
                    <RefreshCw size={14} />
                  </button>
                </div>

                {/* Image Section */}
                <Link to={`/product/${p.id}`} className="block overflow-hidden bg-gray-50 aspect-square cursor-pointer">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                {/* Details Section */}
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
                      <span className="text-xs text-gray-400 line-through block">৳{p.price}</span>
                      <span className="text-sm font-extrabold text-pitch-green">৳{p.salePrice}</span>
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
      </section>

      {/* 4. Best Sellers & New Arrivals Sections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-8">
          <h2 className="text-xl md:text-2xl font-extrabold text-gray-800 tracking-tight">
            {t("bestSellers")}
          </h2>
          <Link to="/shop" className="text-xs font-bold text-pitch-green hover:text-pitch-green-dark flex items-center gap-1 cursor-pointer">
            <span>{language === "en" ? "View All" : "সব দেখুন"}</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.slice(0, 4).map((p) => {
            const hasWishlisted = wishlist.some((item) => item.id === p.id);
            
            return (
              <div key={p.id} className="premium-card relative group flex flex-col justify-between overflow-hidden">
                <div className="absolute top-3 right-3 flex flex-col gap-1.5 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => toggleWishlist(p)}
                    className={`h-8 w-8 rounded-full bg-white hover:bg-gray-50 flex items-center justify-center shadow-md cursor-pointer ${hasWishlisted ? 'text-red-500' : 'text-gray-400'}`}
                  >
                    <Heart size={15} fill={hasWishlisted ? "currentColor" : "none"} />
                  </button>
                </div>

                <Link to={`/product/${p.id}`} className="block overflow-hidden bg-gray-50 aspect-square">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-extrabold text-pitch-green tracking-wider">{p.brand}</span>
                    <Link to={`/product/${p.id}`} className="block mt-1 font-bold text-xs text-gray-800 hover:text-pitch-green transition-colors">
                      {language === "en" ? p.name : p.nameBn}
                    </Link>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between">
                    <div>
                      <span className="text-sm font-extrabold text-pitch-green">৳{p.salePrice || p.price}</span>
                    </div>
                    
                    <button 
                      onClick={() => addToCart(p, 1)}
                      className="h-8 w-8 bg-pitch-green hover:bg-pitch-green-dark text-white rounded-full flex items-center justify-center shadow-md cursor-pointer"
                    >
                      <ShoppingCart size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="bg-gray-50 border-t border-b border-gray-100 mt-20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl md:text-2xl font-extrabold text-gray-800 tracking-tight text-center mb-12">
            {t("whyChooseUs")}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-xs border border-gray-100/60 text-center">
              <span className="text-3xl">🧤</span>
              <h3 className="font-extrabold text-xs uppercase tracking-wider text-gray-800 mt-4 mb-2">{t("why1Title")}</h3>
              <p className="text-[11px] text-gray-500 leading-relaxed">{t("why1Desc")}</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-xs border border-gray-100/60 text-center">
              <span className="text-3xl">🚀</span>
              <h3 className="font-extrabold text-xs uppercase tracking-wider text-gray-800 mt-4 mb-2">{t("why2Title")}</h3>
              <p className="text-[11px] text-gray-500 leading-relaxed">{t("why2Desc")}</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-xs border border-gray-100/60 text-center">
              <span className="text-3xl">💳</span>
              <h3 className="font-extrabold text-xs uppercase tracking-wider text-gray-800 mt-4 mb-2">{t("why3Title")}</h3>
              <p className="text-[11px] text-gray-500 leading-relaxed">{t("why3Desc")}</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-xs border border-gray-100/60 text-center">
              <span className="text-3xl">⚽</span>
              <h3 className="font-extrabold text-xs uppercase tracking-wider text-gray-800 mt-4 mb-2">{t("why4Title")}</h3>
              <p className="text-[11px] text-gray-500 leading-relaxed">{t("why4Desc")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Customer Reviews Slider */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-20 text-center">
        <h2 className="text-xl md:text-2xl font-extrabold text-gray-800 tracking-tight mb-8">
          {t("customerReviews")}
        </h2>

        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-md relative">
          <span className="text-4xl text-pitch-green-light opacity-25 font-serif absolute top-4 left-6">“</span>
          
          <p className="text-xs md:text-sm text-gray-600 leading-relaxed italic max-w-2xl mx-auto">
            {language === "en" ? reviews[currentReview].quote : reviews[currentReview].quoteBn}
          </p>

          <div className="mt-6 flex flex-col items-center">
            <div className="flex items-center gap-1 text-amber-500 mb-2">
              {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
            </div>
            <h4 className="font-extrabold text-xs text-gray-800 tracking-tight">{reviews[currentReview].name}</h4>
            <span className="text-[10px] font-medium text-pitch-green mt-0.5">{reviews[currentReview].role}</span>
            <span className="text-[9px] text-gray-400 bg-gray-50 border border-gray-200 px-2 py-0.5 rounded-full mt-2 font-bold flex items-center gap-1">
              <ShieldCheck size={10} className="text-emerald-500" />
              <span>{t("verifiedBuyer")}</span>
            </span>
          </div>

          {/* Dots Nav */}
          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentReview(i)}
                className={`h-2 w-2 rounded-full cursor-pointer transition-all ${currentReview === i ? 'bg-pitch-green w-4' : 'bg-gray-300'}`}
              />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
