import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function NotFound() {
  const { language, t } = useLanguage();

  return (
    <div className="max-w-md mx-auto px-4 py-20 min-h-screen text-center space-y-6 flex flex-col justify-center items-center">
      
      {/* 404 Soccer Graphic Ball out-of-bounds */}
      <div className="relative">
        <span className="text-8xl md:text-9xl font-black text-gray-150 select-none tracking-tight">404</span>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl animate-bounce">⚽</span>
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="text-lg md:text-xl font-extrabold text-gray-800 tracking-tight uppercase">
          {language === "en" ? "Ball Out of Bounds!" : "বল সাইডলাইনের বাইরে!"}
        </h2>
        <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
          {language === "en"
            ? "Oops! The page you are looking for has been kicked out of the soccer pitch. Let's return to the field."
            : "দুঃখিত! আপনি যে পেজটি খুঁজছেন তা গোলপোস্টের বাইরে চলে গেছে। পুনরায় মাঠে ফিরে যাওয়া যাক।"}
        </p>
      </div>

      <div className="pt-2">
        <Link
          to="/"
          className="inline-block bg-pitch-green hover:bg-pitch-green-dark text-white font-bold text-xs py-3 px-8 rounded-full glow-btn-green uppercase tracking-wider transition-all"
        >
          {t("backHome")}
        </Link>
      </div>

    </div>
  );
}
