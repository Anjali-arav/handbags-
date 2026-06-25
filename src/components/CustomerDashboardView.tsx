import React, { useState } from 'react';
import { User, ShoppingBag, Heart, MapPin, Star, ChevronRight, LogOut, CheckCircle, Clock, Truck, ArrowRight, ShieldAlert } from 'lucide-react';
import { Handbag, Order, CustomerDetails, CartItem } from '../types';

interface CustomerDashboardViewProps {
  customerDetails: CustomerDetails;
  onUpdateCustomerDetails: (details: CustomerDetails) => void;
  orders: Order[];
  wishlist: string[];
  products: Handbag[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Handbag) => void;
  onLogout: () => void;
  onNavigateToShop: () => void;
  onNavigateToAdmin: () => void;
  isAdminUser: boolean;
}

type TabType = 'profile' | 'orders' | 'wishlist' | 'addresses' | 'reviews';

export default function CustomerDashboardView({
  customerDetails,
  onUpdateCustomerDetails,
  orders,
  wishlist,
  products,
  onToggleWishlist,
  onAddToCart,
  onLogout,
  onNavigateToShop,
  onNavigateToAdmin,
  isAdminUser
}: CustomerDashboardViewProps) {
  const [activeTab, setActiveTab] = useState<TabType>('profile');
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  // Edit fields
  const [editName, setEditName] = useState(customerDetails.fullName || 'Anjali Govindavajhula');
  const [editPhone, setEditPhone] = useState(customerDetails.phone || '+918919449475');
  const [editEmail, setEditEmail] = useState(customerDetails.email || 'anjali@example.com');
  const [editAddress, setEditAddress] = useState(customerDetails.address || 'Colaba Causeway, Block C');
  const [editCity, setEditCity] = useState(customerDetails.city || 'Mumbai');
  const [editState, setEditState] = useState(customerDetails.state || 'Maharashtra');
  const [editPincode, setEditPincode] = useState(customerDetails.pincode || '400005');

  // Filter wishlisted products
  const wishlistedBags = products.filter((p) => wishlist.includes(p.id));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateCustomerDetails({
      fullName: editName,
      phone: editPhone,
      email: editEmail,
      address: editAddress,
      city: editCity,
      state: editState,
      pincode: editPincode
    });
    setIsEditingProfile(false);
  };

  const handleMoveToCart = (product: Handbag) => {
    onAddToCart(product);
    onToggleWishlist(product.id); // Remove from wishlist
  };

  const tabs = [
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'orders', label: 'My Orders', icon: ShoppingBag, badge: orders.length },
    { id: 'wishlist', label: 'Wishlist', icon: Heart, badge: wishlist.length },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
    { id: 'reviews', label: 'My Reviews', icon: Star }
  ];

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'Processing':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-1 text-xs font-semibold rounded-full bg-amber-50 text-amber-600 border border-amber-100">
            <Clock className="w-3.5 h-3.5" />
            <span>Processing</span>
          </span>
        );
      case 'Shipped':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-1 text-xs font-semibold rounded-full bg-blue-50 text-blue-600 border border-blue-100">
            <Truck className="w-3.5 h-3.5" />
            <span>Shipped</span>
          </span>
        );
      case 'Delivered':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Delivered</span>
          </span>
        );
    }
  };

  return (
    <div className="bg-[#FAF6F0]/40 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-[#111111] to-[#1e1e1e] rounded-2xl p-6 md:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest text-[#E5A995] font-bold">Welcome Back Patron</p>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#FAF6F0]">{customerDetails.fullName || 'Anjali Govindavajhula'}</h2>
            <p className="text-xs text-neutral-400 font-light">Luxe Handbags Elite Member since 2026</p>
          </div>
          <div className="flex items-center space-x-3">
            {isAdminUser && (
              <button
                onClick={onNavigateToAdmin}
                className="px-5 py-2.5 rounded-full border border-rose-400 text-rose-300 hover:bg-rose-500/10 text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-colors"
              >
                <ShieldAlert className="w-4 h-4" />
                <span>Go to Admin Panel</span>
              </button>
            )}
            <button
              onClick={onLogout}
              className="px-5 py-2.5 rounded-full bg-neutral-800 text-neutral-200 hover:bg-red-950 hover:text-red-300 text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Desktop Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sidebar Tabs (Lg: 3 cols) */}
          <div className="lg:col-span-3 bg-white rounded-2xl border border-neutral-100 shadow-md overflow-hidden p-4 space-y-1.5">
            <p className="text-xxs font-black text-neutral-400 uppercase tracking-widest px-3 pb-2 border-b border-neutral-100 mb-3">
              Salon Dashboard Menu
            </p>
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  className={`flex items-center justify-between w-full px-3 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#D8A48F] to-[#E5A995] text-white shadow-md'
                      : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="w-4.5 h-4.5" />
                    <span>{tab.label}</span>
                  </div>
                  {tab.badge !== undefined && tab.badge > 0 && (
                    <span className={`px-2 py-0.5 rounded-full text-xxs ${isActive ? 'bg-white text-[#D8A48F]' : 'bg-neutral-100 text-neutral-500'}`}>
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Tab Panel (Lg: 9 cols) */}
          <div className="lg:col-span-9 bg-white rounded-2xl border border-neutral-100 shadow-md p-6 sm:p-8 min-h-[400px]">
            
            {/* Tab: Profile */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                  <div>
                    <h3 className="font-serif font-bold text-xl text-neutral-900">Personal Salon Profile</h3>
                    <p className="text-xs text-neutral-400 font-light mt-0.5">Secure details related to your account.</p>
                  </div>
                  <button
                    onClick={() => {
                      if (!isEditingProfile) {
                        setEditName(customerDetails.fullName);
                        setEditPhone(customerDetails.phone);
                        setEditEmail(customerDetails.email);
                        setEditAddress(customerDetails.address);
                        setEditCity(customerDetails.city);
                        setEditState(customerDetails.state);
                        setEditPincode(customerDetails.pincode);
                      }
                      setIsEditingProfile(!isEditingProfile);
                    }}
                    className="px-4 py-1.5 rounded-full border border-neutral-300 text-neutral-700 hover:bg-neutral-50 text-xs font-bold uppercase"
                  >
                    {isEditingProfile ? 'Cancel' : 'Edit Profile'}
                  </button>
                </div>

                {isEditingProfile ? (
                  <form onSubmit={handleSaveProfile} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-neutral-700 uppercase tracking-wider">Full Name</label>
                        <input
                          type="text"
                          required
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="w-full text-xs p-3 rounded border border-neutral-200"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-neutral-700 uppercase tracking-wider">Phone</label>
                        <input
                          type="text"
                          required
                          value={editPhone}
                          onChange={(e) => setEditPhone(e.target.value)}
                          className="w-full text-xs p-3 rounded border border-neutral-200"
                        />
                      </div>
                      <div className="space-y-1 sm:col-span-2">
                        <label className="text-xs font-bold text-neutral-700 uppercase tracking-wider">Email Address</label>
                        <input
                          type="email"
                          required
                          value={editEmail}
                          onChange={(e) => setEditEmail(e.target.value)}
                          className="w-full text-xs p-3 rounded border border-neutral-200"
                        />
                      </div>
                    </div>
                    <div className="pt-4 border-t border-neutral-100 flex justify-end">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#D8A48F] to-[#E5A995] text-white text-xs font-bold uppercase tracking-wider shadow"
                      >
                        Save Personal Profile
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                    <div className="space-y-1 p-4 bg-neutral-50 rounded-xl border border-neutral-100">
                      <p className="text-xxs font-black text-neutral-400 uppercase tracking-widest">Patron Name</p>
                      <p className="text-sm font-bold text-neutral-800">{customerDetails.fullName || 'Anjali Govindavajhula'}</p>
                    </div>
                    <div className="space-y-1 p-4 bg-neutral-50 rounded-xl border border-neutral-100">
                      <p className="text-xxs font-black text-neutral-400 uppercase tracking-widest">Phone Line</p>
                      <p className="text-sm font-bold text-neutral-800">{customerDetails.phone || '+918919449475'}</p>
                    </div>
                    <div className="space-y-1 p-4 bg-neutral-50 rounded-xl border border-neutral-100 sm:col-span-2">
                      <p className="text-xxs font-black text-neutral-400 uppercase tracking-widest">Registered Email</p>
                      <p className="text-sm font-bold text-neutral-800">{customerDetails.email || 'anjali@example.com'}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tab: My Orders */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif font-bold text-xl text-neutral-900">Historical Handbag Orders</h3>
                  <p className="text-xs text-neutral-400 font-light mt-0.5">Track shipping and delivery logs of your purchases.</p>
                </div>

                {orders.length > 0 ? (
                  <div className="space-y-6">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="p-5 rounded-2xl border border-neutral-100 bg-neutral-50/40 shadow-sm space-y-4"
                      >
                        
                        {/* Status bar */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-neutral-100 gap-2">
                          <div className="space-y-0.5">
                            <p className="text-xs font-bold text-neutral-800">Order ID: <span className="text-[#D8A48F] uppercase font-mono">#{order.id}</span></p>
                            <p className="text-xxs text-neutral-400 font-light">Placed on: {order.date}</p>
                          </div>
                          <div className="flex items-center space-x-3">
                            <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">{order.paymentMethod}</span>
                            {getStatusBadge(order.status)}
                          </div>
                        </div>

                        {/* Items listed */}
                        <div className="space-y-3">
                          {order.items.map((it) => (
                            <div key={it.handbag.id} className="flex items-center justify-between text-xs text-neutral-700">
                              <div className="flex items-center space-x-3">
                                <div className="w-10 h-12 rounded overflow-hidden bg-neutral-100 border border-neutral-100 shrink-0">
                                  <img src={it.handbag.images[0]} alt={it.handbag.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                                </div>
                                <div>
                                  <p className="font-bold text-neutral-900">{it.handbag.name}</p>
                                  <p className="text-neutral-400 text-xxs font-light">Quantity: {it.quantity} × ₹{it.handbag.price}</p>
                                </div>
                              </div>
                              <span className="font-bold text-neutral-900">₹{(it.handbag.price * it.quantity).toLocaleString('en-IN')}</span>
                            </div>
                          ))}
                        </div>

                        {/* Totals */}
                        <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs font-bold">
                          <span className="text-neutral-400 uppercase tracking-wider">Total Amount Paid</span>
                          <span className="text-neutral-900 text-sm">₹{order.total.toLocaleString('en-IN')}</span>
                        </div>

                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 space-y-4 max-w-sm mx-auto">
                    <p className="text-xs sm:text-sm text-neutral-400 font-light">You haven't ordered any luxury handbags yet.</p>
                    <button
                      onClick={onNavigateToShop}
                      className="px-6 py-2.5 rounded-full bg-neutral-900 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-1.5 mx-auto"
                    >
                      <span>Explore Shop</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Tab: Wishlist */}
            {activeTab === 'wishlist' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif font-bold text-xl text-neutral-900">My Curated Wishlist</h3>
                  <p className="text-xs text-neutral-400 font-light mt-0.5">Handbags saved to acquire in future sessions.</p>
                </div>

                {wishlistedBags.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {wishlistedBags.map((bag) => (
                      <div
                        key={bag.id}
                        className="flex p-3 rounded-xl border border-neutral-100 bg-white shadow-sm gap-3 relative hover:shadow"
                      >
                        <div className="w-20 h-24 rounded bg-neutral-50 overflow-hidden shrink-0 border border-neutral-100">
                          <img src={bag.images[0]} alt={bag.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex flex-col justify-between flex-grow">
                          <div>
                            <span className="text-[9px] font-black text-neutral-400 uppercase tracking-widest">{bag.category}</span>
                            <h4 className="font-serif font-bold text-neutral-900 text-xs sm:text-sm line-clamp-1">{bag.name}</h4>
                            <p className="text-xs font-bold text-neutral-800 mt-1">₹{bag.price}</p>
                          </div>
                          
                          <div className="flex items-center gap-2 pt-2 border-t border-neutral-100/60 mt-2">
                            <button
                              onClick={() => handleMoveToCart(bag)}
                              className="w-1/2 py-1.5 rounded bg-gradient-to-r from-[#D8A48F] to-[#E5A995] text-white font-bold text-[10px] uppercase tracking-wider text-center"
                            >
                              Move To Cart
                            </button>
                            <button
                              onClick={() => onToggleWishlist(bag.id)}
                              className="w-1/2 py-1.5 rounded border border-neutral-200 text-neutral-500 font-bold text-[10px] uppercase tracking-wider text-center hover:bg-neutral-50"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 space-y-4 max-w-sm mx-auto">
                    <p className="text-xs sm:text-sm text-neutral-400 font-light">Your wishlist is empty. Browse the boutique to save handbags.</p>
                    <button
                      onClick={onNavigateToShop}
                      className="px-6 py-2.5 rounded-full bg-neutral-900 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-1.5 mx-auto"
                    >
                      <span>Explore Shop</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Tab: Saved Addresses */}
            {activeTab === 'addresses' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif font-bold text-xl text-neutral-900">Registered Shipping Addresses</h3>
                  <p className="text-xs text-neutral-400 font-light mt-0.5">Manage pincodes and shipping locations.</p>
                </div>

                <div className="p-5 rounded-2xl border border-[#D8A48F]/20 bg-[#FAF6F0]/20 shadow-sm space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-2 text-neutral-900">
                      <MapPin className="w-5 h-5 text-[#D8A48F]" />
                      <span className="font-bold text-sm">Default Delivery Address</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-[#D8A48F] text-white text-[9px] font-black uppercase tracking-wider">Primary</span>
                  </div>

                  <div className="text-xs text-neutral-600 space-y-1 font-light">
                    <p className="font-bold text-neutral-800">{customerDetails.fullName || 'Anjali Govindavajhula'}</p>
                    <p>{customerDetails.address || 'Colaba Causeway, Block C'}</p>
                    <p>{customerDetails.city || 'Mumbai'}, {customerDetails.state || 'Maharashtra'} - <strong className="font-bold text-neutral-800">{customerDetails.pincode || '400005'}</strong></p>
                    <p className="pt-2">Contact line: {customerDetails.phone || '+918919449475'}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Tab: My Reviews */}
            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif font-bold text-xl text-neutral-900">My Patron Testimonials</h3>
                  <p className="text-xs text-neutral-400 font-light mt-0.5">Review feedback you submitted for our handbags.</p>
                </div>

                <div className="p-5 bg-neutral-50 rounded-xl border border-neutral-100 text-center space-y-1">
                  <p className="text-sm font-semibold text-neutral-700">Verified Client Status</p>
                  <p className="text-xs text-neutral-400 font-light">You are an active verified reviewer. Your submitted review feedback automatically syncs to the product details page in real-time.</p>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
