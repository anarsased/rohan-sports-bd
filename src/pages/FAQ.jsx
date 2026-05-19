import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

export default function FAQ() {
  const { language, t } = useLanguage();
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "What is your shipping charge inside Bangladesh?",
      qBn: "বাংলাদেশের মধ্যে ডেলিভারি চার্জ কত?",
      a: "Our standard shipping charge inside Dhaka Division is ৳80. For all other districts outside Dhaka, the shipping charge is ৳150. If your order subtotal is over ৳5000 and you live in Dhaka City, shipping is free!",
      aBn: "ঢাকা সিটির ভেতরে ডেলিভারি চার্জ ৳৮০ এবং ঢাকার বাইরে যেকোনো জেলায় চার্জ ৳১৫০। তবে আপনার অর্ডারের মূল্য ৫০০০ টাকার বেশি হলে এবং ঠিকানা ঢাকা সিটি হলে ডেলিভারি একদম ফ্রি!"
    },
    {
      q: "Are the goalkeeper gloves authentic?",
      qBn: "আপনাদের গোলকিপার গ্লাভস কি আসল?",
      a: "Yes! Rohan Sports BD sells 100% genuine factory-original sports equipment. We source directly from official manufacturers (like RG, AeroGrip, Adidas, Uhlsport) ensuring international grade German latex.",
      aBn: "হ্যাঁ! রোহান স্পোর্টস বিডি শতভাগ আসল ও ব্র্যান্ডের স্পোর্টস সরঞ্জাম বিক্রি করে। আমরা সরাসরি বিশ্বখ্যাত ব্র্যান্ড (যেমন: RG, AeroGrip, Adidas, Uhlsport) থেকে আমদানিকৃত আসল জার্মান ল্যাটেক্স গ্লাভস সরবরাহ করি।"
    },
    {
      q: "Do you support bKash, Nagad, and Rocket payments?",
      qBn: "বিকাশ, নগদ এবং রকেট পেমেন্ট কি গ্রহণযোগ্য?",
      a: "Absolutely! We accept Cash on Delivery (COD) as well as direct mobile banking payments via bKash, Nagad, and Rocket. You can also pay via Visa or Mastercard credit/debit cards during checkout.",
      aBn: "হ্যাঁ! আমরা ক্যাশ অন ডেলিভারি (COD) এর পাশাপাশি বিকাশ, নগদ এবং রকেটের মাধ্যমে পেমেন্ট গ্রহণ করি। এছাড়া চেকআউটের সময় ভিসা ও মাস্টারকার্ড ডেবিট/ক্রেডিট কার্ড দিয়েও পেমেন্ট করা যাবে।"
    },
    {
      q: "How do I choose the correct goalkeeper glove size?",
      qBn: "আমি কীভাবে আমার গোলকিপার গ্লাভসের সাইজ নির্বাচন করব?",
      a: "We recommend measuring the width of your palm just below the knuckles (excluding the thumb). Standard adult sizes in Bangladesh are size 8 (medium), size 9 (large), and size 10 (extra-large). If you need help, feel free to chat with our active coaches on WhatsApp!",
      aBn: "আপনার হাতের তালুর চওড়া অংশ মেপে সাইজ নির্ধারণ করতে পারেন। আমাদের গ্লাভস সাইজগুলো হলো ৮ (মিডিয়াম), ৯ (লার্জ) এবং ১০ (এক্সেল)। সঠিক সাইজ নির্ধারণে যেকোনো সহায়তার জন্য হোয়াটসঅ্যাপে আমাদের সক্রিয় কোচদের সাথে সরাসরি চ্যাট করতে পারেন!"
    },
    {
      q: "What is your return & refund policy?",
      qBn: "আপনাদের রিটার্ন ও রিফান্ড পলিসি কী?",
      a: "We support a hassle-free 7-day return policy. If you receive a product with manufacturing defects or sizing issues, you can return it to our Mirpur depot as long as the latex protective film is not peeled off. Check our Return & Refund Policy page for full details.",
      aBn: "আমাদের রয়েছে সহজ ৭ দিনের রিটার্ন পলিসি। যদি সাইজ মিল না হয় বা কোনো ত্রুটি থাকে, তবে গ্লাভসের ওপরে থাকা ল্যাটেক্স প্রোটেক্টিভ ফিল্ম না তুলে আমাদের মিরপুর ডিপোতে ফেরত পাঠাতে পারেন।"
    }
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 min-h-screen space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 tracking-tight uppercase">
          {t("faq")}
        </h1>
        <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
          {language === "en"
            ? "Got questions? We have compiled responses regarding sports gear, shipping fees, and payments."
            : "গ্লাভস সাইজ, কুরিয়ার চার্জ এবং পেমেন্ট সংক্রান্ত সাধারণ জিজ্ঞাসার উত্তর সমূহ এখানে পাবেন।"}
        </p>
      </div>

      {/* FAQ Accordion list */}
      <div className="space-y-4 pt-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index}
              className="border border-gray-100 rounded-2xl bg-white shadow-xs overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full p-5 text-left flex justify-between items-center gap-4 hover:bg-gray-50/50 cursor-pointer"
              >
                <div className="flex items-center gap-3 text-xs md:text-sm font-bold text-gray-800">
                  <HelpCircle size={18} className="text-pitch-green shrink-0" />
                  <span>{language === "en" ? faq.q : faq.qBn}</span>
                </div>
                <div className="text-gray-400 shrink-0">
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
              </button>

              {isOpen && (
                <div className="p-5 pt-0 border-t border-gray-50 text-xs leading-relaxed text-gray-600 bg-gray-50/20 slide-in-up">
                  {language === "en" ? faq.a : faq.aBn}
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
}
