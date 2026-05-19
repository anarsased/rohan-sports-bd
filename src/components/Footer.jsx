import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { Mail, Phone, MapPin, Send, Shield, CheckCircle, ShieldCheck } from "lucide-react";

export default function Footer() {
  const { language, t } = useLanguage();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-24 lg:pb-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Part: Trust Badges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 mb-12 border-b border-gray-800">
          
          <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-800/40">
            <div className="h-12 w-12 rounded-full bg-pitch-green/20 flex items-center justify-center text-pitch-green-light shrink-0">
              <ShieldCheck size={26} className="text-emerald-400" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">
                {language === "en" ? "100% Authentic Products" : "১০০% আসল প্রোডাক্ট"}
              </h4>
              <p className="text-xs text-gray-400">
                {language === "en" ? "Directly imported from original sports brands." : "সরাসরি বিশ্বখ্যাত স্পোর্টস ব্র্যান্ড থেকে আমদানিকৃত।"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-800/40">
            <div className="h-12 w-12 rounded-full bg-pitch-green/20 flex items-center justify-center text-pitch-green-light shrink-0">
              <CheckCircle size={26} className="text-emerald-400" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">
                {language === "en" ? "Fast Dispatch & Cargo" : "দ্রুত ডেলিভারি ও প্যাকেজিং"}
              </h4>
              <p className="text-xs text-gray-400">
                {language === "en" ? "Reliable shipping inside and outside Dhaka City." : "ঢাকার ভেতরে ও বাইরে দ্রুত ও বিশ্বস্ত ডেলিভারি সুবিধা।"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-800/40">
            <div className="h-12 w-12 rounded-full bg-pitch-green/20 flex items-center justify-center text-pitch-green-light shrink-0">
              <Shield size={26} className="text-emerald-400" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">
                {language === "en" ? "Easy Refund & Warranty" : "সহজ রিফান্ড ও রিটার্ন"}
              </h4>
              <p className="text-xs text-gray-400">
                {language === "en" ? "Standard 7-day hassle-free return policy." : "সহজ শর্তে ৭ দিনের রিটার্ন ও রিফান্ড পলিসি।"}
              </p>
            </div>
          </div>

        </div>
 
        {/* Middle Part: Links Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 pb-12">
          
          {/* Col 1: About & Social */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="h-9 w-9 bg-pitch-green rounded-lg flex items-center justify-center text-white font-extrabold text-base border border-soccer-orange shadow-xs">
                RS
              </div>
              <span className="font-extrabold text-base tracking-tight text-white uppercase">
                ROHAN SPORTS
              </span>
            </Link>
            <p className="text-xs text-gray-400 leading-relaxed">
              {t("aboutText").slice(0, 150)}...
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://facebook.com/profile.php?id=61585159661597" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-8 w-8 rounded-full bg-gray-800 hover:bg-pitch-green flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z"/></svg>
              </a>
              <a 
                href="https://youtube.com/@rohansports" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-8 w-8 rounded-full bg-gray-800 hover:bg-pitch-green flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.523 3.54 12 3.54 12 3.54s-7.523 0-9.388.515A3.003 3.003 0 0 0 .502 6.163C0 8.04 0 12 0 12s0 3.96.502 5.837a3.003 3.003 0 0 0 2.11 2.108C4.477 20.46 12 20.46 12 20.46s7.523 0 9.388-.515a3.003 3.003 0 0 0 2.11-2.108C24 15.96 24 12 24 12s0-3.96-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4 tracking-wider uppercase">{t("quickLinks")}</h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/" className="hover:text-soccer-orange transition-colors">{t("home")}</Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-soccer-orange transition-colors">{t("shop")}</Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-soccer-orange transition-colors">{t("faq")}</Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-soccer-orange transition-colors">{t("blog")}</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-soccer-orange transition-colors">{t("aboutUs")}</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-soccer-orange transition-colors">{t("contactUs")}</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Policy / Extra links */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4 tracking-wider uppercase">
              {language === "en" ? "Policies & Terms" : "পলিসি ও শর্তাবলী"}
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/shipping-info" className="hover:text-soccer-orange transition-colors">{t("shippingPolicy")}</Link>
              </li>
              <li>
                <Link to="/return-policy" className="hover:text-soccer-orange transition-colors">{t("returnPolicy")}</Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-soccer-orange transition-colors">{t("privacyPolicy")}</Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-soccer-orange transition-colors">{t("termsConditions")}</Link>
              </li>
              <li>
                <Link to="/track-order" className="hover:text-soccer-orange transition-colors">{t("trackOrder")}</Link>
              </li>
              <li>
                <Link to="/compare" className="hover:text-soccer-orange transition-colors">{t("compareTitle")}</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm tracking-wider uppercase">{t("newsletter")}</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              {t("newsletterSub")}
            </p>
            <form onSubmit={handleSubscribe} className="relative w-full">
              <input
                type="email"
                placeholder={t("enterEmail")}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full text-xs bg-gray-800 border border-gray-700 rounded-lg py-2.5 pl-3.5 pr-12 text-white focus:outline-hidden focus:ring-1 focus:ring-pitch-green focus:border-transparent transition-all"
              />
              <button
                type="submit"
                className="absolute right-1 top-1 h-8 w-8 rounded-md bg-soccer-orange hover:bg-soccer-orange-hover flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <Send size={14} />
              </button>
            </form>
            {subscribed && (
              <p className="text-[10px] text-emerald-400 font-bold">
                {language === "en" ? "Subscribed successfully! Thank you." : "সাবস্ক্রিপশন সফল হয়েছে! ধন্যবাদ।"}
              </p>
            )}
          </div>

        </div>

        {/* Bottom Part: Contact Bar & Copyright */}
        <div className="pt-8 border-t border-gray-800 grid grid-cols-1 md:grid-cols-2 gap-4 items-center text-xs text-gray-500">
          <div className="flex flex-wrap gap-4 md:gap-6 justify-center md:justify-start">
            <div className="flex items-center gap-1.5">
              <Phone size={13} className="text-soccer-orange" />
              <span>+880 1749-768911</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Mail size={13} className="text-soccer-orange" />
              <span>nurrohan735@gmail.com</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin size={13} className="text-soccer-orange" />
              <span>Twin Tower Shop 3066, Gulistan, Dhaka</span>
            </div>
          </div>
          <div className="text-center md:text-right">
            &copy; {new Date().getFullYear()} Rohan Sports BD. {t("allRightsReserved")}
          </div>
        </div>

      </div>
    </footer>
  );
}
