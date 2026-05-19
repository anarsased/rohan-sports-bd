import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";
import { Star, Heart, RefreshCw, ShoppingCart, ShieldCheck, Truck, RefreshCcw, ThumbsUp, Send } from "lucide-react";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const { addToCart, toggleWishlist, wishlist, toggleCompare, compareList } = useCart();

  // Find product
  const product = products.find((p) => p.id === parseInt(id)) || products[0];

  // Gallery Active Image
  const [activeImg, setActiveImg] = useState(product.image);

  // Variant Selections
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedCut, setSelectedCut] = useState("");
  const [qty, setQty] = useState(1);

  // Tabs
  const [activeTab, setActiveTab] = useState("description");

  // Reviews submission simulation
  const [userRating, setUserRating] = useState(5);
  const [userComment, setUserComment] = useState("");
  const [userAuthor, setUserAuthor] = useState("");
  const [reviewsList, setReviewsList] = useState(product.reviews || []);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Sync state when product changes
  useEffect(() => {
    if (product) {
      setActiveImg(product.image);
      setSelectedSize(product.sizes ? product.sizes[0] : "");
      setSelectedCut(product.cuts ? product.cuts[0] : "");
      setReviewsList(product.reviews || []);
      setReviewSubmitted(false);
      setQty(1);
    }
  }, [product]);

  const handleQtyChange = (val) => {
    if (val < 1) return;
    setQty(val);
  };

  const handleBuyNow = () => {
    addToCart(product, qty, selectedSize, selectedCut);
    navigate("/checkout");
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (userAuthor.trim() && userComment.trim()) {
      const newReview = {
        id: reviewsList.length + 1,
        author: userAuthor,
        rating: userRating,
        date: new Date().toISOString().split("T")[0],
        comment: userComment,
        commentBn: userComment
      };
      setReviewsList((prev) => [newReview, ...prev]);
      setUserComment("");
      setUserAuthor("");
      setReviewSubmitted(true);
    }
  };

  const hasWishlisted = wishlist.some((item) => item.id === product.id);
  const hasCompared = compareList.some((item) => item.id === product.id);

  // Filter related products
  const relatedList = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen">
      
      {/* Breadcrumb navigation */}
      <nav className="text-xs text-gray-500 font-medium mb-6">
        <Link to="/" className="hover:underline">{t("home")}</Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="hover:underline">{t("shop")}</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-800 font-semibold">{language === "en" ? product.name : product.nameBn}</span>
      </nav>

      {/* Main Details Panel Split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        
        {/* LEFT COLUMN: Gallery Panel */}
        <div className="space-y-4">
          <div className="aspect-square bg-gray-50 border border-gray-100 rounded-3xl overflow-hidden shadow-xs relative">
            <img
              src={activeImg}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.discountPercent && (
              <span className="absolute top-4 left-4 bg-soccer-orange text-white text-xs font-extrabold px-3 py-1 rounded-full shadow-md">
                -{product.discountPercent}% OFF
              </span>
            )}
          </div>
          
          {/* Thumbnails Row */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImg(img)}
                  className={`h-16 w-16 rounded-xl border-2 overflow-hidden bg-gray-50 transition-all shrink-0 cursor-pointer ${
                    activeImg === img ? "border-pitch-green scale-105" : "border-gray-200 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Interactive Control Info */}
        <div className="space-y-6">
          <div>
            <span className="text-xs uppercase font-extrabold text-pitch-green-light tracking-wider bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full">{product.brand}</span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-3 leading-tight tracking-tight">
              {language === "en" ? product.name : product.nameBn}
            </h1>
            
            {/* Rating summary */}
            <div className="flex items-center gap-2 mt-3 text-xs">
              <div className="flex items-center text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                ))}
              </div>
              <span className="font-extrabold text-gray-800">{product.rating}</span>
              <span className="text-gray-300">|</span>
              <span className="text-gray-500 font-semibold">{reviewsList.length} {t("reviews")}</span>
              <span className="text-gray-300">|</span>
              <span className="text-emerald-600 font-extrabold bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-sm">
                {t("inStock")}
              </span>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100/60 flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-400 block">{language === "en" ? "Special Price" : "বিশেষ ছাড়"}</span>
              <div className="flex items-baseline gap-2.5 mt-0.5">
                <span className="text-2xl font-extrabold text-pitch-green">৳{product.salePrice || product.price}</span>
                {product.discountPercent && (
                  <span className="text-sm text-gray-400 line-through font-medium">৳{product.price}</span>
                )}
              </div>
            </div>
            
            {product.discountPercent && (
              <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-100/80 px-2.5 py-1 rounded-lg">
                {language === "en" ? `Save ৳${product.price - product.salePrice}` : `বাঁচবে ৳${product.price - product.salePrice}`}
              </span>
            )}
          </div>

          {/* Variant Selector: Palm Cuts */}
          {product.cuts && product.cuts.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-bold text-gray-700 block uppercase tracking-wider">{t("gloveCut")}</span>
              <div className="flex flex-wrap gap-2">
                {product.cuts.map((cut, idx) => (
                  <button
                    key={cut}
                    onClick={() => setSelectedCut(cut)}
                    className={`text-xs py-2 px-4 rounded-full border font-semibold cursor-pointer transition-all ${
                      selectedCut === cut 
                        ? "bg-pitch-green text-white border-transparent shadow-xs" 
                        : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {language === "en" ? cut : product.cutsBn[idx]}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Variant Selector: Sizes */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-bold text-gray-700 block uppercase tracking-wider">{t("sizes")}</span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`h-9 w-12 rounded-lg border flex items-center justify-center font-bold text-xs cursor-pointer transition-all ${
                      selectedSize === sz 
                        ? "bg-pitch-green text-white border-transparent shadow-xs scale-105" 
                        : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Stepper + Quick Action buttons */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            
            {/* Quantity Stepper */}
            <div className="flex items-center justify-between border border-gray-200 rounded-full py-2 px-4 bg-gray-50 max-w-[140px] w-full self-start">
              <button 
                onClick={() => handleQtyChange(qty - 1)}
                className="text-gray-500 hover:text-pitch-green font-bold text-sm cursor-pointer"
              >
                -
              </button>
              <span className="text-xs font-bold text-gray-800">{qty}</span>
              <button 
                onClick={() => handleQtyChange(qty + 1)}
                className="text-gray-500 hover:text-pitch-green font-bold text-sm cursor-pointer"
              >
                +
              </button>
            </div>

            {/* Actions */}
            <div className="flex-1 flex gap-2.5">
              <button
                onClick={() => addToCart(product, qty, selectedSize, selectedCut)}
                className="grow py-3 rounded-full glow-btn-orange text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingCart size={15} />
                <span>{t("addToCart")}</span>
              </button>
              
              <button
                onClick={handleBuyNow}
                className="grow py-3 rounded-full glow-btn-green text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                {t("buyNow")}
              </button>
            </div>

          </div>

          {/* Quick trust metrics panel */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-gray-100 pt-6">
            <div className="flex items-center gap-2 text-gray-500">
              <ShieldCheck size={18} className="text-pitch-green shrink-0" />
              <span className="text-[10px] font-bold uppercase tracking-wide">100% Authentic</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500">
              <Truck size={18} className="text-pitch-green shrink-0" />
              <span className="text-[10px] font-bold uppercase tracking-wide">Nationwide Delivery</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500">
              <RefreshCcw size={18} className="text-pitch-green shrink-0" />
              <span className="text-[10px] font-bold uppercase tracking-wide">Easy 7-day Returns</span>
            </div>
          </div>

          {/* Wishlist & Compare Quick Link Toggles */}
          <div className="flex gap-4 pt-2 text-xs font-bold">
            <button
              onClick={() => toggleWishlist(product)}
              className={`flex items-center gap-1.5 transition-colors cursor-pointer ${hasWishlisted ? "text-red-500" : "text-gray-400 hover:text-gray-600"}`}
            >
              <Heart size={14} fill={hasWishlisted ? "currentColor" : "none"} />
              <span>{hasWishlisted ? "Saved in Wishlist" : "Add to Wishlist"}</span>
            </button>
            
            <button
              onClick={() => toggleCompare(product)}
              className={`flex items-center gap-1.5 transition-colors cursor-pointer ${hasCompared ? "text-pitch-green" : "text-gray-400 hover:text-gray-600"}`}
            >
              <RefreshCw size={13} />
              <span>{hasCompared ? "Added to Compare" : "Compare Product"}</span>
            </button>
          </div>

        </div>

      </div>

      {/* Tabs Panel: Description, Specs, Reviews */}
      <section className="mt-16 border border-gray-100 rounded-3xl bg-white overflow-hidden shadow-xs">
        
        {/* Tab triggers */}
        <div className="flex flex-wrap border-b border-gray-100 bg-gray-50/50">
          <button
            onClick={() => setActiveTab("description")}
            className={`py-4 px-6 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
              activeTab === "description" ? "border-pitch-green text-pitch-green bg-white" : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {t("description")}
          </button>
          <button
            onClick={() => setActiveTab("specs")}
            className={`py-4 px-6 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
              activeTab === "specs" ? "border-pitch-green text-pitch-green bg-white" : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {t("specifications")}
          </button>
          <button
            onClick={() => setActiveTab("usage")}
            className={`py-4 px-6 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
              activeTab === "usage" ? "border-pitch-green text-pitch-green bg-white" : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {language === "en" ? "Usage & Care" : "ব্যবহার ও যত্ন"}
          </button>
          <button
            onClick={() => setActiveTab("reviews")}
            className={`py-4 px-6 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
              activeTab === "reviews" ? "border-pitch-green text-pitch-green bg-white" : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {t("reviews")} ({reviewsList.length})
          </button>
        </div>

        {/* Tab Details */}
        <div className="p-6 md:p-8 text-xs leading-relaxed text-gray-600">
          
          {/* DESCRIPTION TAB */}
          {activeTab === "description" && (
            <p className="max-w-3xl leading-relaxed">
              {language === "en" ? product.description : product.descriptionBn}
            </p>
          )}

          {/* USAGE & CARE TAB */}
          {activeTab === "usage" && (
            <div className="max-w-2xl space-y-4">
              <h4 className="font-extrabold text-xs uppercase tracking-wider text-gray-800">
                {language === "en" ? "How to Use & Care for Your Gear" : "খেলার সরঞ্জামের সঠিক ব্যবহার ও যত্ন"}
              </h4>
              <p className="leading-relaxed">
                {product.category === "gloves" ? (
                  language === "en"
                    ? "Goalkeeper glove latex is highly sensitive. 1. Dampen before play: German latex delivers optimal grip when slightly damp. Sprinkle water before kickoff. 2. Wash after use: Clean with Glove Wash spray under running lukewarm water. 3. Dry away from sun: Never dry under direct sunlight, as it breaks down the latex molecules. Let it dry in a shady room."
                    : "গোলকিপার গ্লাভসের ল্যাটেক্স অত্যন্ত স্পর্শকাতর। ১. খেলার আগে ভিজিয়ে নিন: হালকা ভিজা ল্যাটেক্স সর্বোচ্চ গ্রিপ প্রদান করে। খেলার পূর্বে হালকা পানির ছিটা দিয়ে নিন। ২. খেলার পরে ধুয়ে নিন: ম্যাচ শেষে গ্লাভস ওয়াশ স্প্রে দিয়ে ধুয়ে ফেলুন। ৩. রোদ থেকে দূরে রাখুন: সরাসরি কড়া রোদে শুকাবেন না, এতে ল্যাটেক্স ফেটে যায়। ঘরের স্বাভাবিক বাতাসে শুকান।"
                ) : product.category === "boots" ? (
                  language === "en"
                    ? "Turf shoes are designed exclusively for synthetic AstroTurf and hard indoor floors. 1. Avoid firm ground: Do not play on thick wet natural grass pitches to maintain maximum rubber stud life. 2. Clean after match: Use a soft nylon brush to clear turf fibers, rubber crumbs, and dirt. 3. Air dry: Store in a well-ventilated dry space away from damp conditions."
                    : "টার্ফ শু এবং বুট মূলত কৃত্রিম ঘাস (টার্ফ) ও ইনডোর কোর্টের জন্য ডিজাইন করা। ১. ঘাসের মাঠ এড়ান: কাদা ও ভারী প্রাকৃতিক ঘাসের মাঠে খেলবেন না, এতে রাবার স্টাডের স্থায়িত্ব কমে। ২. ম্যাচ শেষে পরিষ্কার করুন: খেলার পর নরম ব্রাশ দিয়ে লেগে থাকা টার্ফ কণা ও ময়লা ঝেড়ে ফেলুন। ৩. খোলা বাতাসে রাখুন: স্যাঁতসেঁতে বা ভেজা জায়গায় না রেখে ভালো ভেন্টিলেশন যুক্ত স্থানে সংরক্ষণ করুন।"
                ) : (
                  language === "en"
                    ? "Standard athletic guidelines. 1. Machine wash cold with like colors. 2. Do not use high heat dryers to preserve print quality. 3. Store in dry ventilated sports bags."
                    : "সাধারণ অ্যাথলেটিক নির্দেশাবলী: ১. ঠাণ্ডা পানিতে ধুয়ে নিন। ২. লোগো বা জার্সি প্রিন্ট ঠিক রাখতে কড়া তাপে ড্রায়ার করবেন না। ৩. ব্যবহারের পর শুষ্ক জায়গায় সংরক্ষণ করুন।"
                )}
              </p>
            </div>
          )}

          {/* SPECIFICATIONS TAB */}
          {activeTab === "specs" && (
            <div className="max-w-xl border border-gray-100 rounded-xl overflow-hidden">
              {Object.entries(language === "en" ? product.specs : product.specsBn).map(([key, value]) => (
                <div key={key} className="grid grid-cols-2 p-3 border-b border-gray-100 last:border-b-0 bg-white hover:bg-gray-50/40">
                  <span className="font-bold text-gray-800">{key}</span>
                  <span className="text-gray-600">{value}</span>
                </div>
              ))}
            </div>
          )}

          {/* REVIEWS TAB */}
          {activeTab === "reviews" && (
            <div className="space-y-8">
              
              {/* Form Input Reviews */}
              <div className="max-w-lg border border-gray-100 p-5 rounded-2xl bg-gray-50/50">
                <h4 className="font-extrabold text-xs uppercase tracking-wider text-gray-800 mb-4">{t("writeReview")}</h4>
                
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">Your Name</label>
                      <input
                        type="text"
                        value={userAuthor}
                        onChange={(e) => setUserAuthor(e.target.value)}
                        required
                        className="w-full text-xs bg-white border border-gray-200 rounded-lg p-2 focus:ring-1 focus:ring-pitch-green focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">{t("yourRating")}</label>
                      <select
                        value={userRating}
                        onChange={(e) => setUserRating(parseInt(e.target.value))}
                        className="w-full text-xs bg-white border border-gray-200 rounded-lg p-2 focus:ring-1 focus:ring-pitch-green focus:outline-hidden font-bold"
                      >
                        <option value="5">5 Stars</option>
                        <option value="4">4 Stars</option>
                        <option value="3">3 Stars</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">Review Comments</label>
                    <textarea
                      rows="3"
                      value={userComment}
                      onChange={(e) => setUserComment(e.target.value)}
                      required
                      className="w-full text-xs bg-white border border-gray-200 rounded-lg p-2 focus:ring-1 focus:ring-pitch-green focus:outline-hidden"
                    />
                  </div>
                  <button
                    type="submit"
                    className="py-2.5 px-6 font-bold bg-pitch-green hover:bg-pitch-green-dark text-white rounded-full flex items-center gap-1.5 cursor-pointer text-[10px]"
                  >
                    <Send size={11} />
                    <span>{t("submitReview")}</span>
                  </button>
                </form>
                {reviewSubmitted && (
                  <p className="text-[10px] text-emerald-600 font-bold mt-2">
                    Review submitted successfully! Thank you for backing local sports development.
                  </p>
                )}
              </div>

              {/* Reviews List */}
              <div className="space-y-4">
                {reviewsList.map((rev) => (
                  <div key={rev.id} className="p-4 bg-white border border-gray-100 rounded-2xl shadow-2xs space-y-2">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="font-extrabold text-gray-800">{rev.author}</span>
                      <span className="text-gray-400 font-semibold">{rev.date}</span>
                    </div>
                    <div className="flex items-center text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={11} fill={i < rev.rating ? "currentColor" : "none"} />
                      ))}
                    </div>
                    <p className="text-xs text-gray-600 leading-normal italic">
                      {language === "en" ? rev.comment : rev.commentBn}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          )}

        </div>
      </section>

      {/* Related Products Section */}
      {relatedList.length > 0 && (
        <section className="mt-20">
          <h2 className="text-xl font-extrabold text-gray-800 tracking-tight mb-8">
            {t("relatedProducts")}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedList.map((p) => {
              const hasWr = wishlist.some((item) => item.id === p.id);
              return (
                <div key={p.id} className="premium-card relative group flex flex-col justify-between overflow-hidden">
                  <div className="absolute top-3 right-3 flex flex-col gap-1.5 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => toggleWishlist(p)}
                      className={`h-8 w-8 rounded-full bg-white hover:bg-gray-50 flex items-center justify-center shadow-md cursor-pointer ${hasWr ? 'text-red-500' : 'text-gray-400'}`}
                    >
                      <Heart size={15} fill={hasWr ? "currentColor" : "none"} />
                    </button>
                  </div>
                  <Link to={`/product/${p.id}`} className="block overflow-hidden bg-gray-50 aspect-square">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </Link>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-extrabold text-pitch-green tracking-wider">{p.brand}</span>
                      <Link to={`/product/${p.id}`} className="block mt-1 font-bold text-xs text-gray-800 hover:text-pitch-green transition-colors">
                        {language === "en" ? p.name : p.nameBn}
                      </Link>
                    </div>
                    <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between">
                      <span className="text-sm font-extrabold text-pitch-green">৳{p.salePrice || p.price}</span>
                      <button onClick={() => addToCart(p, 1)} className="h-8 w-8 bg-pitch-green hover:bg-pitch-green-dark text-white rounded-full flex items-center justify-center shadow-md">
                        <ShoppingCart size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

    </div>
  );
}
