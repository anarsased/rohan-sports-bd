import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { MessageSquare, Send, X } from "lucide-react";

export default function WhatsAppFloat() {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      const encodedMsg = encodeURIComponent(message.trim());
      // Real WhatsApp API redirection link (Rohan Sports BD official number)
      const whatsappUrl = `https://wa.me/8801749768911?text=${encodedMsg}`;
      window.open(whatsappUrl, "_blank");
      setMessage("");
      setIsOpen(false);
    }
  };

  return (
    <div className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {/* Expanded Widget Chat Bubble */}
      {isOpen && (
        <div className="mb-3 w-72 sm:w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden slide-in-up">
          
          {/* Header */}
          <div className="bg-pitch-green p-4 text-white flex justify-between items-center">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="h-9 w-9 bg-white/10 rounded-full flex items-center justify-center font-bold text-sm">
                  RS
                </div>
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-400 border border-white"></span>
              </div>
              <div>
                <h4 className="font-bold text-xs">Rohan Sports BD Support</h4>
                <p className="text-[10px] text-emerald-100">
                  {language === "en" ? "Online | Sells Elite Goalkeeper Gloves" : "অনলাইন | এলিট গোলকিপার গ্লাভস শপ"}
                </p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-gray-200 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body Message */}
          <div className="bg-gray-50 p-4 text-xs space-y-3 max-h-48 overflow-y-auto">
            <div className="bg-white p-3 rounded-xl rounded-tl-none shadow-xs border border-gray-100 max-w-[85%] text-gray-700">
              {language === "en" 
                ? "Assalamu Alaikum! How can we help you choose your goalkeeper gloves or sports boots today?" 
                : "আসসালামু আলাইকুম! আজকে আপনার গোলকিপার গ্লাভস বা বুট সাইজ বেছে নিতে কীভাবে সাহায্য করতে পারি?"}
            </div>
          </div>

          {/* Form Input */}
          <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-gray-100 flex items-center gap-2">
            <input
              type="text"
              placeholder={language === "en" ? "Type a message..." : "মেসেজ লিখুন..."}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="grow text-xs border border-gray-200 rounded-full px-3.5 py-2 focus:outline-hidden focus:ring-1 focus:ring-pitch-green focus:border-transparent"
              required
            />
            <button
              type="submit"
              className="h-8 w-8 rounded-full bg-emerald-500 hover:bg-emerald-600 flex items-center justify-center text-white shrink-0 shadow-sm transition-colors cursor-pointer"
            >
              <Send size={14} />
            </button>
          </form>

        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="h-12 w-12 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-2xl pulse-glow hover:scale-105 transition-all cursor-pointer"
        title="WhatsApp Support"
      >
        <MessageSquare size={22} />
      </button>
    </div>
  );
}
