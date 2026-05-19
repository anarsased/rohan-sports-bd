import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";

export default function ContactUs() {
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.message) {
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 min-h-screen space-y-12">
      
      {/* Page Header */}
      <div className="text-center space-y-3">
        <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 tracking-tight uppercase">
          {t("contactUs")}
        </h1>
        <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
          {language === "en"
            ? "Have questions about sizes, cuts, or shipping fees? Drop us a line below."
            : "গোলকিপার গ্লাভস সাইজ বা কুরিয়ার চার্জ নিয়ে জানতে আমাদের মেসেজ পাঠান।"}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT 5 COLS: Direct Contact Info & Widgets */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-gray-100 p-6 md:p-8 rounded-3xl shadow-xs space-y-6">
            <h3 className="font-extrabold text-base text-gray-800 tracking-tight">Direct Support Channels</h3>
            
            <div className="space-y-4 text-xs text-gray-600">
              <div className="flex items-start gap-3">
                <MapPin className="text-pitch-green shrink-0 mt-0.5" size={16} />
                <div>
                  <span className="font-bold text-gray-800 block">Our Location</span>
                  <span>Shop No. 3066, 3rd Floor, Gulistan Samabaya Twin Tower Sports Market, Dhaka, Bangladesh</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="text-pitch-green shrink-0 mt-0.5" size={16} />
                <div>
                  <span className="font-bold text-gray-800 block">Hotline Phone</span>
                  <span>+880 1749-768911 (or 01824-452317)</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="text-pitch-green shrink-0 mt-0.5" size={16} />
                <div>
                  <span className="font-bold text-gray-800 block">Email Address</span>
                  <span>nurrohan735@gmail.com</span>
                </div>
              </div>
            </div>

            {/* Quick Links button widgets */}
            <div className="pt-6 border-t border-gray-100 grid grid-cols-2 gap-2 text-xs">
              <a
                href="https://wa.me/8801749768911"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold cursor-pointer transition-colors"
              >
                <MessageSquare size={14} />
                <span>WhatsApp</span>
              </a>
              <a
                href="https://facebook.com/profile.php?id=61585159661597"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold cursor-pointer transition-colors"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z"/></svg>
                <span>{t("messengerUs")}</span>
              </a>
            </div>

          </div>
        </div>

        {/* RIGHT 7 COLS: Interactive contact form */}
        <div className="lg:col-span-7 bg-white border border-gray-100 p-6 md:p-8 rounded-3xl shadow-xs space-y-6">
          <h3 className="font-extrabold text-base text-gray-800 tracking-tight">Send Us an Email</h3>
          
          <form onSubmit={handleSubmit} className="space-y-4 text-xs text-gray-600">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-gray-600 mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full text-xs p-3 border border-gray-200 rounded-xl focus:ring-1 focus:ring-pitch-green focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block font-bold text-gray-600 mb-1">Your Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full text-xs p-3 border border-gray-200 rounded-xl focus:ring-1 focus:ring-pitch-green focus:outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-gray-600 mb-1">Subject</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full text-xs p-3 border border-gray-200 rounded-xl focus:ring-1 focus:ring-pitch-green focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-600 mb-1">Message *</label>
              <textarea
                rows="4"
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full text-xs p-3 border border-gray-200 rounded-xl focus:ring-1 focus:ring-pitch-green focus:outline-hidden"
              />
            </div>

            <button
              type="submit"
              className="py-3 px-8 rounded-full glow-btn-orange text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Send size={13} />
              <span>Send Message</span>
            </button>

            {submitted && (
              <p className="text-[10px] text-emerald-600 font-bold mt-2">
                Your message has been submitted. Our athlete representative will email you back within 24 hours.
              </p>
            )}
          </form>
        </div>

      </div>

      {/* Embedded Simulated Google Map */}
      <div className="bg-gray-100 rounded-3xl border border-gray-200/80 overflow-hidden shadow-xs">
        <div className="h-64 md:h-80 w-full relative flex items-center justify-center bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px]">
          {/* Mock Map graphics */}
          <div className="absolute inset-0 bg-emerald-500/5 mix-blend-multiply" />
          <div className="relative text-center space-y-2.5 z-10 p-6 bg-white/80 backdrop-blur-xs rounded-2xl shadow-md border border-white">
            <MapPin size={24} className="text-pitch-green mx-auto" />
            <h4 className="font-extrabold text-xs text-gray-800 uppercase tracking-wider">Rohan Sports BD Showroom</h4>
            <p className="text-[10px] text-gray-500">Shop No. 3066, 3rd Floor, Gulistan Samabaya Twin Tower Sports Market, Dhaka, Bangladesh</p>
          </div>
        </div>
      </div>

    </div>
  );
}
