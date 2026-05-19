import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { ShieldCheck, Target, Eye, Users } from "lucide-react";

export default function AboutUs() {
  const { language, t } = useLanguage();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 min-h-screen space-y-12">
      
      {/* Page Header */}
      <div className="text-center space-y-3">
        <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 tracking-tight uppercase">
          {t("aboutUs")}
        </h1>
        <p className="text-xs text-gray-500 max-w-md mx-auto leading-relaxed">
          {language === "en" 
            ? "Bridging global sports engineering with local grassroots champions in Bangladesh." 
            : "বিশ্বমানের খেলার সরঞ্জাম বাংলাদেশের তৃণমূল খেলোয়াড়দের কাছে পৌঁছে দেওয়া।"}
        </p>
      </div>

      {/* Brand Story block with Image background mockup */}
      <div className="bg-gray-50 p-6 md:p-10 rounded-3xl border border-gray-100 flex flex-col md:flex-row items-center gap-8 shadow-xs">
        <div className="grow space-y-4 max-w-xl text-xs md:text-sm text-gray-600 leading-relaxed">
          <h2 className="text-lg md:text-xl font-extrabold text-gray-800 tracking-tight">
            {language === "en" ? "Our Story" : "আমাদের গল্প"}
          </h2>
          <p>{t("aboutText")}</p>
          <p>
            {language === "en"
              ? "We understand that standard generic gloves lose grip fast in hot Bangladeshi moisture. That is why we specialize in imported German contact latex foams, professional cuts (negative, roll, hybrid), and rugged turf boots, empowering local talents to shield goals confidently."
              : "আমরা জানি যে সাধারণ গ্লাভসগুলো বাংলাদেশের আবহাওয়ায় খুব দ্রুত গ্রিপ হারিয়ে ফেলে। এই কারণেই আমরা নিয়ে এসেছি বিশেষ জার্মান কন্টাক্ট ল্যাটেক্স ফোম গ্লাভস এবং কৃত্রিম টার্ফে ব্যবহারের উপযোগী প্রফেশনাল বুট।"}
          </p>
        </div>
        <div className="w-full md:w-80 shrink-0 aspect-square rounded-2xl overflow-hidden shadow-md">
          <img
            src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=600"
            alt="Football Pitch"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Mission & Vision Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Mission Box */}
        <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-xs space-y-4">
          <div className="h-10 w-10 bg-emerald-50 text-pitch-green rounded-xl flex items-center justify-center border border-emerald-200">
            <Target size={20} />
          </div>
          <h3 className="font-extrabold text-sm uppercase tracking-wider text-gray-800">{t("mission")}</h3>
          <p className="text-xs text-gray-500 leading-relaxed">{t("missionText")}</p>
        </div>

        {/* Vision Box */}
        <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-xs space-y-4">
          <div className="h-10 w-10 bg-orange-50 text-soccer-orange rounded-xl flex items-center justify-center border border-orange-200">
            <Eye size={20} />
          </div>
          <h3 className="font-extrabold text-sm uppercase tracking-wider text-gray-800">{t("vision")}</h3>
          <p className="text-xs text-gray-500 leading-relaxed">{t("visionText")}</p>
        </div>

      </div>

      {/* Trust Grid Stats */}
      <div className="bg-pitch-green text-white p-8 rounded-3xl grid grid-cols-2 md:grid-cols-4 gap-6 text-center shadow-md">
        <div>
          <span className="text-2xl md:text-3xl font-extrabold block">10,000+</span>
          <span className="text-[10px] text-emerald-100 uppercase font-bold tracking-widest mt-1 block">Goals Guarded</span>
        </div>
        <div>
          <span className="text-2xl md:text-3xl font-extrabold block">100%</span>
          <span className="text-[10px] text-emerald-100 uppercase font-bold tracking-widest mt-1 block">Original Latex</span>
        </div>
        <div>
          <span className="text-2xl md:text-3xl font-extrabold block">64+</span>
          <span className="text-[10px] text-emerald-100 uppercase font-bold tracking-widest mt-1 block">Districts Cargo</span>
        </div>
        <div>
          <span className="text-2xl md:text-3xl font-extrabold block">4.9 ★</span>
          <span className="text-[10px] text-emerald-100 uppercase font-bold tracking-widest mt-1 block">Athlete Reviews</span>
        </div>
      </div>

    </div>
  );
}
