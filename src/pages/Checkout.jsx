import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useCart } from "../context/CartContext";
import { CreditCard, ShoppingBag, ShieldCheck, Ticket, Plus, CheckCircle, Smartphone } from "lucide-react";

export default function Checkout() {
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const { 
    cart, 
    getCartSubtotal, 
    getDiscountAmount, 
    couponCode, 
    applyCoupon, 
    addNewOrder 
  } = useCart();

  // Redirect to shop if cart is empty
  useEffect(() => {
    if (cart.length === 0 && !orderPlaced) {
      navigate("/shop");
    }
  }, [cart]);

  // Form States
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [selectedDivision, setSelectedDivision] = useState("Dhaka");
  const [selectedDistrict, setSelectedDistrict] = useState("Dhaka City");
  const [deliveryArea, setDeliveryArea] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [couponInput, setCouponInput] = useState("");

  // bkash Simulation States
  const [bkashStep, setBkashStep] = useState(0); // 0: inactive, 1: input phone, 2: input pin, 3: success
  const [bkashPhone, setBkashPhone] = useState("");
  const [bkashPin, setBkashPin] = useState("");

  // Checkout Status
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [placedOrderDetails, setPlacedOrderDetails] = useState(null);

  // Cascading Local Data
  const divisions = {
    Dhaka: ["Dhaka City", "Gazipur", "Narayanganj", "Savar", "Tangail"],
    Sylhet: ["Sylhet City", "Moulvibazar", "Habiganj", "Sunamganj"],
    Chittagong: ["Chittagong City", "Cox's Bazar", "Cumilla", "Feni", "Noakhali"],
    Rajshahi: ["Rajshahi City", "Bogura", "Pabna", "Natore"],
    Khulna: ["Khulna City", "Jashore", "Kushtia", "Satkhira"],
    Barishal: ["Barishal City", "Bhola", "Patuakhali"],
    Rangpur: ["Rangpur City", "Dinajpur", "Kurigram"],
    Mymensingh: ["Mymensingh City", "Netrokona", "Sherpur"]
  };

  const handleDivisionChange = (div) => {
    setSelectedDivision(div);
    setSelectedDistrict(divisions[div][0]);
  };

  // Math totals
  const subtotal = getCartSubtotal();
  const discount = getDiscountAmount();

  // shipping fee calculation
  const isInsideDhaka = selectedDistrict === "Dhaka City" || selectedDivision === "Dhaka";
  const rawShipping = isInsideDhaka ? 80 : 150;
  // Free shipping in Dhaka for orders > 5000 BDT
  const shippingCharge = (subtotal >= 5000 && selectedDistrict === "Dhaka City") ? 0 : rawShipping;

  const total = subtotal - discount + shippingCharge;

  // Coupon handling
  const [couponError, setCouponError] = useState("");
  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponInput.trim()) {
      const res = applyCoupon(couponInput);
      if (!res.success) {
        setCouponError(res.message);
      } else {
        setCouponError("");
      }
    }
  };

  // Form Submission
  const handleSubmitOrder = (e) => {
    if (e) e.preventDefault();

    if (!fullName || !phone || !deliveryArea) {
      alert("Please fill in all required shipping details.");
      return;
    }

    if (paymentMethod === "bkash" && bkashStep !== 3) {
      // Trigger bKash checkout screen popup
      setBkashStep(1);
      return;
    }

    // Submit Order to context
    const orderData = {
      fullName,
      phone,
      email,
      division: selectedDivision,
      district: selectedDistrict,
      deliveryArea,
      paymentMethod,
      items: cart,
      shippingCharge,
      discount,
      total,
      paymentMethod
    };

    const newOrder = addNewOrder(orderData);
    setPlacedOrderDetails(newOrder);
    setOrderPlaced(true);
  };

  // bkash flow handlers
  const handleBkashPhoneSubmit = (e) => {
    e.preventDefault();
    if (bkashPhone.length >= 11) {
      setBkashStep(2);
    } else {
      alert("Please enter a valid 11-digit bKash account number.");
    }
  };

  const handleBkashPinSubmit = (e) => {
    e.preventDefault();
    if (bkashPin.length >= 4) {
      setBkashStep(3);
      // Automatically triggers placing order
      const orderData = {
        fullName,
        phone,
        email,
        division: selectedDivision,
        district: selectedDistrict,
        deliveryArea,
        paymentMethod: "bkash",
        items: cart,
        shippingCharge,
        discount,
        total
      };

      const newOrder = addNewOrder(orderData);
      setPlacedOrderDetails(newOrder);
      setOrderPlaced(true);
    } else {
      alert("Please enter your 4-digit PIN.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen">
      
      {orderPlaced ? (
        /* ORDER PLACED SUCCESS PANEL */
        <div className="max-w-xl mx-auto bg-white p-8 rounded-3xl border border-gray-100 shadow-xl text-center space-y-6 slide-in-up">
          <div className="h-16 w-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto border-2 border-emerald-400">
            <CheckCircle size={36} />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">{t("orderSuccess")}</h1>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed">
              {t("orderSuccessDesc", { id: placedOrderDetails?.id })}
            </p>
          </div>

          <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 text-left space-y-2.5 text-xs">
            <div className="flex justify-between font-bold text-gray-700">
              <span>Order ID:</span>
              <span className="text-pitch-green">{placedOrderDetails?.id}</span>
            </div>
            <div className="flex justify-between font-bold text-gray-700">
              <span>Customer Name:</span>
              <span>{placedOrderDetails?.fullName}</span>
            </div>
            <div className="flex justify-between font-bold text-gray-700">
              <span>Delivery District:</span>
              <span>{placedOrderDetails?.district} ({placedOrderDetails?.division})</span>
            </div>
            <div className="flex justify-between font-bold text-gray-700 border-t border-gray-200/60 pt-2">
              <span>Total Paid/Payable BDT:</span>
              <span className="text-sm font-extrabold text-pitch-green">৳{placedOrderDetails?.total}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <Link
              to="/dashboard"
              className="py-3 rounded-full bg-pitch-green hover:bg-pitch-green-dark text-white font-bold text-xs uppercase tracking-wider block"
            >
              Go to Dashboard
            </Link>
            <Link
              to="/shop"
              className="py-3 rounded-full border border-gray-300 hover:bg-gray-100 text-gray-700 font-bold text-xs uppercase tracking-wider block"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      ) : (
        /* STANDARD CHECKOUT DETAILS */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT 7 COLS: Shipping & Payment Billing Forms */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Form Section */}
            <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-xs">
              <h2 className="text-lg font-extrabold text-gray-800 tracking-tight mb-6 pb-3 border-b border-gray-100">
                {t("shippingDetails")}
              </h2>

              <form onSubmit={handleSubmitOrder} className="space-y-4 text-xs">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-gray-600 mb-1">{t("fullName")} *</label>
                    <input
                      type="text"
                      placeholder="e.g. Asif Rahman"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      className="w-full text-xs p-3 border border-gray-200 rounded-xl focus:ring-1 focus:ring-pitch-green focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-gray-600 mb-1">{t("phoneNumber")} *</label>
                    <input
                      type="tel"
                      placeholder="e.g. 017XXXXXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="w-full text-xs p-3 border border-gray-200 rounded-xl focus:ring-1 focus:ring-pitch-green focus:outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-gray-600 mb-1">{t("emailAddress")}</label>
                  <input
                    type="email"
                    placeholder="e.g. asif@mail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs p-3 border border-gray-200 rounded-xl focus:ring-1 focus:ring-pitch-green focus:outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-gray-600 mb-1">{t("shippingDivision")} *</label>
                    <select
                      value={selectedDivision}
                      onChange={(e) => handleDivisionChange(e.target.value)}
                      className="w-full text-xs p-3 border border-gray-200 rounded-xl bg-white focus:ring-1 focus:ring-pitch-green focus:outline-hidden font-bold text-gray-700"
                    >
                      {Object.keys(divisions).map((div) => (
                        <option key={div} value={div}>{div}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block font-bold text-gray-600 mb-1">{t("shippingDistrict")} *</label>
                    <select
                      value={selectedDistrict}
                      onChange={(e) => setSelectedDistrict(e.target.value)}
                      className="w-full text-xs p-3 border border-gray-200 rounded-xl bg-white focus:ring-1 focus:ring-pitch-green focus:outline-hidden font-bold text-gray-700"
                    >
                      {divisions[selectedDivision].map((dist) => (
                        <option key={dist} value={dist}>{dist}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-gray-600 mb-1">{t("deliveryArea")} *</label>
                  <textarea
                    rows="2.5"
                    placeholder="Street name, holding number, area name..."
                    value={deliveryArea}
                    onChange={(e) => setDeliveryArea(e.target.value)}
                    required
                    className="w-full text-xs p-3 border border-gray-200 rounded-xl focus:ring-1 focus:ring-pitch-green focus:outline-hidden"
                  />
                </div>

              </form>
            </div>

            {/* Payment Method Selector Grid */}
            <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-xs space-y-6">
              <h2 className="text-lg font-extrabold text-gray-800 tracking-tight pb-3 border-b border-gray-100">
                {t("paymentMethod")}
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                
                {/* Cash on Delivery */}
                <button
                  onClick={() => setPaymentMethod("cod")}
                  className={`p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                    paymentMethod === "cod" 
                      ? "border-pitch-green bg-emerald-50 text-pitch-green" 
                      : "border-gray-200 text-gray-600 hover:border-gray-300 bg-white"
                  }`}
                >
                  <div className="text-2xl mb-1">💵</div>
                  <span className="font-extrabold text-[10px] uppercase tracking-wide">Cash on Delivery</span>
                </button>

                {/* bKash Pink Wallet */}
                <button
                  onClick={() => setPaymentMethod("bkash")}
                  className={`p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                    paymentMethod === "bkash" 
                      ? "border-pink-500 bg-pink-50 text-pink-700" 
                      : "border-gray-200 text-gray-600 hover:border-gray-300 bg-white"
                  }`}
                >
                  <div className="h-6 w-12 mx-auto bg-cover bg-center mb-1 flex items-center justify-center font-bold text-white text-xs bg-pink-600 rounded-md">bKash</div>
                  <span className="font-extrabold text-[10px] uppercase tracking-wide">bKash Payment</span>
                </button>

                {/* Nagad Red Wallet */}
                <button
                  onClick={() => setPaymentMethod("nagad")}
                  className={`p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                    paymentMethod === "nagad" 
                      ? "border-orange-500 bg-orange-50 text-orange-700" 
                      : "border-gray-200 text-gray-600 hover:border-gray-300 bg-white"
                  }`}
                >
                  <div className="h-6 w-12 mx-auto bg-cover bg-center mb-1 flex items-center justify-center font-bold text-white text-xs bg-orange-600 rounded-md">Nagad</div>
                  <span className="font-extrabold text-[10px] uppercase tracking-wide">Nagad Wallet</span>
                </button>

                {/* Rocket Purple */}
                <button
                  onClick={() => setPaymentMethod("rocket")}
                  className={`p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                    paymentMethod === "rocket" 
                      ? "border-purple-500 bg-purple-50 text-purple-700" 
                      : "border-gray-200 text-gray-600 hover:border-gray-300 bg-white"
                  }`}
                >
                  <div className="h-6 w-12 mx-auto bg-cover bg-center mb-1 flex items-center justify-center font-bold text-white text-xs bg-purple-600 rounded-md">Rocket</div>
                  <span className="font-extrabold text-[10px] uppercase tracking-wide">Rocket Pay</span>
                </button>

                {/* Card Payment */}
                <button
                  onClick={() => setPaymentMethod("card")}
                  className={`p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                    paymentMethod === "card" 
                      ? "border-blue-500 bg-blue-50 text-blue-700" 
                      : "border-gray-200 text-gray-600 hover:border-gray-300 bg-white"
                  }`}
                >
                  <div className="text-2xl mb-1">💳</div>
                  <span className="font-extrabold text-[10px] uppercase tracking-wide">Debit/Credit Card</span>
                </button>

              </div>

              {/* DYNAMIC SUBSECTION: BKASH SIMULATION MODAL/DRAWER */}
              {paymentMethod === "bkash" && bkashStep > 0 && (
                <div className="mt-4 border-2 border-pink-500 rounded-2xl p-6 bg-pink-50/40 text-xs">
                  <div className="flex items-center gap-3 pb-3 border-b border-pink-100 mb-4">
                    <div className="h-8 w-16 bg-pink-600 text-white rounded-md font-extrabold text-xs flex items-center justify-center">bKash</div>
                    <div>
                      <h4 className="font-bold text-pink-900">bKash Account Verification</h4>
                      <p className="text-[9px] text-pink-700">Simulating Bangladesh standard bKash API checkout</p>
                    </div>
                  </div>

                  {bkashStep === 1 && (
                    <form onSubmit={handleBkashPhoneSubmit} className="space-y-4">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-pink-900 mb-1">Enter bKash Mobile Number *</label>
                        <div className="flex gap-2">
                          <input
                            type="tel"
                            placeholder="e.g. 017XXXXXXXX"
                            value={bkashPhone}
                            onChange={(e) => setBkashPhone(e.target.value)}
                            required
                            className="bg-white border border-pink-200 text-gray-800 px-3.5 py-2.5 rounded-xl grow focus:ring-1 focus:ring-pink-500"
                          />
                          <button
                            type="submit"
                            className="bg-pink-600 hover:bg-pink-700 text-white font-bold px-5 py-2 rounded-xl"
                          >
                            Proceed
                          </button>
                        </div>
                      </div>
                    </form>
                  )}

                  {bkashStep === 2 && (
                    <form onSubmit={handleBkashPinSubmit} className="space-y-4">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-pink-900 mb-1">Enter 4-Digit bKash PIN *</label>
                        <p className="text-[9px] text-pink-600 mb-2">Simulated Secure Verification: Sandbox Environment</p>
                        <div className="flex gap-2">
                          <input
                            type="password"
                            placeholder="••••"
                            maxLength="4"
                            value={bkashPin}
                            onChange={(e) => setBkashPin(e.target.value)}
                            required
                            className="bg-white border border-pink-200 text-gray-800 text-center tracking-widest text-lg font-bold py-1.5 rounded-xl w-32 focus:ring-1 focus:ring-pink-500"
                          />
                          <button
                            type="submit"
                            className="bg-pink-600 hover:bg-pink-700 text-white font-bold px-6 py-2.5 rounded-xl grow"
                          >
                            Confirm Payment (৳{total})
                          </button>
                        </div>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* CARD PAYMENTS DETAILS MOCKUP */}
              {paymentMethod === "card" && (
                <div className="border border-gray-200 rounded-2xl p-5 space-y-4 text-xs bg-gray-50/50">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-gray-600 mb-1">Card Number *</label>
                      <input
                        type="text"
                        placeholder="•••• •••• •••• ••••"
                        className="w-full p-2.5 bg-white border border-gray-200 rounded-lg focus:ring-1 focus:ring-pitch-green"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-gray-600 mb-1">Cardholder Name *</label>
                      <input
                        type="text"
                        placeholder="e.g. Asif Rahman"
                        className="w-full p-2.5 bg-white border border-gray-200 rounded-lg focus:ring-1 focus:ring-pitch-green"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-gray-600 mb-1">Expiry Date *</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-full p-2.5 bg-white border border-gray-200 rounded-lg focus:ring-1 focus:ring-pitch-green"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-gray-600 mb-1">CVV / CVN *</label>
                      <input
                        type="password"
                        maxLength="3"
                        placeholder="•••"
                        className="w-full p-2.5 bg-white border border-gray-200 rounded-lg focus:ring-1 focus:ring-pitch-green"
                      />
                    </div>
                  </div>
                </div>
              )}

            </div>

          </div>

          {/* RIGHT 5 COLS: Checkout Order Sum Grid & Coupons */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Order Items review card */}
            <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-xs space-y-4">
              <h3 className="font-extrabold text-sm uppercase tracking-wider text-gray-800 pb-3 border-b border-gray-100 flex items-center gap-2">
                <ShoppingBag size={16} className="text-pitch-green" />
                <span>{t("orderSummary")}</span>
              </h3>

              <div className="space-y-3.5 max-h-60 overflow-y-auto pr-2">
                {cart.map((item) => (
                  <div 
                    key={`${item.id}-${item.selectedSize}-${item.selectedCut}`}
                    className="flex items-center gap-3 text-xs"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-12 w-12 object-cover rounded-lg border border-gray-100"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-800 truncate">
                        {language === "en" ? item.name : item.nameBn}
                      </h4>
                      <p className="text-[10px] text-gray-400 mt-0.5">
                        Qty: {item.quantity} {item.selectedSize && `| Size: ${item.selectedSize}`} {item.selectedCut && `| ${item.selectedCut}`}
                      </p>
                    </div>
                    <span className="font-bold text-gray-700">
                      ৳{(item.salePrice || item.price) * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              {/* Coupon inputs bar */}
              <form onSubmit={handleApplyCoupon} className="pt-4 border-t border-gray-100/80 flex items-center gap-2 text-xs">
                <div className="relative grow">
                  <input
                    type="text"
                    placeholder={t("couponPlaceholder")}
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="w-full p-2.5 pl-8 border border-gray-200 rounded-xl focus:ring-1 focus:ring-pitch-green focus:outline-hidden"
                  />
                  <Ticket size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
                <button
                  type="submit"
                  className="bg-pitch-green hover:bg-pitch-green-dark text-white font-bold px-4 py-2.5 rounded-xl cursor-pointer shrink-0"
                >
                  {t("apply")}
                </button>
              </form>
              
              {couponCode && (
                <p className="text-[10px] text-emerald-600 font-bold">
                  Coupon code `{couponCode}` applied successfully! 10% discount subtracted.
                </p>
              )}
              {couponError && <p className="text-[10px] text-red-500 font-bold">{couponError}</p>}

              {/* Calculations Box */}
              <div className="pt-4 border-t border-gray-100 space-y-2.5 text-xs">
                
                <div className="flex justify-between text-gray-500">
                  <span>{t("subtotal")}</span>
                  <span className="font-semibold text-gray-700">৳{subtotal}</span>
                </div>
                
                <div className="flex justify-between text-gray-500">
                  <span>{t("discount")}</span>
                  <span className="font-semibold text-emerald-600">-৳{discount}</span>
                </div>

                <div className="flex justify-between text-gray-500">
                  <span>{t("shipping")}</span>
                  <span className="font-semibold text-gray-700">
                    {shippingCharge === 0 ? (
                      <span className="text-emerald-600 font-bold uppercase text-[10px] bg-emerald-50 px-2 py-0.5 rounded-xs">FREE</span>
                    ) : (
                      `৳${shippingCharge}`
                    )}
                  </span>
                </div>

                <div className="flex justify-between text-gray-800 font-extrabold text-sm border-t border-gray-200/80 pt-3">
                  <span>{t("total")}</span>
                  <span className="text-pitch-green">৳{total}</span>
                </div>

              </div>

              {/* Security Badge */}
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 flex items-start gap-2 mt-4 text-[10px] text-emerald-800 font-semibold leading-normal">
                <ShieldCheck size={16} className="text-emerald-600 shrink-0" />
                <span>By placing the order, you authorize the secure transaction of BDT funds. All goalkeeper gloves carry factory original quality guarantees.</span>
              </div>

              {/* Big CTA checkout submit */}
              {paymentMethod !== "bkash" && (
                <button
                  onClick={handleSubmitOrder}
                  className="w-full mt-4 py-3 rounded-full glow-btn-orange font-bold text-xs uppercase tracking-wider text-center cursor-pointer block"
                >
                  {t("placeOrder", { amount: total })}
                </button>
              )}

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
