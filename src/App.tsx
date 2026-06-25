import React, { useState, useEffect } from 'react';
import { Star, MessageSquare, Phone, X, CheckCircle2, ChevronLeft, ChevronRight, ArrowRight, ShieldCheck, User, Sparkles } from 'lucide-react';

import { Handbag, CartItem, Order, CustomerDetails, CallRequest, ContactMessage, Review } from './types';
import { INITIAL_PRODUCTS, CATEGORIES, SERVICES, INITIAL_REVIEWS } from './data';

import Header from './components/Header';
import Footer from './components/Footer';
import HeroSlider from './components/HeroSlider';
import ProductCard from './components/ProductCard';
import ShopView from './components/ShopView';
import ProductDetailsView from './components/ProductDetailsView';
import CartView from './components/CartView';
import CheckoutView from './components/CheckoutView';
import CustomerDashboardView from './components/CustomerDashboardView';
import AdminDashboardView from './components/AdminDashboardView';
import AboutUsView from './components/AboutUsView';
import ContactUsView from './components/ContactUsView';

// Helper proxies for safe local storage
const loadFromStorage = <T,>(key: string, defaultValue: T): T => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const saveToStorage = <T,>(key: string, value: T) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('Storage proxy blocked in iframe environment: ', e);
  }
};

