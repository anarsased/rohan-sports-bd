import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { Calendar, User, ArrowRight } from "lucide-react";

export const blogPosts = [
  {
    id: 1,
    title: "How to Make Goalkeeper Gloves Last 3x Longer",
    titleBn: "গোলকিপার গ্লাভস দীর্ঘস্থায়ী করার ৫টি গোপন নিয়ম",
    excerpt: "Glove latex foam is fragile. Learn the exact pre-wash, post-match cleaning, and moisture maintenance methods to keep contact latex super sticky.",
    excerptBn: "গ্লাভসের ল্যাটেক্স খুবই স্পর্শকাতর। ম্যাচ শেষে কীভাবে পরিষ্কার করবেন এবং গ্রিপ ধরে রাখবেন, জানুন সঠিক উপায়।",
    date: "2026-05-15",
    author: "Coach Tanvir",
    image: "https://images.unsplash.com/photo-1606907297371-460614f09d1c?auto=format&fit=crop&q=80&w=600",
    content: "Goalkeeper gloves are the most critical tool for a keeper, yet many players in Bangladesh ruin their gloves within weeks due to improper care. German latex foam is highly porous and fragile. 1. Always Pre-Wash: Before using a brand new pair, rinse them in lukewarm water to wash away manufacturing preservatives. 2. Keep Damp: Slightly damp latex provides the absolute maximum grip. Keep a bottle of water next to the post. 3. Wash Post-Match: Dust and mud destroy latex. Use a specialized Glove Wash Spray, gently rub with fingers under running cold water. 4. Never Dry under Direct Sun: Dry them naturally in a shady room. Direct sunlight cracks and degrades latex."
  },
  {
    id: 2,
    title: "Top Turf Shoes for Artificial Grass in Bangladesh",
    titleBn: "বাংলাদেশের কৃত্রিম টার্ফ কোর্টের জন্য সেরা ফুটবল বুট",
    excerpt: "Playing with standard spike studs on artificial turf causes heel pain and slides. Read our breakdown on multi-stud rubber turf boots.",
    excerptBn: "আর্টিফিশিয়াল টার্ফ পিচে সাধারণ বুট দিয়ে খেললে গোড়ালিতে ব্যথা হতে পারে। জেনে নিন কোন টার্ফ শু আপনার জন্য পারফেক্ট।",
    date: "2026-05-12",
    author: "Zamil K.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600",
    content: "With artificial grass pitches booming across Dhaka, Sylhet, and Chittagong, selecting the right turf boots is vital for acceleration, turns, and knee safety. 1. Why Spikes fail on Turf: Spikes (FG boots) are designed to penetrate real grass. On hard turf carpets, they cannot sink, leading to ankle twists. 2. Turf Outsoles (TF): Multi-stud rubber soles evenly distribute weight, maximizing traction without catching. 3. Midsole Cushioning: Ensure your turf boots contain EVA or responsive foam midsoles to absorb heavy concrete shocks."
  }
];

export default function Blog() {
  const { language, t } = useLanguage();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 min-h-screen space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 tracking-tight uppercase">
          {t("blog")}
        </h1>
        <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
          {language === "en"
            ? "Stay ahead of the game with elite training tips, sports gear releases, and goalkeeper guides."
            : "গোলকিপিং ট্রিপস, খেলার সরঞ্জাম ও প্রফেশনাল গাইড পড়ে নিজের পারফরম্যান্স বাড়ান।"}
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {blogPosts.map((post) => (
          <article 
            key={post.id}
            className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            {/* Aspect Ratio Image */}
            <div className="aspect-video bg-gray-50 overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover hover:scale-102 transition-transform duration-500"
              />
            </div>

            {/* Content Details */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center gap-4 text-[10px] text-gray-400 font-semibold mb-2">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    <span>{post.date}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <User size={12} />
                    <span>{post.author}</span>
                  </span>
                </div>
                
                <h3 className="font-extrabold text-sm md:text-base text-gray-800 hover:text-pitch-green transition-colors leading-tight">
                  <Link to={`/blog/${post.id}`} className="cursor-pointer">
                    {language === "en" ? post.title : post.titleBn}
                  </Link>
                </h3>
                
                <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                  {language === "en" ? post.excerpt : post.excerptBn}
                </p>
              </div>

              <div>
                <Link
                  to={`/blog/${post.id}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-pitch-green hover:text-pitch-green-dark hover:underline cursor-pointer"
                >
                  <span>{language === "en" ? "Read More" : "বিস্তারিত পড়ুন"}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

    </div>
  );
}
