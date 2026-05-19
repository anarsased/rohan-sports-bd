import React from "react";
import { useParams, Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { blogPosts } from "./Blog";
import { Calendar, User, ChevronLeft } from "lucide-react";

export default function BlogDetails() {
  const { id } = useParams();
  const { language, t } = useLanguage();

  const post = blogPosts.find((p) => p.id === parseInt(id)) || blogPosts[0];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 min-h-screen space-y-6">
      
      {/* Back button */}
      <Link
        to="/blog"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-pitch-green hover:underline cursor-pointer"
      >
        <ChevronLeft size={16} />
        <span>{language === "en" ? "Back to Articles" : "আগের পেজে যান"}</span>
      </Link>

      {/* Hero Header */}
      <div className="space-y-4">
        <h1 className="text-xl md:text-3xl font-extrabold text-gray-900 leading-tight tracking-tight">
          {language === "en" ? post.title : post.titleBn}
        </h1>
        
        <div className="flex items-center gap-4 text-[10px] text-gray-400 font-semibold pb-4 border-b border-gray-100">
          <span className="flex items-center gap-1">
            <Calendar size={12} />
            <span>{post.date}</span>
          </span>
          <span className="flex items-center gap-1">
            <User size={12} />
            <span>{post.author}</span>
          </span>
        </div>
      </div>

      {/* Main Banner Image */}
      <div className="aspect-video bg-gray-50 rounded-3xl overflow-hidden shadow-sm">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Detailed article text paragraphs */}
      <div className="text-xs md:text-sm leading-relaxed text-gray-700 space-y-4 pt-4 whitespace-pre-line font-medium">
        {post.content.split(". ").map((p, idx) => (
          <p key={idx}>{p}.</p>
        ))}
      </div>

    </div>
  );
}
