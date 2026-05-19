import React, { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useCart } from "../context/CartContext";
import { Search, MapPin, Calendar, ClipboardCheck, CheckCircle, Truck, PackageCheck, AlertCircle, ShoppingBag, ShieldCheck } from "lucide-react";

export default function OrderTracking() {
  const { language, t } = useLanguage();
  const { getOrderByIdOrPhone } = useCart();
  const [searchParams] = useSearchParams();

  // Search input query
  const [query, setQuery] = useState(searchParams.get("id") || "");
  const [searched, setSearched] = useState(!!query);
  const [activeOrder, setActiveOrder] = useState(() => {
    if (query) return getOrderByIdOrPhone(query);
    return null;
  });

  const handleTrackSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      const order = getOrderByIdOrPhone(query);
      setActiveOrder(order);
      setSearched(true);
    }
  };

  const getStatusLabel = (status) => {
    if (status === "delivered") return t("statusDelivered");
    if (status === "shipped") return t("statusShipped");
    if (status === "confirmed") return t("statusConfirmed");
    return t("statusOrdered");
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 min-h-screen space-y-8">
      
      {/* Search Bar Panel */}
      <div className="bg-white border border-gray-100 p-6 md:p-8 rounded-3xl shadow-xl text-center space-y-4">
        <h1 className="text-xl md:text-2xl font-extrabold text-gray-800 tracking-tight">
          {t("trackYourOrder")}
        </h1>
        <p className="text-xs text-gray-500 max-w-sm mx-auto leading-normal">
          {language === "en" 
            ? "Enter your Order ID (e.g. RS-9875) or phone number to check current shipping transit status." 
            : "আপনার অর্ডার আইডি (যেমন: RS-9875) অথবা মোবাইল নম্বর দিয়ে ডেলিভারির বর্তমান অবস্থা জানুন।"}
        </p>

        <form onSubmit={handleTrackSubmit} className="relative max-w-md mx-auto pt-2 flex gap-2">
          <div className="relative grow shadow-xs">
            <input
              type="text"
              placeholder={t("trackInputPlaceholder")}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full text-xs py-3 pl-10 pr-4 border border-gray-200 rounded-xl focus:ring-1 focus:ring-pitch-green focus:outline-hidden"
              required
            />
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
          
          <button
            type="submit"
            className="bg-pitch-green hover:bg-pitch-green-dark text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xl cursor-pointer shrink-0 transition-colors"
          >
            {t("trackBtn")}
          </button>
        </form>
      </div>

      {/* TRACKING TIMELINE DETAILS DISPLAY */}
      {searched && (
        <div className="bg-white border border-gray-100 p-6 md:p-8 rounded-3xl shadow-lg slide-in-up">
          {activeOrder ? (
            <div className="space-y-8">
              
              {/* Order Meta block */}
              <div className="flex flex-wrap justify-between items-center gap-4 pb-5 border-b border-gray-100">
                <div className="text-xs">
                  <span className="text-[10px] text-gray-400 font-bold uppercase block">Tracking Code</span>
                  <span className="font-extrabold text-pitch-green text-sm">{activeOrder.id}</span>
                </div>
                <div className="text-xs">
                  <span className="text-[10px] text-gray-400 font-bold uppercase block">Customer Details</span>
                  <span className="font-bold text-gray-800">{activeOrder.fullName} ({activeOrder.phone})</span>
                </div>
                <div className="text-xs">
                  <span className="text-[10px] text-gray-400 font-bold uppercase block">Shipment Method</span>
                  <span className="font-bold text-gray-800 uppercase">{activeOrder.paymentMethod === "cod" ? "COD Courier" : "Mobile Wallet Paid"}</span>
                </div>
                <div className="text-xs">
                  <span className="text-[10px] text-gray-400 font-bold uppercase block">Active Status</span>
                  <span className="font-extrabold text-pitch-green uppercase bg-emerald-50 px-2 py-0.5 rounded-sm">{getStatusLabel(activeOrder.status)}</span>
                </div>
              </div>

              {/* Pathao / RedX Styled Timeline Logistics */}
              <div className="relative pl-8 border-l-2 border-gray-100 space-y-8 max-w-md mx-auto text-xs py-2">
                
                {/* Step 4: Delivered */}
                <div className="relative">
                  <div className={`absolute -left-[45px] top-0 h-8 w-8 rounded-full border-2 bg-white flex items-center justify-center shadow-md ${
                    activeOrder.status === "delivered" 
                      ? "border-emerald-500 text-emerald-500" 
                      : "border-gray-200 text-gray-400"
                  }`}>
                    <PackageCheck size={16} />
                  </div>
                  <div>
                    <h4 className={`font-extrabold ${activeOrder.status === "delivered" ? "text-emerald-600" : "text-gray-400"}`}>
                      {t("statusDelivered")}
                    </h4>
                    <p className="text-[10px] text-gray-400 mt-1 leading-relaxed">
                      {language === "en" 
                        ? "Cargo package successfully received at customer's delivery hub. Return warranty active for 7 days." 
                        : "পার্সেলটি গ্রাহক সফলভাবে গ্রহণ করেছেন। আগামী ৭ দিনের জন্য পার্সেল রিটার্ন ওয়ারেন্টি প্রযোজ্য থাকবে।"}
                    </p>
                  </div>
                </div>

                {/* Step 3: Shipped & In Transit */}
                <div className="relative">
                  <div className={`absolute -left-[45px] top-0 h-8 w-8 rounded-full border-2 bg-white flex items-center justify-center shadow-md ${
                    ["shipped", "delivered"].includes(activeOrder.status)
                      ? "border-pitch-green text-pitch-green" 
                      : "border-gray-200 text-gray-400"
                  }`}>
                    <Truck size={16} />
                  </div>
                  <div>
                    <h4 className={`font-extrabold ${["shipped", "delivered"].includes(activeOrder.status) ? "text-pitch-green" : "text-gray-400"}`}>
                      {t("statusShipped")}
                    </h4>
                    <p className="text-[10px] text-gray-400 mt-1 leading-relaxed">
                      {language === "en" 
                        ? `Handed over to RedX/Pathao logistics center. In cargo transit to ${activeOrder.district}.` 
                        : `পার্সেলটি রেডএক্স/পাঠাও কুরিয়ার সার্ভিসে হস্তান্তর করা হয়েছে। বর্তমানে জেলা: ${activeOrder.district} অভিমুখে ট্রানজিটে রয়েছে।`}
                    </p>
                  </div>
                </div>

                {/* Step 2: Confirmed */}
                <div className="relative">
                  <div className={`absolute -left-[45px] top-0 h-8 w-8 rounded-full border-2 bg-white flex items-center justify-center shadow-md ${
                    ["confirmed", "shipped", "delivered"].includes(activeOrder.status)
                      ? "border-pitch-green text-pitch-green" 
                      : "border-gray-200 text-gray-400"
                  }`}>
                    <CheckCircle size={16} />
                  </div>
                  <div>
                    <h4 className={`font-extrabold ${["confirmed", "shipped", "delivered"].includes(activeOrder.status) ? "text-pitch-green" : "text-gray-400"}`}>
                      {t("statusConfirmed")}
                    </h4>
                    <p className="text-[10px] text-gray-400 mt-1 leading-relaxed">
                      {language === "en" 
                        ? "Rohan Sports BD customer representative called & verified phone number. Gloves & accessories packaged." 
                        : "রোহান স্পোর্টস বিডি কাস্টমার সার্ভিস থেকে কল দিয়ে অর্ডারটি নিশ্চিত করা হয়েছে এবং পণ্যটি প্যাকেজিং করা হয়েছে।"}
                    </p>
                  </div>
                </div>

                {/* Step 1: Placed */}
                <div className="relative">
                  <div className="absolute -left-[45px] top-0 h-8 w-8 rounded-full border-2 border-pitch-green bg-white flex items-center justify-center text-pitch-green shadow-md">
                    <ClipboardCheck size={16} />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-pitch-green">
                      {t("statusOrdered")}
                    </h4>
                    <p className="text-[10px] text-gray-400 mt-1 leading-relaxed">
                      {language === "en" 
                        ? `Submitting online request with billing address: ${activeOrder.deliveryArea}, ${activeOrder.district}.` 
                        : `অর্ডারটি সফলভাবে গৃহীত হয়েছে। ডেলিভারির ঠিকানা: ${activeOrder.deliveryArea}, ${activeOrder.district}।`}
                    </p>
                  </div>
                </div>

              </div>

              {/* Items Summary in tracker */}
              <div className="bg-gray-50 border border-gray-150 p-5 rounded-2xl space-y-3">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide flex items-center gap-1.5">
                  <ShoppingBag size={12} />
                  <span>Parcel Contents</span>
                </span>
                
                <div className="space-y-2 text-xs">
                  {activeOrder.items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center">
                      <span className="font-bold text-gray-700">{language === "en" ? item.name : item.nameBn} (x{item.quantity})</span>
                      <span className="text-gray-500 font-semibold">Size: {item.selectedSize}</span>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-gray-200/80 flex justify-between font-bold text-gray-800">
                    <span>Total Bill BDT:</span>
                    <span className="text-pitch-green">৳{activeOrder.total}</span>
                  </div>
                </div>
              </div>

            </div>
          ) : (
            /* ORDER NOT FOUND PANEL */
            <div className="text-center py-8 space-y-3">
              <AlertCircle className="mx-auto text-amber-500" size={36} />
              <h4 className="font-bold text-gray-800">{t("orderNotFound")}</h4>
              <p className="text-[11px] text-gray-500 max-w-xs mx-auto">
                {language === "en" 
                  ? "Ensure spelling for Order ID (e.g. RS-9875) matches, or use the phone number keyed during checkout." 
                  : "দয়া করে অর্ডার আইডি (যেমন: RS-9875) সঠিকভাবে লিখুন অথবা আপনার মোবাইল নম্বরটি চেক করুন।"}
              </p>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
