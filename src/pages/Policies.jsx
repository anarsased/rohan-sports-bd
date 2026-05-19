import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { Shield, RefreshCcw, ScrollText, Truck } from "lucide-react";

export default function Policies() {
  const { language, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get("tab") || "return");

  useEffect(() => {
    const tabParam = searchParams.get("tab");
    if (tabParam) setActiveTab(tabParam);
  }, [searchParams]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 min-h-screen space-y-8">
      
      {/* Page Header */}
      <div className="text-center space-y-3">
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight uppercase">
          {language === "en" ? "Store Policies & Guidelines" : "স্টোর পলিসি ও নিয়মাবলী"}
        </h1>
        <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
          {language === "en"
            ? "Your rights as an athlete are protected. Review terms, returns, and delivery fees."
            : "ক্রীড়াবিদ হিসেবে আপনার অধিকার সুরক্ষিত। আমাদের ডেলিভারি চার্জ, রিটার্ন ও পলিসি জানুন।"}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Navigation Tabs side-bar */}
        <aside className="lg:col-span-3 bg-white border border-gray-100 rounded-3xl p-5 space-y-2 shadow-xs">
          
          <button
            onClick={() => handleTabChange("return")}
            className={`w-full flex items-center gap-2.5 p-2.5 rounded-xl font-bold text-xs text-left cursor-pointer transition-all ${
              activeTab === "return" ? "bg-pitch-green text-white shadow-xs" : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <RefreshCcw size={16} />
            <span>{t("returnPolicy")}</span>
          </button>

          <button
            onClick={() => handleTabChange("privacy")}
            className={`w-full flex items-center gap-2.5 p-2.5 rounded-xl font-bold text-xs text-left cursor-pointer transition-all ${
              activeTab === "privacy" ? "bg-pitch-green text-white shadow-xs" : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <Shield size={16} />
            <span>{t("privacyPolicy")}</span>
          </button>

          <button
            onClick={() => handleTabChange("terms")}
            className={`w-full flex items-center gap-2.5 p-2.5 rounded-xl font-bold text-xs text-left cursor-pointer transition-all ${
              activeTab === "terms" ? "bg-pitch-green text-white shadow-xs" : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <ScrollText size={16} />
            <span>{t("termsAndConditions")}</span>
          </button>

          <button
            onClick={() => handleTabChange("shipping")}
            className={`w-full flex items-center gap-2.5 p-2.5 rounded-xl font-bold text-xs text-left cursor-pointer transition-all ${
              activeTab === "shipping" ? "bg-pitch-green text-white shadow-xs" : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <Truck size={16} />
            <span>{t("shippingInfo")}</span>
          </button>

        </aside>

        {/* Contents main-panel */}
        <main className="lg:col-span-9 bg-white border border-gray-100 p-6 md:p-8 rounded-3xl shadow-xs text-xs md:text-sm text-gray-600 leading-relaxed font-medium space-y-4">
          
          {/* RETURN POLICY */}
          {activeTab === "return" && (
            <div className="space-y-4">
              <h2 className="text-base font-extrabold text-gray-800 tracking-tight pb-3 border-b border-gray-50">
                {t("returnPolicy")}
              </h2>
              <p>
                {language === "en"
                  ? "At Rohan Sports BD, goalkeeper glove durability depends entirely on latex protection. We support a comprehensive 7-day hassle-free exchange on brand new gloves, subject to key guidelines:"
                  : "রোহান স্পোর্টস বিডিতে গোলকিপার গ্লাভসের স্থায়িত্ব সম্পূর্ণভাবে ল্যাটেক্স সুরক্ষার ওপর নির্ভর করে। নতুন গ্লাভস পরিবর্তনের জন্য আমরা ৭ দিনের এক্সচেঞ্জ পলিসি অফার করি:"}
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  {language === "en"
                    ? "The transparent plastic protective film wrapping the palm latex must NEVER be peeled off or damaged."
                    : "গ্লাভসের ল্যাটেক্স পামের ওপরে থাকা স্বচ্ছ প্লাস্টিক ফিল্ম কোনোভাবেই খোলা বা নষ্ট করা যাবে না।"}
                </li>
                <li>
                  {language === "en"
                    ? "Sizing exchanges can be performed at our Mirpur Circle depot or via courier."
                    : "সাইজ পরিবর্তনের ক্ষেত্রে মিরপুর সার্কেল ডিপোতে সরাসরি এসে অথবা কুরিয়ারের মাধ্যমে এক্সচেঞ্জ করা যাবে।"}
                </li>
                <li>
                  {language === "en"
                    ? "Return shipping cargo fees must be borne by the purchasing customer unless factory defects are found."
                    : "পণ্য কুরিয়ারে ফেরত পাঠানোর শিপিং চার্জ ক্রেতাকে বহন করতে হবে (ম্যানুফ্যাকচারিং ত্রুটি ছাড়া)।"}
                </li>
              </ul>
            </div>
          )}

          {/* PRIVACY POLICY */}
          {activeTab === "privacy" && (
            <div className="space-y-4">
              <h2 className="text-base font-extrabold text-gray-800 tracking-tight pb-3 border-b border-gray-50">
                {t("privacyPolicy")}
              </h2>
              <p>
                {language === "en"
                  ? "Your personal data is confidential. When shopping on Rohan Sports BD, your mobile number, division, and delivery district are encrypted and stored safely."
                  : "আপনার ব্যক্তিগত তথ্যের নিরাপত্তা আমাদের কাছে অত্যন্ত গুরুত্বপূর্ণ। আমাদের পেমেন্ট গেটওয়েগুলো সুরক্ষিত এবং তথ্যসমূহ অন্য কারো সাথে শেয়ার করা হয় না।"}
              </p>
              <p>
                {language === "en"
                  ? "We utilize cookies to secure shopping cart sessions, apply valid discount coupons (e.g. ROHAN10), and coordinate orders logs."
                  : "আমরা কুকিজের সাহায্যে আপনার শপিং কার্ট সেশন সুরক্ষিত রাখি এবং ডিসকাউন্ট কুপন ও অর্ডার লগিং পরিচালনা করি।"}
              </p>
            </div>
          )}

          {/* TERMS OF SERVICE */}
          {activeTab === "terms" && (
            <div className="space-y-4">
              <h2 className="text-base font-extrabold text-gray-800 tracking-tight pb-3 border-b border-gray-50">
                {t("termsAndConditions")}
              </h2>
              <p>
                {language === "en"
                  ? "By placing an order, you agree to fulfill the payment values indicated on checkout. All prices displayed on our sports website are in Bangladeshi Taka (৳ BDT)."
                  : "অর্ডার করার মাধ্যমে আপনি নির্দেশিত বিল পরিশোধ করতে সম্মত হন। আমাদের ওয়েবসাইটে প্রদর্শিত সকল মূল্য বাংলাদেশি টাকায় (৳) নির্ধারিত।"}
              </p>
              <p>
                {language === "en"
                  ? "Goalkeeper glove latex is specialized contact foam. Proper glove prep wash spray is advised. Normal wear and tear on turf artificial grass pitches is not eligible for warranty replacements."
                  : "গ্লাভসের ল্যাটেক্স বিশেষ কন্টাক্ট ফোম দিয়ে তৈরি। কৃত্রিম টার্ফে ব্যবহারের ফলে স্বাভাবিক ক্ষয়ক্ষতি ওয়ারেন্টি প্রতিস্থাপনের আওতাভুক্ত নয়।"}
              </p>
            </div>
          )}

          {/* SHIPPING INFORMATION */}
          {activeTab === "shipping" && (
            <div className="space-y-4">
              <h2 className="text-base font-extrabold text-gray-800 tracking-tight pb-3 border-b border-gray-50">
                {t("shippingInfo")}
              </h2>
              <p>
                {language === "en"
                  ? "Rohan Sports BD delivers goalkeeper gear nationwide across all 64 districts in Bangladesh using Pathao & RedX express courier partners."
                  : "রোহান স্পোর্টস বিডি পাঠাও এবং রেডএক্স কুরিয়ারের মাধ্যমে বাংলাদেশের সকল ৬৪টি জেলায় অত্যন্ত দ্রুততার সাথে ডেলিভারি দিয়ে থাকে।"}
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  {language === "en"
                    ? "Inside Dhaka Division: Delivery within 24-48 hours. Charge is ৳80."
                    : "ঢাকা ডিভিশনের ভেতরে: ২৪-৪৮ ঘণ্টার মধ্যে ডেলিভারি সম্পন্ন হয়। চার্জ ৳৮০।"}
                </li>
                <li>
                  {language === "en"
                    ? "Outside Dhaka: Delivery within 3-5 business days. Charge is ৳150."
                    : "ঢাকার বাইরে যেকোনো জেলায়: ৩-৫ কার্যদিবসের মধ্যে ডেলিভারি সম্পন্ন হয়। চার্জ ৳১৫০।"}
                </li>
                <li>
                  {language === "en"
                    ? "Free Shipping: Orders above ৳5,000 destined for Dhaka City qualify for zero delivery fees!"
                    : "ফ্রি শিপিং অফার: ঢাকা সিটির ভেতরে ৫,০০০ টাকার বেশি মূল্যের যেকোনো অর্ডারের শিপিং চার্জ ফ্রি!"}
                </li>
              </ul>
            </div>
          )}

        </main>

      </div>

    </div>
  );
}
