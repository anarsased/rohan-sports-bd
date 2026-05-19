import React, { createContext, useState, useContext, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // Cart state
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("rohan_cart");
    return saved ? JSON.parse(saved) : [];
  });

  // Wishlist state
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("rohan_wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  // Compare products state (max 3 items)
  const [compareList, setCompareList] = useState(() => {
    const saved = localStorage.getItem("rohan_compare");
    return saved ? JSON.parse(saved) : [];
  });

  // Active coupon state
  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);

  // Orders log (for Order Tracking Page)
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("rohan_orders");
    if (saved) return JSON.parse(saved);
    
    // Seed standard order for testing/demonstration
    const seed = [
      {
        id: "RS-9875",
        phone: "01749768911",
        fullName: "Sabbir Hossain",
        date: "2026-05-18",
        status: "shipped", // ordered, confirmed, shipped, delivered
        items: [
          { id: 1, name: "Rohan Elite Pro Contact-Grip V1", price: 3200, quantity: 1, selectedSize: 9, selectedCut: "Negative Cut" }
        ],
        shippingCharge: 80,
        discount: 320,
        total: 2960,
        paymentMethod: "bkash",
        division: "Dhaka",
        district: "Dhaka City",
        deliveryArea: "House 12, Road 4, Dhanmondi"
      }
    ];
    localStorage.setItem("rohan_orders", JSON.stringify(seed));
    return seed;
  });

  useEffect(() => {
    localStorage.setItem("rohan_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("rohan_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("rohan_compare", JSON.stringify(compareList));
  }, [compareList]);

  useEffect(() => {
    localStorage.setItem("rohan_orders", JSON.stringify(orders));
  }, [orders]);

  // Cart actions
  const addToCart = (product, quantity = 1, selectedSize = null, selectedCut = null) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) =>
          item.id === product.id &&
          item.selectedSize === selectedSize &&
          item.selectedCut === selectedCut
      );

      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += quantity;
        return newCart;
      }

      return [
        ...prevCart,
        {
          ...product,
          quantity,
          selectedSize: selectedSize || (product.sizes ? product.sizes[0] : null),
          selectedCut: selectedCut || (product.cuts ? product.cuts[0] : null),
        },
      ];
    });
  };

  const removeFromCart = (id, selectedSize = null, selectedCut = null) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) =>
          !(
            item.id === id &&
            item.selectedSize === selectedSize &&
            item.selectedCut === selectedCut
          )
      )
    );
  };

  const updateQuantity = (id, selectedSize = null, selectedCut = null, newQty) => {
    if (newQty < 1) return;
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id &&
        item.selectedSize === selectedSize &&
        item.selectedCut === selectedCut
          ? { ...item, quantity: newQty }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setCouponCode("");
    setDiscountPercent(0);
  };

  // Wishlist actions
  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  // Compare actions
  const toggleCompare = (product) => {
    setCompareList((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      if (prev.length >= 3) {
        // Limit to max 3 items
        alert("You can compare up to 3 products at a time.");
        return prev;
      }
      return [...prev, product];
    });
  };

  // Coupon
  const applyCoupon = (code) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === "ROHAN10") {
      setCouponCode("ROHAN10");
      setDiscountPercent(10);
      return { success: true, discountPercent: 10 };
    }
    return { success: false, message: "Invalid Coupon Code" };
  };

  // Add new order
  const addNewOrder = (orderData) => {
    const newOrder = {
      ...orderData,
      id: `RS-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().split("T")[0],
      status: "ordered",
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  // Order Search/Tracking
  const getOrderByIdOrPhone = (query) => {
    const clean = query.trim().toUpperCase();
    return orders.find(
      (order) => order.id.toUpperCase() === clean || order.phone === query.trim()
    );
  };

  // Calculation summaries
  const getCartSubtotal = () => {
    return cart.reduce((sum, item) => sum + (item.salePrice || item.price) * item.quantity, 0);
  };

  const getDiscountAmount = () => {
    const subtotal = getCartSubtotal();
    return Math.round((subtotal * discountPercent) / 100);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        compareList,
        couponCode,
        discountPercent,
        orders,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        toggleCompare,
        applyCoupon,
        addNewOrder,
        getOrderByIdOrPhone,
        getCartSubtotal,
        getDiscountAmount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
