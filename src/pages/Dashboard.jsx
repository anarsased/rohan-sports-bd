import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { useCart } from "../context/CartContext";
import { User, ShoppingBag, MapPin, Key, ShieldCheck, Mail, Phone, Lock, Eye, LogOut, CheckCircle, Truck, PackageCheck, ClipboardCheck } from "lucide-react";

export default function Dashboard() {
  const { language, t } = useLanguage();
  const { orders } = useCart();
  
  // Auth state simulation
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authTab, setAuthTab] = useState("login"); // login / register
  const [activeTab, setActiveTab] = useState("orders"); // orders / profile / address / password
  
  // Form values
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("Sabbir Hossain");
  const [phone, setPhone] = useState("01749768911");

  // Address states
  const [addresses, setAddresses] = useState([
    { id: 1, title: "Home Address", detail: "House 12, Road 4, Dhanmondi, Dhaka City, Dhaka Division" }
  ]);
  const [newAddrTitle, setNewAddrTitle] = useState("");
  const [newAddrDetail, setNewAddrDetail] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      setIsLoggedIn(true);
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (newAddrTitle && newAddrDetail) {
      setAddresses([...addresses, { id: addresses.length + 1, title: newAddrTitle, detail: newAddrDetail }]);
      setNewAddrTitle("");
      setNewAddrDetail("");
    }
  };

  const handleDeleteAddress = (id) => {
    setAddresses(addresses.filter((a) => a.id !== id));
  };

  const getStatusColor = (status) => {
    if (status === "delivered") return "text-emerald-600 bg-emerald-50 border-emerald-100";
    if (status === "shipped") return "text-blue-600 bg-blue-50 border-blue-100";
    if (status === "confirmed") return "text-purple-600 bg-purple-50 border-purple-100";
    return "text-amber-600 bg-amber-50 border-amber-100";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen">
      
      {!isLoggedIn ? (
        /* AUTH SECTION: LOGIN / REGISTER */
        <div className="max-w-md mx-auto bg-white border border-gray-100 p-6 md:p-8 rounded-3xl shadow-xl space-y-6 slide-in-up">
          
          <div className="flex border-b border-gray-100 pb-3">
            <button
              onClick={() => setAuthTab("login")}
              className={`flex-1 py-2 font-bold text-center text-xs uppercase tracking-wider transition-all cursor-pointer ${
                authTab === "login" ? "text-pitch-green border-b-2 border-pitch-green" : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {language === "en" ? "Sign In" : "লগইন"}
            </button>
            
            <button
              onClick={() => setAuthTab("register")}
              className={`flex-1 py-2 font-bold text-center text-xs uppercase tracking-wider transition-all cursor-pointer ${
                authTab === "register" ? "text-pitch-green border-b-2 border-pitch-green" : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {language === "en" ? "Register" : "নিবন্ধন"}
            </button>
          </div>

          {authTab === "login" ? (
            /* LOGIN FORM */
            <form onSubmit={handleLogin} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-gray-600 mb-1">{t("emailAddress")} *</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. sabbir@mail.com"
                    className="w-full text-xs p-3 pl-9 border border-gray-200 rounded-xl focus:ring-1 focus:ring-pitch-green"
                  />
                  <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-600 mb-1">{language === "en" ? "Password" : "পাসওয়ার্ড"} *</label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full text-xs p-3 pl-9 border border-gray-200 rounded-xl focus:ring-1 focus:ring-pitch-green"
                  />
                  <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full glow-btn-orange font-bold text-xs uppercase tracking-wider text-center cursor-pointer block"
              >
                {t("loginRegister").split("/")[0]}
              </button>
            </form>
          ) : (
            /* REGISTER FORM */
            <form onSubmit={handleRegister} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-gray-600 mb-1">{t("fullName")} *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sabbir Hossain"
                  className="w-full text-xs p-3 border border-gray-200 rounded-xl focus:ring-1 focus:ring-pitch-green"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-600 mb-1">{t("phoneNumber")} *</label>
                <div className="relative">
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 017XXXXXXXX"
                    className="w-full text-xs p-3 pl-9 border border-gray-200 rounded-xl focus:ring-1 focus:ring-pitch-green"
                  />
                  <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-600 mb-1">{t("emailAddress")} *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. sabbir@mail.com"
                  className="w-full text-xs p-3 border border-gray-200 rounded-xl focus:ring-1 focus:ring-pitch-green"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-600 mb-1">{language === "en" ? "Password" : "পাসওয়ার্ড"} *</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full text-xs p-3 border border-gray-200 rounded-xl focus:ring-1 focus:ring-pitch-green"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full glow-btn-orange font-bold text-xs uppercase tracking-wider text-center cursor-pointer block"
              >
                {t("loginRegister").split("/")[1] || "Register"}
              </button>
            </form>
          )}

        </div>
      ) : (
        /* AUTHENTICATED PANEL LAYOUT */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Side Tabs Navigation Column */}
          <aside className="lg:col-span-3 bg-white border border-gray-100 rounded-3xl p-5 space-y-2.5 shadow-xs">
            <div className="flex items-center gap-3 pb-4 border-b border-gray-100 mb-4">
              <div className="h-10 w-10 bg-pitch-green text-white rounded-full flex items-center justify-center font-bold text-sm">
                SH
              </div>
              <div className="min-w-0">
                <h4 className="font-extrabold text-xs text-gray-800 truncate">{fullName}</h4>
                <p className="text-[10px] text-gray-400 truncate">{phone}</p>
              </div>
            </div>

            <button
              onClick={() => setActiveTab("orders")}
              className={`w-full flex items-center gap-2.5 p-2.5 rounded-xl font-bold text-xs cursor-pointer transition-all ${
                activeTab === "orders" ? "bg-pitch-green text-white" : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <ShoppingBag size={16} />
              <span>{t("myOrders")}</span>
            </button>

            <button
              onClick={() => setActiveTab("profile")}
              className={`w-full flex items-center gap-2.5 p-2.5 rounded-xl font-bold text-xs cursor-pointer transition-all ${
                activeTab === "profile" ? "bg-pitch-green text-white" : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <User size={16} />
              <span>{t("profile")}</span>
            </button>

            <button
              onClick={() => setActiveTab("address")}
              className={`w-full flex items-center gap-2.5 p-2.5 rounded-xl font-bold text-xs cursor-pointer transition-all ${
                activeTab === "address" ? "bg-pitch-green text-white" : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <MapPin size={16} />
              <span>{t("addresses")}</span>
            </button>

            <button
              onClick={() => setActiveTab("password")}
              className={`w-full flex items-center gap-2.5 p-2.5 rounded-xl font-bold text-xs cursor-pointer transition-all ${
                activeTab === "password" ? "bg-pitch-green text-white" : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <Key size={16} />
              <span>{t("changePassword")}</span>
            </button>

            <button
              onClick={() => setIsLoggedIn(false)}
              className="w-full flex items-center gap-2.5 p-2.5 rounded-xl font-bold text-xs text-red-500 hover:bg-red-50 cursor-pointer transition-all border-t border-gray-100 mt-4"
            >
              <LogOut size={16} />
              <span>{t("logout")}</span>
            </button>

          </aside>

          {/* Core Settings Content Column */}
          <main className="lg:col-span-9 bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-xs min-h-[400px]">
            
            {/* ORDERS TAB */}
            {activeTab === "orders" && (
              <div className="space-y-6">
                <h3 className="font-extrabold text-sm uppercase tracking-wider text-gray-800 pb-3 border-b border-gray-100">
                  {t("myOrders")} ({orders.length})
                </h3>

                {orders.length === 0 ? (
                  <p className="text-xs text-gray-400 text-center py-10">No orders placed yet.</p>
                ) : (
                  orders.map((ord) => (
                    <div key={ord.id} className="border border-gray-100 rounded-2xl p-5 bg-white space-y-4">
                      
                      {/* Summary Row */}
                      <div className="flex flex-wrap justify-between items-center gap-3 text-xs">
                        <div className="flex gap-4">
                          <div>
                            <span className="text-[10px] text-gray-400 uppercase font-bold block">Order ID</span>
                            <span className="font-extrabold text-pitch-green">{ord.id}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-gray-400 uppercase font-bold block">Date</span>
                            <span className="font-bold text-gray-700">{ord.date}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-gray-400 uppercase font-bold block">Total Amount</span>
                            <span className="font-extrabold text-pitch-green">৳{ord.total}</span>
                          </div>
                        </div>

                        <span className={`text-[10px] font-extrabold border uppercase tracking-wider px-2.5 py-1 rounded-full ${getStatusColor(ord.status)}`}>
                          {ord.status}
                        </span>
                      </div>

                      {/* Items */}
                      <div className="pt-3 border-t border-gray-50 space-y-2">
                        {ord.items.map((item) => (
                          <div key={item.id} className="flex justify-between items-center text-xs">
                            <div className="min-w-0">
                              <span className="font-bold text-gray-800 block truncate">{language === "en" ? item.name : item.nameBn}</span>
                              <span className="text-[10px] text-gray-400">
                                Qty: {item.quantity} {item.selectedSize && `| Size: ${item.selectedSize}`} {item.selectedCut && `| ${item.selectedCut}`}
                              </span>
                            </div>
                            <span className="font-bold text-gray-700 shrink-0">৳{(item.salePrice || item.price) * item.quantity}</span>
                          </div>
                        ))}
                      </div>

                      {/* Order timeline tracker */}
                      <div className="pt-4 border-t border-gray-50">
                        <span className="text-[10px] font-bold text-gray-400 uppercase block mb-3">Delivery Status Track</span>
                        
                        <div className="grid grid-cols-4 gap-2 relative">
                          {/* Progress Line */}
                          <div className="absolute top-3 left-[12%] right-[12%] h-1 bg-gray-200 z-0">
                            <div 
                              className="h-full bg-pitch-green transition-all duration-500" 
                              style={{ 
                                width: ord.status === "ordered" ? "0%" : 
                                       ord.status === "confirmed" ? "33%" :
                                       ord.status === "shipped" ? "66%" : "100%" 
                              }}
                            />
                          </div>

                          {/* Node 1 */}
                          <div className="flex flex-col items-center text-center z-10">
                            <div className="h-7 w-7 rounded-full bg-pitch-green text-white flex items-center justify-center shadow-md">
                              <ClipboardCheck size={14} />
                            </div>
                            <span className="text-[9px] font-extrabold text-pitch-green mt-1">Ordered</span>
                          </div>

                          {/* Node 2 */}
                          <div className="flex flex-col items-center text-center z-10">
                            <div className={`h-7 w-7 rounded-full flex items-center justify-center shadow-md ${
                              ["confirmed", "shipped", "delivered"].includes(ord.status) ? "bg-pitch-green text-white" : "bg-gray-100 text-gray-400"
                            }`}>
                              <CheckCircle size={14} />
                            </div>
                            <span className={`text-[9px] font-extrabold mt-1 ${
                              ["confirmed", "shipped", "delivered"].includes(ord.status) ? "text-pitch-green" : "text-gray-400"
                            }`}>Confirmed</span>
                          </div>

                          {/* Node 3 */}
                          <div className="flex flex-col items-center text-center z-10">
                            <div className={`h-7 w-7 rounded-full flex items-center justify-center shadow-md ${
                              ["shipped", "delivered"].includes(ord.status) ? "bg-pitch-green text-white" : "bg-gray-100 text-gray-400"
                            }`}>
                              <Truck size={14} />
                            </div>
                            <span className={`text-[9px] font-extrabold mt-1 ${
                              ["shipped", "delivered"].includes(ord.status) ? "text-pitch-green" : "text-gray-400"
                            }`}>Shipped</span>
                          </div>

                          {/* Node 4 */}
                          <div className="flex flex-col items-center text-center z-10">
                            <div className={`h-7 w-7 rounded-full flex items-center justify-center shadow-md ${
                              ord.status === "delivered" ? "bg-pitch-green text-white" : "bg-gray-100 text-gray-400"
                            }`}>
                              <PackageCheck size={14} />
                            </div>
                            <span className={`text-[9px] font-extrabold mt-1 ${
                              ord.status === "delivered" ? "text-pitch-green" : "text-gray-400"
                            }`}>Delivered</span>
                          </div>

                        </div>
                      </div>

                    </div>
                  ))
                )}
              </div>
            )}

            {/* PROFILE TAB */}
            {activeTab === "profile" && (
              <div className="space-y-6 text-xs max-w-xl">
                <h3 className="font-extrabold text-sm uppercase tracking-wider text-gray-800 pb-3 border-b border-gray-100">
                  {t("profile")}
                </h3>

                <form onSubmit={(e) => { e.preventDefault(); alert("Profile updated successfully!"); }} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-gray-600 mb-1">{t("fullName")}</label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full text-xs p-3 border border-gray-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-gray-600 mb-1">{t("phoneNumber")}</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full text-xs p-3 border border-gray-200 rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-gray-600 mb-1">{t("emailAddress")}</label>
                    <input
                      type="email"
                      value={email || "sabbir@mail.com"}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-xs p-3 border border-gray-200 rounded-xl bg-gray-50/50"
                      disabled
                    />
                  </div>

                  <button
                    type="submit"
                    className="py-2.5 px-6 font-bold bg-pitch-green hover:bg-pitch-green-dark text-white rounded-full transition-all cursor-pointer"
                  >
                    Save Changes
                  </button>
                </form>
              </div>
            )}

            {/* ADDRESS TAB */}
            {activeTab === "address" && (
              <div className="space-y-6 text-xs">
                <h3 className="font-extrabold text-sm uppercase tracking-wider text-gray-800 pb-3 border-b border-gray-100">
                  {t("addresses")}
                </h3>

                {/* List saved addresses */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div key={addr.id} className="border border-gray-150 p-4 rounded-2xl bg-white space-y-2 relative flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-gray-800">{addr.title}</h4>
                        <p className="text-[11px] text-gray-500 mt-1 leading-normal">{addr.detail}</p>
                      </div>
                      <button
                        onClick={() => handleDeleteAddress(addr.id)}
                        className="text-[10px] font-bold text-red-500 hover:underline mt-4 cursor-pointer self-start"
                      >
                        Delete Address
                      </button>
                    </div>
                  ))}
                </div>

                {/* Add new address */}
                <form onSubmit={handleAddAddress} className="max-w-md border border-gray-100 p-5 rounded-2xl bg-gray-50/50 space-y-4 mt-8">
                  <h4 className="font-extrabold text-xs uppercase text-gray-800">Add New Address</h4>
                  <div>
                    <label className="block font-bold text-gray-600 mb-1">Address Name (e.g. Home, Office)</label>
                    <input
                      type="text"
                      placeholder="e.g. Home"
                      value={newAddrTitle}
                      onChange={(e) => setNewAddrTitle(e.target.value)}
                      required
                      className="w-full text-xs p-2.5 bg-white border border-gray-200 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-gray-600 mb-1">Full Address Details</label>
                    <textarea
                      rows="2.5"
                      placeholder="House No, Road, District, Division"
                      value={newAddrDetail}
                      onChange={(e) => setNewAddrDetail(e.target.value)}
                      required
                      className="w-full text-xs p-2.5 bg-white border border-gray-200 rounded-xl"
                    />
                  </div>
                  <button
                    type="submit"
                    className="py-2 px-5 font-bold bg-pitch-green text-white rounded-full cursor-pointer"
                  >
                    Save Address
                  </button>
                </form>

              </div>
            )}

            {/* PASSWORD CHANGE TAB */}
            {activeTab === "password" && (
              <div className="space-y-6 text-xs max-w-sm">
                <h3 className="font-extrabold text-sm uppercase tracking-wider text-gray-800 pb-3 border-b border-gray-100">
                  {t("changePassword")}
                </h3>

                <form onSubmit={(e) => { e.preventDefault(); alert("Password updated successfully!"); }} className="space-y-4">
                  <div>
                    <label className="block font-bold text-gray-600 mb-1">Current Password *</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      required
                      className="w-full text-xs p-3 border border-gray-200 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-gray-600 mb-1">New Password *</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      required
                      className="w-full text-xs p-3 border border-gray-200 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-gray-600 mb-1">Confirm New Password *</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      required
                      className="w-full text-xs p-3 border border-gray-200 rounded-xl"
                    />
                  </div>
                  <button
                    type="submit"
                    className="py-2.5 px-6 font-bold bg-pitch-green text-white rounded-full cursor-pointer"
                  >
                    Update Password
                  </button>
                </form>
              </div>
            )}

          </main>
        </div>
      )}

    </div>
  );
}
