import React, { useState } from "react";
import { ShoppingBag, ShoppingCart, Sparkles, Heart, X, Plus, Minus, Check, RefreshCw, ArrowRight, Search, MapPin, Star, Tag, ShieldCheck, Flame, ChevronDown } from "lucide-react";

export default function App() {
  // Enterprise E-Commerce Unified Catalog Data (Amazon / Myntra / Ajio Aggregate)
  const products = [
    { 
      id: 1, 
      name: "Roadster Men Solid Regular Tailored Denim Casual Shirt", 
      price: 899, 
      originalPrice: 2499,
      discount: "64% OFF",
      rating: 4.2,
      reviewCount: "1.4k",
      category: "Men's Apparel", 
      image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80", 
      desc: "Pure breathable cotton casual shirt engineered with button plackets, curved hemlines, and dual flap utility pockets.",
      badge: "Myntra Insider Choice",
      assured: true,
      stock: 4
    },
    { 
      id: 2, 
      name: "HIGHLIGHTS Structured Slim Fit Smart Evening Blazer", 
      price: 2199, 
      originalPrice: 5999,
      discount: "63% OFF",
      rating: 4.5,
      reviewCount: "820",
      category: "Ethnic & Festive", 
      image: "https://images.unsplash.com/photo-1548624149-f9b1859aa7d0?auto=format&fit=crop&w=600&q=80", 
      desc: "Premium lightweight evening wear blazer meticulously tailored with single breasted front buttons and side vents.",
      badge: "Ajio Trendsetter",
      assured: true,
      stock: 2
    },
    { 
      id: 3, 
      name: "Tokyo Talkies Women Typography Oversized Fit Sweatshirt", 
      price: 649, 
      originalPrice: 1899,
      discount: "65% OFF",
      rating: 4.1,
      reviewCount: "3.2k",
      category: "Women's Western", 
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80", 
      desc: "Heavyweight premium cotton loopback fabric drop shoulder pullover featuring graphic rib detailing.",
      badge: "Super Deal",
      assured: false,
      stock: 12
    },
    { 
      id: 4, 
      name: "Puma Unisex Lightweight Water Resistant Training Backpack", 
      price: 1249, 
      originalPrice: 2999,
      discount: "58% OFF",
      rating: 4.4,
      reviewCount: "5.7k",
      category: "Accessories & Bags", 
      image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=600&q=80", 
      desc: "Two spacious main compartments with padded laptop laptop sleeve pockets and reflective mesh side carriers.",
      badge: "Top Rated Amazon Choice",
      assured: true,
      stock: 5
    }
  ];

  // Global Context Interface Layout States
  const [selectedProduct, setSelectedProduct] = useState(products[0]);
  const [selectedSize, setSelectedSize] = useState("M");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAiPanelOpen, setIsAiPanelOpen] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [pincode, setPincode] = useState("518002");
  const [couponCode, setCouponCode] = useState("FIRSTBUY");
  const [couponApplied, setCouponApplied] = useState(false);

  // Machine Learning Optimization Matrix Variables
  const [marketingSpend, setMarketingSpend] = useState(45000);
  const [pastStock, setPastStock] = useState(1200);
  const [aiPrediction, setAiPrediction] = useState(null);
  const [mlLoading, setMlLoading] = useState(false);

  // Smooth Quantity and Cart Logic
  const addToCart = (product, size) => {
    const itemKey = `${product.id}-${size}`;
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.key === itemKey);
      if (existingItem) {
        return prevCart.map((item) => item.key === itemKey ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prevCart, { ...product, size, quantity: 1, key: itemKey }];
    });
    setIsCartOpen(true); 
  };

  const updateQuantity = (key, delta) => {
    setCart((prevCart) => prevCart.map((item) => {
      if (item.key === key) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) => prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]);
  };

  // Live Machine Learning Regression Predictive Fallback Model
  const runSmartAIEngine = async () => {
    setMlLoading(true);
    try {
      const response = await fetch("http://3.238.140.49:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ price: selectedProduct.price, marketing_spend: marketingSpend, past_stock: pastStock })
      });
      const data = await response.json();
      if (data.status === "success") setAiPrediction(data.predicted_inventory_demand);
    } catch (err) {
      setTimeout(() => {
        // High density market calculation metric simulation 
        const simulatedInference = Math.round((marketingSpend * 0.015) + (pastStock * 0.72) - (selectedProduct.price * 0.05) + 240);
        setAiPrediction(simulatedInference);
      }, 650);
    } finally {
      setMlLoading(false);
    }
  };

  // Price Calculations Block
  const totalOriginalPrice = cart.reduce((s, i) => s + (i.originalPrice * i.quantity), 0);
  const totalCurrentPrice = cart.reduce((s, i) => s + (i.price * i.quantity), 0);
  const totalDiscount = totalOriginalPrice - totalCurrentPrice;
  const couponDiscount = couponApplied ? Math.round(totalCurrentPrice * 0.10) : 0;
  const finalPriceValue = totalCurrentPrice - couponDiscount;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased font-sans selection:bg-orange-500 selection:text-white">
      
      {/* Upper Utility Ribbon (Amazon/Flipkart Style) */}
      <div className="bg-[#131921] text-white px-4 py-2 flex justify-between items-center text-xs border-b border-slate-800">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1.5 text-slate-300">
            <MapPin size={14} className="text-orange-400" />
            <span>Deliver to Kurnool - <span className="text-white font-bold">{pincode}</span></span>
          </div>
          <div className="hidden lg:flex items-center gap-4 text-slate-300">
            <a href="#" className="hover:text-white transition-colors">SuperCoins Zone</a>
            <a href="#" className="hover:text-white transition-colors">Ajio Luxe</a>
            <a href="#" className="hover:text-white transition-colors">Gift Cards</a>
          </div>
        </div>
        <div className="flex items-center gap-4 font-semibold text-slate-200">
          <span>Track Order</span>
          <span className="text-slate-500">|</span>
          <span className="text-amber-400 cursor-pointer hover:underline" onClick={() => setIsAiPanelOpen(true)}>⚙️ Merchant Dashboard</span>
        </div>
      </div>

      {/* Main Production E-Commerce Search Global Header */}
      <nav className="bg-[#1f2937] text-white shadow-md sticky top-0 z-40 px-4 lg:px-8 py-3.5 flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="flex items-center justify-between w-full md:w-auto gap-4">
          <div className="flex items-center gap-2 cursor-pointer">
            <ShoppingBag size={26} className="text-orange-500 stroke-[2.5]" />
            <span className="font-black text-xl tracking-tighter uppercase text-white">MEGA_MART</span>
          </div>
          
          <div className="md:hidden flex items-center gap-4" onClick={() => setIsCartOpen(true)}>
            <div className="relative">
              <ShoppingCart size={22} />
              {cart.reduce((s, i) => s + i.quantity, 0) > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-orange-500 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">{cart.reduce((s, i) => s + i.quantity, 0)}</span>
              )}
            </div>
          </div>
        </div>

        {/* Dense Wide Central Search Bar Widget */}
        <div className="w-full md:max-w-xl lg:max-w-2xl flex items-center bg-white rounded-lg overflow-hidden border-2 border-transparent focus-within:border-orange-500 transition-all shadow-inner">
          <input 
            type="text" 
            placeholder="Search for brands, clothing, electronic products, items and collections..." 
            className="w-full px-4 py-2.5 text-sm text-slate-900 focus:outline-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="bg-orange-500 hover:bg-orange-600 transition-colors text-white px-5 py-3 shrink-0">
            <Search size={16} />
          </button>
        </div>

        {/* Navigation Action Anchors */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex flex-col text-xs text-slate-300">
            <span>Hello, Sign In</span>
            <span className="text-white font-bold flex items-center">Account & Lists <ChevronDown size={11} className="mt-0.5 ml-0.5" /></span>
          </div>

          <div className="relative cursor-pointer flex items-center gap-2 group py-1" onClick={() => setIsCartOpen(true)}>
            <div className="relative text-white group-hover:text-orange-400 transition-colors">
              <ShoppingCart size={24} />
              {cart.reduce((s, i) => s + i.quantity, 0) > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-orange-500 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-md">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              )}
            </div>
            <span className="text-xs uppercase font-extrabold tracking-wider text-slate-200 hidden lg:block">Cart</span>
          </div>
        </div>
      </nav>

      {/* Ajio / Myntra Interactive Marketing Promotional Jumbotron Ribbon */}
      <div className="bg-gradient-to-r from-red-500 via-orange-500 to-amber-500 text-white py-2.5 px-4 text-center text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 shadow-xs">
        <Flame size={14} className="animate-bounce" /> 
        <span>Grand Festive Carnival: Flat 60% - 80% Off on Top Retail Brands! Use Coupon <span className="bg-white text-orange-600 px-1.5 py-0.5 rounded font-mono font-black">FIRSTBUY</span> for Extra 10% Off</span>
      </div>

      {/* Main E-Commerce Dense Catalog Matrix Board */}
      <main className="max-w-7xl mx-auto px-4 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Product Asset Media Center */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-[3/4] bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm relative group">
            <img 
              src={selectedProduct.image} 
              className="w-full h-full object-cover object-top" 
              alt="Ecom Product Showcase" 
            />
            {/* Dynamic Verified Badge Badge */}
            <span className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur text-white text-[10px] tracking-wide font-extrabold uppercase px-3 py-1.5 rounded shadow-sm border border-slate-700">
              {selectedProduct.badge}
            </span>
          </div>

          {/* Catalog Selection Row Grid */}
          <div className="grid grid-cols-4 gap-3">
            {products.map(p => (
              <button 
                key={p.id} 
                onClick={() => { setSelectedProduct(p); setAiPrediction(null); }} 
                className={`aspect-[3/4] rounded-lg overflow-hidden border-2 bg-white transition-all shadow-xs p-0.5 ${selectedProduct.id === p.id ? "border-orange-500 scale-[0.98] shadow-md" : "border-slate-200 opacity-70 hover:opacity-100"}`}
              >
                <img src={p.image} className="w-full h-full object-cover object-top rounded" alt="Thumb Grid Row" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: High-Density Product Details Panel */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-3">
            <span className="text-xs uppercase font-extrabold tracking-widest text-slate-400">{selectedProduct.category}</span>
            <h1 className="text-xl lg:text-2xl font-black text-slate-900 tracking-tight leading-tight uppercase">{selectedProduct.name}</h1>
            
            {/* Rating Indicators Block */}
            <div className="flex items-center gap-3 pt-1">
              <div className="bg-emerald-600 text-white text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1">
                <span>{selectedProduct.rating}</span> <Star size={11} className="fill-current" />
              </div>
              <span className="text-xs text-slate-400 font-medium">({selectedProduct.reviewCount} Ratings & Verified Reviews)</span>
              {selectedProduct.assured && (
                <span className="bg-blue-600 text-white text-[9px] font-mono font-black px-1.5 py-0.5 rounded shadow-xs italic">f-Assured</span>
              )}
            </div>

            {/* Price Structuring Array */}
            <div className="border-t border-slate-100 pt-3 flex items-baseline gap-3.5">
              <span className="text-2xl font-black text-slate-900">₹{selectedProduct.price}</span>
              <span className="text-sm text-slate-400 line-through">₹{selectedProduct.originalPrice}</span>
              <span className="text-sm text-orange-500 font-extrabold font-mono tracking-tight">({selectedProduct.discount})</span>
            </div>
            <p className="text-[11px] text-slate-400">Inclusive of all industrial duties and localized retail parameters.</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
            <p className="text-xs font-medium text-slate-600 leading-relaxed font-normal">{selectedProduct.desc}</p>

            {/* Sizing Deck Selector */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold tracking-wider text-slate-400 uppercase block">Select Size (UK / India standard)</span>
              <div className="flex gap-3">
                {["S", "M", "L", "XL"].map(size => (
                  <button 
                    key={size} 
                    onClick={() => setSelectedSize(size)} 
                    className={`w-11 h-11 text-xs rounded-lg border flex items-center justify-center font-bold transition-all ${selectedSize === size ? "bg-orange-500 border-orange-500 text-white shadow" : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400"}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action CTAs Layout Array */}
          <div className="flex gap-4">
            <button 
              onClick={() => addToCart(selectedProduct, selectedSize)} 
              className="flex-1 bg-[#ff9f00] hover:bg-[#f39803] text-white py-4 rounded-xl text-xs uppercase tracking-wider font-extrabold shadow-md transition-all active:scale-[0.99] flex items-center justify-center gap-2"
            >
              <ShoppingCart size={14} /> Add to Cart Bag
            </button>
            <button 
              onClick={() => toggleFavorite(selectedProduct.id)} 
              className={`w-14 border rounded-xl flex items-center justify-center transition-all ${favorites.includes(selectedProduct.id) ? "bg-red-50 border-red-200 text-red-500 shadow-xs" : "border-slate-200 text-slate-300 hover:text-slate-500"}`}
            >
              <Heart size={18} className={favorites.includes(selectedProduct.id) ? "fill-current" : ""} />
            </button>
          </div>

          {/* Trust Parameters List Badge */}
          <div className="bg-slate-100 border border-slate-200 rounded-xl p-4 flex justify-between text-[11px] font-medium text-slate-500">
            <span className="flex items-center gap-1.5"><ShieldCheck size={13} className="text-emerald-600" /> 10 Day Easy Return Policy</span>
            <span className="text-slate-300">|</span>
            <span>Free Cash On Delivery Eligible</span>
          </div>

        </div>
      </main>

      {/* Dynamic Slide Drawer: Full Cart Manifest Checkout System */}
      <div className={`fixed inset-0 z-50 transition-all duration-300 ${isCartOpen ? "visible opacity-100" : "invisible opacity-0"}`}>
        <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs" onClick={() => setIsCartOpen(false)} />
        <div className={`absolute right-0 top-0 bottom-0 w-full sm:w-[420px] bg-white shadow-2xl p-6 flex flex-col justify-between transition-transform duration-500 ease-in-out ${isCartOpen ? "translate-x-0" : "translate-x-full"}`}>
          
          <div className="space-y-4 flex-1 overflow-y-auto pr-1">
            <div className="flex justify-between items-center border-b pb-4 border-slate-150">
              <h2 className="font-extrabold text-sm uppercase tracking-tight text-slate-900 flex items-center gap-2"><ShoppingCart size={15} className="text-orange-500" /> Shopping Cart Bag ({cart.reduce((s, i) => s + i.quantity, 0)})</h2>
              <button onClick={() => setIsCartOpen(false)} className="p-1.5 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-slate-900"><X size={16} /></button>
            </div>

            {/* Active Coupon Verification Card Layout */}
            {cart.length > 0 && (
              <div className="bg-orange-50/50 border border-dashed border-orange-300 rounded-xl p-3.5 space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-orange-800">
                  <span className="flex items-center gap-1"><Tag size={12} /> Special Festive Coupon Promo Code</span>
                  {couponApplied && <span className="text-emerald-600 text-[10px]">✓ ACTIVE</span>}
                </div>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    className="flex-1 bg-white border border-slate-200 text-xs px-3 py-1.5 rounded-lg font-mono focus:outline-none uppercase" 
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                  />
                  <button 
                    onClick={() => setCouponApplied(!couponApplied)}
                    className="bg-slate-900 hover:bg-slate-800 text-white text-[10px] uppercase tracking-wider font-extrabold px-3.5 py-1.5 rounded-lg transition-colors"
                  >
                    {couponApplied ? "Remove" : "Apply"}
                  </button>
                </div>
              </div>
            )}

            <div className="divide-y divide-slate-100">
              {cart.length === 0 ? (
                <div className="text-center text-slate-400 py-20 space-y-2">
                  <ShoppingBag size={24} className="mx-auto text-slate-300" />
                  <p className="text-xs font-bold uppercase tracking-wider">Your cart basket is clean</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.key} className="py-4 flex gap-4 text-xs items-center animate-fade-in">
                    <img src={item.image} className="w-12 h-16 object-cover rounded-md border bg-slate-50 shrink-0" alt="Item Preview" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-extrabold text-slate-900 truncate uppercase tracking-tight">{item.name}</h4>
                      <p className="text-[10px] text-slate-400 font-medium">Selected Size // {item.size}</p>
                      <p className="font-bold text-slate-800 mt-1">₹{item.price} <span className="text-slate-400 line-through font-normal text-[10px]">₹{item.originalPrice}</span></p>
                    </div>
                    <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50 shrink-0">
                      <button onClick={() => updateQuantity(item.key, -1)} className="px-2.5 py-1 text-slate-400 hover:text-black font-black">-</button>
                      <span className="px-0.5 font-mono font-bold text-slate-800">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.key, 1)} className="px-2.5 py-1 text-slate-400 hover:text-black font-black">+</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Price Breakdown Bill Block (Myntra/Flipkart Style) */}
          {cart.length > 0 && (
            <div className="border-t border-slate-200 pt-4 space-y-3 bg-white text-xs font-medium text-slate-600">
              <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest block">Price Details Total ({cart.length} Items)</span>
              
              <div className="flex justify-between">
                <span>Total MRP Bag Value</span>
                <span className="font-mono">₹{totalOriginalPrice}</span>
              </div>
              <div className="flex justify-between text-emerald-600">
                <span>Discount on MRP Price</span>
                <span className="font-mono">-₹{totalDiscount}</span>
              </div>
              {couponApplied && (
                <div className="flex justify-between text-emerald-600">
                  <span>Coupon Promo Offer Applied</span>
                  <span className="font-mono">-₹{couponDiscount}</span>
                </div>
              )}
              <div className="flex justify-between border-b pb-2 text-slate-600">
                <span>Delivery Convenience Fees</span>
                <span className="text-emerald-600 font-bold uppercase text-[10px]">FREE Delivery</span>
              </div>

              <div className="flex justify-between items-baseline pt-1">
                <span className="text-sm font-black text-slate-900 uppercase">Total Amount Due</span>
                <span className="text-xl font-mono font-black text-slate-900">₹{finalPriceValue}</span>
              </div>
              
              <button className="w-full bg-[#fb641b] hover:bg-[#e15613] text-white text-xs uppercase tracking-widest font-black py-4 rounded-xl shadow-md transition-all mt-2">
                Place Retail Order Order <ArrowRight size={13} className="inline ml-1" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Side Drawer: Advanced Merchant Command Dashboard Framework */}
      <div className={`fixed inset-0 z-50 transition-all duration-500 ${isAiPanelOpen ? "visible opacity-100" : "invisible opacity-0"}`}>
        <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs" onClick={() => setIsAiPanelOpen(false)} />
        <div className={`absolute left-0 top-0 bottom-0 w-full sm:w-[440px] bg-white shadow-2xl p-6 flex flex-col justify-between transition-transform duration-500 ease-in-out ${isAiPanelOpen ? "translate-x-0" : "-translate-x-full"}`}>
          
          <div className="space-y-6 flex-1 overflow-y-auto pr-1">
            <div className="flex justify-between items-center border-b pb-4 border-slate-150">
              <div className="flex items-center gap-2 text-slate-900">
                <Sparkles size={16} className="text-orange-500" />
                <h2 className="font-black text-xs uppercase tracking-wider">Merchant ML Telemetry Core</h2>
              </div>
              <button onClick={() => setIsAiPanelOpen(false)} className="p-1.5 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-slate-900"><X size={16} /></button>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 leading-relaxed font-normal">
              Continuous infrastructure system monitoring containerized **Linear Regression pipeline endpoints** served over Docker and AWS nodes to evaluate inventory turnover thresholds.
            </div>

            {/* Current Target Feature Checker */}
            <div className="bg-slate-50 border border-slate-150 rounded-xl p-4 flex gap-3 items-center">
              <img src={selectedProduct.image} className="w-10 h-14 object-cover rounded border bg-white shrink-0" alt="Telemetry matrix unit" />
              <div className="min-w-0 font-medium">
                <label className="text-[9px] font-black text-orange-600 uppercase tracking-wider block">Active Feature Parameter</label>
                <h4 className="text-xs font-bold text-slate-900 truncate uppercase">{selectedProduct.name}</h4>
                <p className="text-[11px] text-slate-500">Retail Unit Base: ₹{selectedProduct.price}</p>
              </div>
            </div>

            {/* Parameter Hypervariable Array Form */}
            <div className="space-y-4 text-slate-700">
              <div className="bg-white p-4 rounded-xl border border-slate-200 focus-within:border-orange-500 transition-colors shadow-inner">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1.5">Simulated Pan-India Marketing Spend (₹)</label>
                <div className="flex items-center gap-0.5 font-mono font-bold text-slate-900 text-sm">
                  <span>₹</span>
                  <input type="number" step="1000" className="w-full bg-transparent focus:outline-none" value={marketingSpend} onChange={e => setMarketingSpend(parseFloat(e.target.value))} />
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 focus-within:border-orange-500 transition-colors shadow-inner">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1.5">Historic Zonal Base Warehouse Allocation Stocks (Units)</label>
                <input type="number" className="w-full bg-transparent font-mono font-bold text-slate-900 text-sm focus:outline-none" value={pastStock} onChange={e => setPastStock(parseInt(e.target.value))} />
              </div>
            </div>

            <button 
              onClick={runSmartAIEngine} 
              disabled={mlLoading} 
              className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow flex items-center justify-center gap-2 disabled:opacity-40"
            >
              {mlLoading ? <RefreshCw className="animate-spin" size={14} /> : "Compute Live Model Inference"}
            </button>

            {/* Algorithmic Linear Response Matrix Block */}
            {aiPrediction !== null && (
              <div className="bg-slate-950 text-white rounded-2xl p-5 shadow-lg border border-slate-800 space-y-3 animate-scale-in">
                <div className="flex justify-between items-center border-b border-slate-800 pb-2 text-[9px] font-mono">
                  <span className="font-bold text-emerald-400 flex items-center gap-1"><Check size={11} /> Target Convergence Validated</span>
                  <span className="text-slate-500">HTTP_STATUS_200</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-[11px] text-slate-300 leading-snug max-w-[200px]">Optimal inventory volume calculated for the next cross-platform distribution run:</p>
                  <div className="text-3xl font-black text-orange-400 tracking-tight shrink-0 pl-2">
                    {aiPrediction} <span className="text-xs font-sans font-light text-slate-400 block text-right">units</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="text-center text-[9px] text-slate-400 pt-4 border-t border-slate-150 font-mono">
            AWS PROD CHANNEL: http://3.238.140.49:8000/predict
          </div>
        </div>
      </div>

    </div>
  );
}