export default function App() {
  // Navigation States
  const [currentView, setCurrentView] = useState<string>('home'); // home, shop, about, contact, cart, checkout, customer, admin, product-details
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [shopCategoryFilter, setShopCategoryFilter] = useState<string>('All');

  // Core Data States
  const [products, setProducts] = useState<Handbag[]>(() => loadFromStorage<Handbag[]>('luxe_products', INITIAL_PRODUCTS));
  const [cart, setCart] = useState<CartItem[]>(() => loadFromStorage<CartItem[]>('luxe_cart', []));
  const [wishlist, setWishlist] = useState<string[]>(() => loadFromStorage<string[]>('luxe_wishlist', []));
  
  // Create some initial mock orders so the dashboard doesn't look barren initially
  const defaultOrders: Order[] = [
    {
      id: 'ord-1042',
      customerDetails: {
        fullName: 'Anjali Govindavajhula',
        phone: '+918919449475',
        email: 'anjali@example.com',
        address: 'Colaba Causeway, Block C',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400005'
      },
      items: [
        { handbag: INITIAL_PRODUCTS[0], quantity: 1 },
        { handbag: INITIAL_PRODUCTS[1], quantity: 1 }
      ],
      total: 5498,
      date: '2026-06-20',
      status: 'Shipped',
      paymentMethod: 'UPI',
      paymentStatus: 'Paid'
    }
  ];
  const [orders, setOrders] = useState<Order[]>(() => loadFromStorage<Order[]>('luxe_orders', defaultOrders));

  const [callRequests, setCallRequests] = useState<CallRequest[]>(() => loadFromStorage<CallRequest[]>('luxe_calls', [
    {
      id: 'call-1',
      fullName: 'Aishwarya Sen',
      phone: '+919876543210',
      email: 'aishwarya@example.com',
      message: 'Interested in the Classic Black Leather Handbag custom strap customization.',
      date: '2026-06-24',
      status: 'Pending'
    }
  ]));
  
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>(() => loadFromStorage<ContactMessage[]>('luxe_contacts', []));
  const [reviews, setReviews] = useState<Review[]>(() => loadFromStorage<Review[]>('luxe_reviews', INITIAL_REVIEWS));
  
  const [customerDetails, setCustomerDetails] = useState<CustomerDetails>(() => loadFromStorage<CustomerDetails>('luxe_customer_details', {
    fullName: 'Anjali Govindavajhula',
    phone: '+918919449475',
    email: 'anjali@example.com',
    address: 'Colaba Causeway, Block C',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400005'
  }));

  // Authentication states
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true); // Logged in by default for high UX
  const [userRole, setUserRole] = useState<'customer' | 'admin'>('customer');

  // Modal Dialogs controllers
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [callName, setCallName] = useState('');
  const [callPhone, setCallPhone] = useState('');
  const [callEmail, setCallEmail] = useState('');
  const [callMsg, setCallMsg] = useState('');
  const [callFormSubmitted, setCallFormSubmitted] = useState(false);

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginRoleSelect, setLoginRoleSelect] = useState<'customer' | 'admin'>('customer');

  // Sync to local storage
  useEffect(() => {
    saveToStorage('luxe_products', products);
  }, [products]);

  useEffect(() => {
    saveToStorage('luxe_cart', cart);
  }, [cart]);

  useEffect(() => {
    saveToStorage('luxe_wishlist', wishlist);
  }, [wishlist]);

  useEffect(() => {
    saveToStorage('luxe_orders', orders);
  }, [orders]);

  useEffect(() => {
    saveToStorage('luxe_calls', callRequests);
  }, [callRequests]);

  useEffect(() => {
    saveToStorage('luxe_contacts', contactMessages);
  }, [contactMessages]);

  useEffect(() => {
    saveToStorage('luxe_reviews', reviews);
  }, [reviews]);

  useEffect(() => {
    saveToStorage('luxe_customer_details', customerDetails);
  }, [customerDetails]);

  // Core Actions
  const handleAddToCart = (product: Handbag, notify = true) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.handbag.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) {
          alert(`Luxury boutique warning: Only ${product.stock} bags available in our catalog stock.`);
          return prevCart;
        }
        return prevCart.map((item) =>
          item.handbag.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { handbag: product, quantity: 1 }];
    });
    if (notify) {
      alert(`👜 Luxurious item "${product.name}" added to your collection cart!`);
    }
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.handbag.id === productId) {
          const newQty = item.quantity + delta;
          if (newQty <= 0) return item;
          if (newQty > item.handbag.stock) {
            alert(`Only ${item.handbag.stock} bags available in stock.`);
            return item;
          }
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.handbag.id !== productId));
  };

  const handleBuyNow = (product: Handbag) => {
    handleAddToCart(product, false);
    setCurrentView('cart');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        alert('Item removed from your saved Wishlist.');
        return prev.filter((id) => id !== productId);
      } else {
        alert('❤️ Handbag added to your luxury saved Wishlist.');
        return [...prev, productId];
      }
    });
  };

  const handlePlaceOrder = (details: CustomerDetails, paymentMethod: 'UPI' | 'Card Payment' | 'Cash On Delivery') => {
    const subtotal = cart.reduce((acc, item) => acc + item.handbag.price * item.quantity, 0);
    const shippingFee = subtotal > 5000 ? 0 : 499;
    const finalTotal = subtotal + shippingFee;

    const newOrder: Order = {
      id: `ord-${Math.floor(1000 + Math.random() * 9000)}`,
      customerDetails: details,
      items: [...cart],
      total: finalTotal,
      date: new Date().toISOString().split('T')[0],
      status: 'Processing',
      paymentMethod: paymentMethod,
      paymentStatus: paymentMethod === 'Cash On Delivery' ? 'Pending' : 'Paid'
    };

    // Decrease stocks
    setProducts((prevProducts) =>
      prevProducts.map((p) => {
        const cartItem = cart.find((item) => item.handbag.id === p.id);
        if (cartItem) {
          return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
        }
        return p;
      })
    );

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]); // Clear cart
    setCustomerDetails(details); // Save last details
    setCurrentView('customer'); // Direct customer dashboard

    alert(`🎉 Order Placed Successfully!\n\nOrder ID: #${newOrder.id}\nThank you for choosing Luxe Handbags! Your dispatch tracking log is active.`);
  };

  const handleAddReview = (productId: string, rating: number, comment: string, customerName: string) => {
    const newRev: Review = {
      id: `rev-${Date.now()}`,
      productId,
      customerName,
      rating,
      comment,
      date: new Date().toISOString().split('T')[0]
    };

    setReviews((prev) => [newRev, ...prev]);

    // Recalculate handbag average rating
    setProducts((prevBags) =>
      prevBags.map((bag) => {
        if (bag.id === productId) {
          const matchedReviews = [...reviews.filter((r) => r.productId === productId), newRev];
          const sum = matchedReviews.reduce((acc, r) => acc + r.rating, 0);
          const avg = Number((sum / matchedReviews.length).toFixed(1));
          return {
            ...bag,
            rating: avg,
            reviewsCount: matchedReviews.length
          };
        }
        return bag;
      })
    );
  };

  const handleAddCallRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!callName.trim() || !callPhone.trim()) return;

    const newReq: CallRequest = {
      id: `call-${Date.now()}`,
      fullName: callName,
      phone: callPhone,
      email: callEmail || 'no-email@callnow.com',
      message: callMsg || 'Requested instant boutique callback.',
      date: new Date().toISOString().split('T')[0],
      status: 'Pending'
    };

    setCallRequests((prev) => [newReq, ...prev]);
    setCallFormSubmitted(true);
    setTimeout(() => {
      setIsCallModalOpen(false);
      setCallFormSubmitted(false);
      setCallName('');
      setCallPhone('');
      setCallEmail('');
      setCallMsg('');
    }, 4000);
  };

  const handleAddContactMessage = (name: string, email: string, phone: string, message: string) => {
    const msg: ContactMessage = {
      id: `msg-${Date.now()}`,
      name,
      email,
      phone,
      message,
      date: new Date().toISOString().split('T')[0]
    };
    setContactMessages((prev) => [msg, ...prev]);
  };

  // Auth Operations
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim()) return;

    setIsAuthenticated(true);
    setUserRole(loginRoleSelect);
    setIsLoginModalOpen(false);

    // If logging in as admin, switch view to admin panel
    if (loginRoleSelect === 'admin') {
      setCurrentView('admin');
    } else {
      setCurrentView('customer');
    }

    alert(`🔑 Logged in successfully as ${loginRoleSelect === 'admin' ? 'Atelier Admin' : 'Luxe Patron'}!`);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole('customer');
    setCurrentView('home');
    alert('Logged out from Luxe Handbags. Come back soon!');
  };

  // Admin Master controls
  const handleAdminAddProduct = (prod: Handbag) => {
    setProducts((prev) => [prod, ...prev]);
    alert(`Style "${prod.name}" successfully authorized and added to live catalog.`);
  };

  const handleAdminUpdateProduct = (updated: Handbag) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    alert(`Style "${updated.name}" inventory variables successfully updated.`);
  };

  const handleAdminDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    alert('Product successfully removed from catalog.');
  };

  const handleAdminUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const handleAdminUpdateOrderPaymentStatus = (orderId: string, paymentStatus: Order['paymentStatus']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, paymentStatus } : o))
    );
  };

  const handleAdminUpdateCallRequestStatus = (requestId: string, status: CallRequest['status']) => {
    setCallRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, status } : r))
    );
  };

  const handleSelectProductFromGrid = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentView('product-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="luxe-handbags-app" className="min-h-screen bg-white text-neutral-800 flex flex-col font-sans">
      
      {/* Dynamic Header */}
      <Header
        currentView={currentView}
        setCurrentView={(view) => {
          setShopCategoryFilter('All');
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        cart={cart}
        wishlist={wishlist}
        onOpenCallNow={() => setIsCallModalOpen(true)}
        isAuthenticated={isAuthenticated}
        onOpenLogin={() => setIsLoginModalOpen(true)}
        userRole={userRole}
        onLogout={handleLogout}
      />

      {/* Main viewport router */}
      <main className="flex-grow">
        
        {/* VIEW: HOME */}
        {currentView === 'home' && (
          <div className="space-y-16 pb-16">
            
            {/* Hero Section Slider */}
            <HeroSlider
              onShopNow={() => setCurrentView('shop')}
              onViewCollections={() => {
                setShopCategoryFilter('All');
                setCurrentView('shop');
              }}
            />

            {/* Featured Handbags Section (8 products) */}
            <section id="featured-products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              
              <div className="text-center max-w-xl mx-auto space-y-2">
                <span className="text-[10px] tracking-widest text-[#D8A48F] uppercase font-bold">Patron Favorites</span>
                <h2 className="text-3xl font-serif font-extrabold tracking-tight text-neutral-900 uppercase">
                  Featured Handbags
                </h2>
                <p className="text-xs sm:text-sm text-neutral-400 font-light">
                  Handpicked masterpiece styles defined by impeccable balance, full-grain luxury leather, and structural balance.
                </p>
              </div>

              {/* 8 Product Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                {products.slice(0, 8).map((bag) => (
                  <ProductCard
                    key={bag.id}
                    product={bag}
                    onAddToCart={handleAddToCart}
                    onBuyNow={handleBuyNow}
                    onSelect={handleSelectProductFromGrid}
                    isWishlisted={wishlist.includes(bag.id)}
                    onToggleWishlist={handleToggleWishlist}
                  />
                ))}
              </div>

              {/* View all button */}
              <div className="text-center pt-4">
                <button
                  onClick={() => setCurrentView('shop')}
                  className="px-8 py-3.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-widest flex items-center space-x-2 mx-auto shadow-md hover:shadow-lg transition-all"
                >
                  <span>Explore All Handbags</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </section>

            {/* Categories Section */}
            <section id="category-sections" className="bg-[#FAF6F0]/40 py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                
                <div className="text-center max-w-lg mx-auto space-y-2">
                  <span className="text-[10px] tracking-widest text-[#D8A48F] uppercase font-bold">Luxury Categories</span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-extrabold text-neutral-900">
                    Bespoke Categories
                  </h3>
                  <p className="text-xs text-neutral-400 font-light">
                    Browse our structured handbags tailored specifically for your lifestyle milestones.
                  </p>
                </div>

                {/* Categories cards grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                  {CATEGORIES.map((cat, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-xl overflow-hidden border border-neutral-100 shadow-sm flex flex-col justify-between group hover:shadow-lg transition-shadow"
                    >
                      <div className="aspect-[4/3] bg-neutral-50 overflow-hidden relative shrink-0">
                        <img src={cat.image} alt={cat.name} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-black/10" />
                      </div>
                      <div className="p-4 flex-grow flex flex-col justify-between space-y-3">
                        <div className="space-y-1">
                          <h4 className="font-serif font-bold text-neutral-900 text-sm sm:text-base">{cat.name}</h4>
                          <p className="text-[11px] text-neutral-400 font-light line-clamp-2">{cat.description}</p>
                        </div>
                        <button
                          onClick={() => {
                            setShopCategoryFilter(cat.name);
                            setCurrentView('shop');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="w-full py-2 text-xxs font-bold text-neutral-700 hover:text-white border border-neutral-200 hover:border-neutral-900 hover:bg-neutral-900 rounded-md transition-all uppercase tracking-wider text-center"
                        >
                          Explore Category
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </section>

            {/* Services Section */}
            <section id="services-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              
              <div className="text-center max-w-lg mx-auto space-y-2">
                <span className="text-[10px] tracking-widest text-[#D8A48F] uppercase font-bold">Why Luxe Handbags</span>
                <h3 className="text-2xl sm:text-3xl font-serif font-extrabold text-neutral-900">
                  Premium Boutique Services
                </h3>
                <p className="text-xs text-neutral-400 font-light">Our commitments to securing a bespoke and elite purchase journey.</p>
              </div>

              {/* Services cards grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {SERVICES.map((serv, index) => (
                  <div
                    key={index}
                    className="p-6 bg-white rounded-2xl border border-neutral-100 shadow-sm space-y-4 hover:shadow transition-shadow"
                  >
                    <div className="flex items-center space-x-3 text-[#D8A48F]">
                      <span className="text-xl font-bold bg-[#FAF6F0] p-3 rounded-full border border-neutral-50">✦</span>
                      <h4 className="font-serif font-bold text-neutral-900 text-sm sm:text-base">{serv.title}</h4>
                    </div>
                    <p className="text-xs text-neutral-500 leading-relaxed font-light">{serv.description}</p>
                    
                    {/* WhatsApp button inside service card */}
                    <button
                      onClick={() => {
                        const message = `Hello Luxe Handbags! I want to chat with you regarding your luxury services and policies. Please assist.`;
                        const url = `https://wa.me/918919449475?text=${encodeURIComponent(message)}`;
                        window.open(url, '_blank', 'referrerPolicy=no-referrer');
                      }}
                      className="inline-flex items-center space-x-1 px-3 py-1.5 rounded bg-emerald-50 text-emerald-700 font-bold text-[10px] uppercase tracking-wider border border-emerald-100"
                    >
                      <span>Chat With Us</span>
                    </button>
                  </div>
                ))}
              </div>

            </section>

          </div>
        )}

        {/* VIEW: SHOP */}
        {currentView === 'shop' && (
          <ShopView
            products={products}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onSelectProduct={handleSelectProductFromGrid}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            // Passing the temporary category set from category explore click
            key={shopCategoryFilter} // Re-mount shop component on filter change
          />
        )}

        {/* VIEW: PRODUCT DETAILS */}
        {currentView === 'product-details' && selectedProductId && (
          (() => {
            const prod = products.find((p) => p.id === selectedProductId);
            if (!prod) return <div className="p-8 text-center">Product style not found.</div>;
            return (
              <ProductDetailsView
                product={prod}
                reviews={reviews}
                onBack={() => setCurrentView('shop')}
                onAddToCart={handleAddToCart}
                onBuyNow={handleBuyNow}
                isWishlisted={wishlist.includes(prod.id)}
                onToggleWishlist={handleToggleWishlist}
                onAddReview={handleAddReview}
              />
            );
          })()
        )}

        {/* VIEW: CART */}
        {currentView === 'cart' && (
          <CartView
            cart={cart}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onCheckout={() => setCurrentView('checkout')}
            onContinueShopping={() => setCurrentView('shop')}
          />
        )}

        {/* VIEW: CHECKOUT */}
        {currentView === 'checkout' && (
          <CheckoutView
            cart={cart}
            defaultCustomerDetails={customerDetails}
            onPlaceOrder={handlePlaceOrder}
            onBackToCart={() => setCurrentView('cart')}
          />
        )}

        {/* VIEW: ABOUT */}
        {currentView === 'about' && <AboutUsView />}

        {/* VIEW: CONTACT */}
        {currentView === 'contact' && <ContactUsView onAddContactMessage={handleAddContactMessage} />}

        {/* VIEW: CUSTOMER DASHBOARD */}
        {currentView === 'customer' && (
          <CustomerDashboardView
            customerDetails={customerDetails}
            onUpdateCustomerDetails={setCustomerDetails}
            orders={orders}
            wishlist={wishlist}
            products={products}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onLogout={handleLogout}
            onNavigateToShop={() => setCurrentView('shop')}
            onNavigateToAdmin={() => setCurrentView('admin')}
            isAdminUser={true} // Allow switching to admin easily in this demo
          />
        )}

        {/* VIEW: ADMIN DASHBOARD */}
        {currentView === 'admin' && (
          <AdminDashboardView
            products={products}
            onAddProduct={handleAdminAddProduct}
            onUpdateProduct={handleAdminUpdateProduct}
            onDeleteProduct={handleAdminDeleteProduct}
            orders={orders}
            onUpdateOrderStatus={handleAdminUpdateOrderStatus}
            onUpdateOrderPaymentStatus={handleAdminUpdateOrderPaymentStatus}
            callRequests={callRequests}
            onUpdateCallRequestStatus={handleAdminUpdateCallRequestStatus}
            onNavigateToShop={() => setCurrentView('shop')}
          />
        )}

      </main>

      {/* Dynamic Footer */}
      <Footer setCurrentView={setCurrentView} />

      {/* POPUP MODAL: Call Now Callback Form */}
      {isCallModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6 md:p-8 space-y-6 relative border border-neutral-100 animate-fade-in">
            
            <button
              onClick={() => setIsCallModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-neutral-100 text-neutral-400 hover:text-neutral-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2">
              <span className="text-xl">📞</span>
              <h3 className="font-serif font-bold text-xl text-neutral-900">Request Boutique Call Back</h3>
              <p className="text-xs text-neutral-400 font-light">Leave your contact details and a consultant will call you shortly.</p>
            </div>

            {callFormSubmitted ? (
              <div className="p-4 bg-emerald-50 text-emerald-800 text-xs sm:text-sm rounded-lg border border-emerald-100 text-center space-y-1">
                <p className="font-bold">Thank you, we will contact you soon.</p>
                <p className="text-xxs font-light text-neutral-500">Your consultation request is logged securely.</p>
              </div>
            ) : (
              <form onSubmit={handleAddCallRequest} className="space-y-4 text-xs">
                
                <div className="space-y-1">
                  <label className="font-bold text-neutral-700 uppercase tracking-wider">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={callName}
                    onChange={(e) => setCallName(e.target.value)}
                    className="w-full p-3 rounded border border-neutral-200 bg-neutral-50/50 focus:outline-none focus:border-[#D8A48F]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-neutral-700 uppercase tracking-wider">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 89194 49475"
                    value={callPhone}
                    onChange={(e) => setCallPhone(e.target.value)}
                    className="w-full p-3 rounded border border-neutral-200 bg-neutral-50/50 focus:outline-none focus:border-[#D8A48F]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-neutral-700 uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={callEmail}
                    onChange={(e) => setCallEmail(e.target.value)}
                    className="w-full p-3 rounded border border-neutral-200 bg-neutral-50/50 focus:outline-none focus:border-[#D8A48F]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-neutral-700 uppercase tracking-wider">Details / Style of Interest</label>
                  <textarea
                    rows={3}
                    placeholder="Let us know what handbag style or custom request you are inquiring about..."
                    value={callMsg}
                    onChange={(e) => setCallMsg(e.target.value)}
                    className="w-full p-3 rounded border border-neutral-200 bg-neutral-50/50 focus:outline-none focus:border-[#D8A48F] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D8A48F] to-[#E5A995] text-white font-bold uppercase tracking-wider shadow hover:opacity-95 transition-opacity"
                >
                  Submit Call Request
                </button>

              </form>
            )}

            <div className="text-center text-[10px] text-neutral-400 font-light border-t pt-3">
              Direct Helpline Line: <strong className="font-bold text-neutral-600">+918919449475</strong>
            </div>

          </div>
        </div>
      )}

      {/* POPUP MODAL: Login Modal Dialog */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6 md:p-8 space-y-6 relative border border-neutral-100">
            
            <button
              onClick={() => setIsLoginModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-neutral-100 text-neutral-400 hover:text-neutral-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2">
              <span className="text-2xl">🔒</span>
              <h3 className="font-serif font-bold text-xl text-neutral-900">Boutique Sign In</h3>
              <p className="text-xs text-neutral-400 font-light">Access your saved collections, shipping logs, and profile.</p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
              
              {/* Select login role */}
              <div className="space-y-1">
                <label className="font-bold text-neutral-700 uppercase tracking-wider">Select Access Role</label>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setLoginRoleSelect('customer')}
                    className={`py-2 rounded-md border text-center font-bold uppercase transition-all ${
                      loginRoleSelect === 'customer'
                        ? 'bg-neutral-900 border-neutral-900 text-white shadow-sm'
                        : 'border-neutral-200 text-neutral-500 bg-white hover:bg-neutral-50'
                    }`}
                  >
                    Luxe Patron
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoginRoleSelect('admin')}
                    className={`py-2 rounded-md border text-center font-bold uppercase transition-all ${
                      loginRoleSelect === 'admin'
                        ? 'bg-rose-950 border-rose-950 text-rose-300 shadow-sm'
                        : 'border-neutral-200 text-neutral-500 bg-white hover:bg-neutral-50'
                    }`}
                  >
                    Atelier Admin
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-neutral-700 uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. customer@example.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full p-3 rounded border border-neutral-200 bg-neutral-50/50 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-neutral-700 uppercase tracking-wider">Security Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full p-3 rounded border border-neutral-200 bg-neutral-50/50 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D8A48F] to-[#E5A995] text-white font-bold uppercase tracking-wider shadow"
              >
                Sign In To Account
              </button>

            </form>

            <div className="text-center text-[10px] text-neutral-400 font-light">
              <p>For quick evaluation, you can enter any email/password to authenticate as a client or administrator.</p>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
