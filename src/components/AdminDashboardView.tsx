import React, { useState } from 'react';
import {
  Layers,
  ShoppingBag,
  Users,
  CreditCard,
  TrendingUp,
  Settings,
  PlusCircle,
  Trash2,
  Edit3,
  CheckCircle,
  Eye,
  TrendingDown,
  X,
  Plus,
  BarChart3
} from 'lucide-react';
import { Handbag, Order, CustomerDetails, CallRequest } from '../types';

interface AdminDashboardViewProps {
  products: Handbag[];
  onAddProduct: (product: Handbag) => void;
  onUpdateProduct: (product: Handbag) => void;
  onDeleteProduct: (id: string) => void;
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
  onUpdateOrderPaymentStatus: (orderId: string, paymentStatus: Order['paymentStatus']) => void;
  callRequests: CallRequest[];
  onUpdateCallRequestStatus: (requestId: string, status: CallRequest['status']) => void;
  onNavigateToShop: () => void;
}

type AdminTab = 'dashboard' | 'products' | 'orders' | 'customers' | 'calls' | 'settings';

export default function AdminDashboardView({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  orders,
  onUpdateOrderStatus,
  onUpdateOrderPaymentStatus,
  callRequests,
  onUpdateCallRequestStatus,
  onNavigateToShop
}: AdminDashboardViewProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');

  // Add/Edit product form modal states
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Handbag | null>(null);

  // Form Fields
  const [formName, setFormName] = useState('');
  const [formPrice, setFormPrice] = useState(2500);
  const [formOriginalPrice, setFormOriginalPrice] = useState(3000);
  const [formCategory, setFormCategory] = useState('Office Bags');
  const [formStock, setFormStock] = useState(10);
  const [formImgUrl, setFormImgUrl] = useState('');
  const [formFeatures, setFormFeatures] = useState('');
  const [formDescription, setFormDescription] = useState('');

  // Calculations
  const totalSalesVal = orders.reduce((acc, o) => acc + o.total, 0);
  const totalOrdersCount = orders.length;
  const totalProductsCount = products.length;
  const totalCustomersCount = new Set(orders.map((o) => o.customerDetails.email)).size || 1;

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setFormName('');
    setFormPrice(2499);
    setFormOriginalPrice(2999);
    setFormCategory('Office Bags');
    setFormStock(12);
    setFormImgUrl('https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=800');
    setFormFeatures('Premium material, Lightweight, Adjustable strap');
    setFormDescription('An exquisite leather piece meticulously designed for high fashion styling.');
    setShowProductModal(true);
  };

  const handleOpenEditModal = (prod: Handbag) => {
    setEditingProduct(prod);
    setFormName(prod.name);
    setFormPrice(prod.price);
    setFormOriginalPrice(prod.originalPrice);
    setFormCategory(prod.category);
    setFormStock(prod.stock);
    setFormImgUrl(prod.images[0]);
    setFormFeatures(prod.features.join(', '));
    setFormDescription(prod.description);
    setShowProductModal(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();

    const discountPct = Math.round(((formOriginalPrice - formPrice) / formOriginalPrice) * 100);

    const productPayload: Handbag = {
      id: editingProduct ? editingProduct.id : `luxe-${Date.now()}`,
      name: formName,
      price: Number(formPrice),
      originalPrice: Number(formOriginalPrice),
      discount: discountPct > 0 ? discountPct : 0,
      rating: editingProduct ? editingProduct.rating : 4.8,
      reviewsCount: editingProduct ? editingProduct.reviewsCount : 1,
      category: formCategory,
      stock: Number(formStock),
      images: [formImgUrl, ...((editingProduct && editingProduct.images.slice(1)) || [
        'https://images.unsplash.com/photo-1598532187856-3c0f14a8bd0b?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1566150905458-1bf1fc15aeb9?auto=format&fit=crop&q=80&w=800'
      ])],
      features: formFeatures.split(',').map((f) => f.trim()).filter((f) => f.length > 0),
      description: formDescription
    };

    if (editingProduct) {
      onUpdateProduct(productPayload);
    } else {
      onAddProduct(productPayload);
    }
    setShowProductModal(false);
  };

  return (
    <div className="bg-[#FAF6F0]/40 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header banner */}
        <div className="bg-[#111111] p-6 rounded-2xl text-white shadow-xl flex items-center justify-between flex-wrap gap-4">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#E5A995]">Luxe Atelier Backstage</span>
            <h2 className="text-2xl font-serif font-bold text-[#FAF6F0]">Administration Controller</h2>
          </div>
          <button
            onClick={onNavigateToShop}
            className="px-5 py-2.5 rounded-full bg-neutral-800 text-xs font-bold uppercase tracking-wider hover:bg-neutral-700 transition-colors"
          >
            Go To Live Store
          </button>
        </div>

        {/* Outer Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Admin Sidebar Navigation */}
          <div className="lg:col-span-3 bg-white p-4 rounded-2xl border border-neutral-100 shadow-md space-y-1">
            <p className="text-xxs font-black text-neutral-400 uppercase tracking-widest px-3 pb-2 border-b border-neutral-100 mb-2">
              Backoffice Controls
            </p>
            {[
              { id: 'dashboard', label: 'Admin Home', icon: BarChart3 },
              { id: 'products', label: 'Products Master', icon: ShoppingBag, badge: products.length },
              { id: 'orders', label: 'Orders Master', icon: Layers, badge: orders.length },
              { id: 'calls', label: 'Call Back Requests', icon: TrendingUp, badge: callRequests.filter(r => r.status === 'Pending').length },
              { id: 'customers', label: 'Customers Log', icon: Users },
              { id: 'settings', label: 'Store Configs', icon: Settings }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as AdminTab)}
                  className={`flex items-center justify-between w-full px-3 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                    isActive
                      ? 'bg-neutral-900 text-[#FAF6F0] shadow-md'
                      : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </div>
                  {tab.badge !== undefined && tab.badge > 0 && (
                    <span className={`px-2 py-0.5 rounded-full text-xxs ${isActive ? 'bg-[#D8A48F] text-white' : 'bg-neutral-100 text-neutral-500'}`}>
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Core Panel Content */}
          <div className="lg:col-span-9 bg-white rounded-2xl border border-neutral-100 shadow-md p-6 sm:p-8 min-h-[500px]">
            
            {/* View: Dashboard Overview */}
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                
                {/* Stats cards container */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  
                  <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-100 space-y-1">
                    <p className="text-xxs font-black text-neutral-400 uppercase tracking-widest">Total Sales</p>
                    <p className="text-xl font-bold text-neutral-900">₹{totalSalesVal.toLocaleString('en-IN')}</p>
                    <span className="text-[10px] text-emerald-600 font-bold">▲ +14% This Week</span>
                  </div>

                  <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-100 space-y-1">
                    <p className="text-xxs font-black text-neutral-400 uppercase tracking-widest">Total Orders</p>
                    <p className="text-xl font-bold text-neutral-900">{totalOrdersCount}</p>
                    <span className="text-[10px] text-emerald-600 font-bold">▲ Live Updates</span>
                  </div>

                  <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-100 space-y-1">
                    <p className="text-xxs font-black text-neutral-400 uppercase tracking-widest">Total Patrons</p>
                    <p className="text-xl font-bold text-neutral-900">{totalCustomersCount}</p>
                    <span className="text-[10px] text-emerald-600 font-bold">▲ 100% Retained</span>
                  </div>

                  <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-100 space-y-1">
                    <p className="text-xxs font-black text-neutral-400 uppercase tracking-widest">Total Styles</p>
                    <p className="text-xl font-bold text-neutral-900">{totalProductsCount}</p>
                    <span className="text-[10px] text-neutral-400 font-light">Available Active Catalog</span>
                  </div>

                </div>

                {/* Sales graph & category layout */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
                  
                  {/* Sales Graph Chart (Md: 8 columns) */}
                  <div className="md:col-span-8 border border-neutral-100 p-4 rounded-xl space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-serif font-bold text-sm text-neutral-900 uppercase tracking-wider">Weekly Revenue Analytics</h4>
                      <span className="text-xxs text-neutral-400 uppercase">Values in INR</span>
                    </div>

                    {/* SVG Sales Graph */}
                    <div className="relative h-48 bg-neutral-50 rounded border border-neutral-100 p-2 flex items-end">
                      <svg className="absolute inset-0 w-full h-full p-4" viewBox="0 0 400 150" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#D8A48F" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#E5A995" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                        {/* Grid lines */}
                        <line x1="0" y1="30" x2="400" y2="30" stroke="#f0f0f0" strokeWidth="1" />
                        <line x1="0" y1="75" x2="400" y2="75" stroke="#f0f0f0" strokeWidth="1" />
                        <line x1="0" y1="120" x2="400" y2="120" stroke="#f0f0f0" strokeWidth="1" />
                        
                        {/* Area Fill */}
                        <path
                          d="M 10 140 L 60 110 L 120 125 L 180 80 L 240 95 L 300 45 L 380 30 L 380 145 Z"
                          fill="url(#chartGradient)"
                        />
                        {/* Stroke Line */}
                        <path
                          d="M 10 140 L 60 110 L 120 125 L 180 80 L 240 95 L 300 45 L 380 30"
                          fill="none"
                          stroke="#D8A48F"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                        />
                        {/* Dots */}
                        <circle cx="10" cy="140" r="4" fill="#111111" />
                        <circle cx="60" cy="110" r="4" fill="#D8A48F" />
                        <circle cx="120" cy="125" r="4" fill="#D8A48F" />
                        <circle cx="180" cy="80" r="4" fill="#D8A48F" />
                        <circle cx="240" cy="95" r="4" fill="#D8A48F" />
                        <circle cx="300" cy="45" r="4" fill="#D8A48F" />
                        <circle cx="380" cy="30" r="4" fill="#111111" />
                      </svg>
                      
                      {/* Horizontal labels */}
                      <div className="w-full flex justify-between px-2 text-[8px] text-neutral-400 font-mono pt-1 z-10">
                        <span>Mon</span>
                        <span>Tue</span>
                        <span>Wed</span>
                        <span>Thu</span>
                        <span>Fri</span>
                        <span>Sat</span>
                        <span>Sun</span>
                      </div>
                    </div>
                  </div>

                  {/* Category Breakdown (Md: 4 columns) */}
                  <div className="md:col-span-4 border border-neutral-100 p-4 rounded-xl space-y-4">
                    <h4 className="font-serif font-bold text-sm text-neutral-900 uppercase tracking-wider">Style Popularity</h4>
                    <div className="space-y-3">
                      {[
                        { name: 'Office Bags', share: 45, color: 'bg-[#D8A48F]' },
                        { name: 'Party Bags', share: 25, color: 'bg-[#FAF6F0] border border-[#D8A48F]' },
                        { name: 'Tote Bags', share: 15, color: 'bg-neutral-800' },
                        { name: 'Sling Bags', share: 15, color: 'bg-neutral-400' }
                      ].map((item, index) => (
                        <div key={index} className="space-y-1">
                          <div className="flex justify-between text-xs text-neutral-600">
                            <span>{item.name}</span>
                            <span className="font-bold">{item.share}%</span>
                          </div>
                          <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
                            <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.share}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Recent Transactions List */}
                <div className="border border-neutral-100 rounded-xl p-4 space-y-4">
                  <h4 className="font-serif font-bold text-sm text-neutral-900 uppercase tracking-wider">Recent Orders Log</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left text-neutral-600">
                      <thead>
                        <tr className="border-b border-neutral-100 text-neutral-400">
                          <th className="py-2">Order ID</th>
                          <th className="py-2">Customer</th>
                          <th className="py-2">Date</th>
                          <th className="py-2">Total Amount</th>
                          <th className="py-2">Shipping</th>
                          <th className="py-2">Payment</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-50 font-light">
                        {orders.slice(0, 5).map((ord) => (
                          <tr key={ord.id} className="hover:bg-neutral-50/50">
                            <td className="py-2.5 font-bold text-neutral-900 font-mono">#{ord.id}</td>
                            <td className="py-2.5">{ord.customerDetails.fullName}</td>
                            <td className="py-2.5">{ord.date}</td>
                            <td className="py-2.5 font-bold text-neutral-900">₹{ord.total}</td>
                            <td className="py-2.5">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                                ord.status === 'Delivered' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                              }`}>{ord.status}</span>
                            </td>
                            <td className="py-2.5">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                                ord.paymentStatus === 'Paid' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                              }`}>{ord.paymentStatus}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}

            {/* View: Products Master list with Add/Edit/Delete */}
            {activeTab === 'products' && (
              <div className="space-y-6">
                
                <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                  <div>
                    <h3 className="font-serif font-bold text-xl text-neutral-900">Handbags Master Catalog</h3>
                    <p className="text-xs text-neutral-400 font-light mt-0.5">Manage products, pricing, discounts, and inventory stocks.</p>
                  </div>
                  <button
                    onClick={handleOpenAddModal}
                    className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#D8A48F] to-[#E5A995] text-white text-xs font-bold uppercase tracking-wider shadow flex items-center space-x-1.5"
                  >
                    <PlusCircle className="w-4.5 h-4.5" />
                    <span>Add New Handbag</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {products.map((p) => (
                    <div
                      key={p.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-neutral-100 bg-neutral-50/30 rounded-xl gap-4 hover:shadow-sm"
                    >
                      {/* Left side: Photo & details */}
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-14 rounded bg-neutral-100 border overflow-hidden shrink-0">
                          <img src={p.images[0]} alt={p.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-[#D8A48F] uppercase tracking-widest">{p.category}</p>
                          <h4 className="font-serif font-bold text-neutral-900 text-sm line-clamp-1">{p.name}</h4>
                          <p className="text-xs text-neutral-500 font-light">Price: <strong className="font-bold text-neutral-800">₹{p.price}</strong> | Discount: {p.discount}% | Stock: <strong className={p.stock <= 4 ? 'text-rose-600 font-bold' : 'text-emerald-600 font-bold'}>{p.stock} left</strong></p>
                        </div>
                      </div>

                      {/* Right side Actions */}
                      <div className="flex items-center gap-2 border-t sm:border-t-0 pt-3 sm:pt-0 border-neutral-100">
                        <button
                          onClick={() => handleOpenEditModal(p)}
                          className="px-3 py-1.5 rounded border border-neutral-200 text-neutral-600 hover:border-neutral-900 hover:text-neutral-900 text-xs font-semibold flex items-center space-x-1"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Are you sure you want to delete ${p.name}?`)) {
                              onDeleteProduct(p.id);
                            }
                          }}
                          className="p-2 rounded border border-rose-100 text-rose-500 hover:bg-rose-50 transition-colors"
                          title="Delete handbag"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* View: Orders Master with delivery & payment status adjustments */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif font-bold text-xl text-neutral-900">Orders Master Control</h3>
                  <p className="text-xs text-[#D8A48F] font-semibold mt-0.5">Authorize shipping details and mark packages dispatched.</p>
                </div>

                <div className="space-y-6">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="p-5 rounded-2xl border border-neutral-100 bg-neutral-50/20 shadow-sm space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-neutral-100 gap-2">
                        <div>
                          <p className="text-xs font-bold text-neutral-900">Order ID: <span className="font-mono uppercase text-[#D8A48F]">#{order.id}</span></p>
                          <p className="text-[10px] text-neutral-400 font-light">Placed: {order.date} | Customer: {order.customerDetails.fullName}</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                          
                          {/* Shipping Status Dropdown */}
                          <div className="flex items-center space-x-1">
                            <span className="text-[10px] text-neutral-400 uppercase font-bold">Delivery:</span>
                            <select
                              value={order.status}
                              onChange={(e) => onUpdateOrderStatus(order.id, e.target.value as Order['status'])}
                              className="text-xs font-bold bg-white border border-neutral-200 rounded px-2 py-1 focus:outline-none"
                            >
                              <option value="Processing">Processing</option>
                              <option value="Shipped">Shipped</option>
                              <option value="Delivered">Delivered</option>
                            </select>
                          </div>

                          {/* Payment status dropdown */}
                          <div className="flex items-center space-x-1">
                            <span className="text-[10px] text-neutral-400 uppercase font-bold">Payment:</span>
                            <select
                              value={order.paymentStatus}
                              onChange={(e) => onUpdateOrderPaymentStatus(order.id, e.target.value as Order['paymentStatus'])}
                              className="text-xs font-bold bg-white border border-neutral-200 rounded px-2 py-1 focus:outline-none"
                            >
                              <option value="Pending">Pending</option>
                              <option value="Paid">Paid</option>
                            </select>
                          </div>

                        </div>
                      </div>

                      {/* Details of items ordered */}
                      <div className="space-y-2 text-xs">
                        <p className="font-bold text-neutral-800">Items Ordered:</p>
                        {order.items.map((it) => (
                          <div key={it.handbag.id} className="flex justify-between text-neutral-600">
                            <span>{it.handbag.name} (Qty: {it.quantity})</span>
                            <span className="font-bold">₹{it.handbag.price * it.quantity}</span>
                          </div>
                        ))}
                      </div>

                      {/* Delivery address logs */}
                      <div className="bg-neutral-50 p-3 rounded-lg border border-neutral-100 text-[11px] text-neutral-500 space-y-1">
                        <p className="font-bold text-neutral-700">Delivery Address Details:</p>
                        <p>{order.customerDetails.address}, {order.customerDetails.city}, {order.customerDetails.state} - {order.customerDetails.pincode}</p>
                        <p>Contact No: {order.customerDetails.phone} | {order.customerDetails.email}</p>
                      </div>

                      {/* Total value */}
                      <div className="flex items-center justify-between text-xs font-bold pt-2 border-t border-neutral-100">
                        <span className="text-neutral-400">GRAND TOTAL</span>
                        <span className="text-neutral-950 text-sm">₹{order.total.toLocaleString('en-IN')}</span>
                      </div>

                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* View: Call Back requests list */}
            {activeTab === 'calls' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif font-bold text-xl text-neutral-900">📞 Call Back Form Entries</h3>
                  <p className="text-xs text-neutral-400 font-light mt-0.5">Inquiries logged via the highlighted "Call Now" button.</p>
                </div>

                {callRequests.length > 0 ? (
                  <div className="space-y-4">
                    {callRequests.map((req) => (
                      <div
                        key={req.id}
                        className="p-4 rounded-xl border border-neutral-100 bg-neutral-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <p className="font-bold text-neutral-900 text-sm">{req.fullName}</p>
                            <span className="text-xxs text-neutral-400 font-mono">[{req.date}]</span>
                          </div>
                          <p className="text-xs text-neutral-600">Phone: <strong>{req.phone}</strong> | Email: <strong>{req.email}</strong></p>
                          <p className="text-xs text-neutral-500 italic bg-white p-2 rounded border border-neutral-100 font-light">"{req.message}"</p>
                        </div>

                        <div className="shrink-0">
                          {req.status === 'Pending' ? (
                            <button
                              onClick={() => onUpdateCallRequestStatus(req.id, 'Contacted')}
                              className="px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-700 text-xs font-bold transition-all"
                            >
                              Mark as Contacted
                            </button>
                          ) : (
                            <span className="inline-flex items-center space-x-1.5 text-xs text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100 font-semibold">
                              <CheckCircle className="w-4 h-4" />
                              <span>Contacted</span>
                            </span>
                          )}
                        </div>

                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-neutral-400 font-light text-sm">
                    No callback form requests logged yet.
                  </div>
                )}

              </div>
            )}

            {/* View: Customers Log list */}
            {activeTab === 'customers' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif font-bold text-xl text-neutral-900">Registered Customers Log</h3>
                  <p className="text-xs text-neutral-400 font-light mt-0.5">Authenticated customer emails and profiles logged in this boutique.</p>
                </div>

                <div className="space-y-3">
                  {[
                    { name: 'Anjali Govindavajhula', email: 'anjali@example.com', phone: '+918919449475', location: 'Mumbai, Maharashtra' },
                    { name: 'Aishwarya Sen', email: 'aishwarya@example.com', phone: '+919876543210', location: 'Kolkata, West Bengal' },
                    { name: 'Priya Sharma', email: 'priya@example.com', phone: '+919999888877', location: 'Delhi, NCR' }
                  ].map((cust, idx) => (
                    <div key={idx} className="p-4 rounded-xl border border-neutral-100 bg-neutral-50/40 flex items-center justify-between text-xs">
                      <div>
                        <p className="font-bold text-neutral-900 text-sm">{cust.name}</p>
                        <p className="text-neutral-500">Email: {cust.email} | Phone: {cust.phone}</p>
                        <p className="text-neutral-400 text-xxs mt-0.5 font-light">Location: {cust.location}</p>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded uppercase">Active Client</span>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* View: Store Configurations */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif font-bold text-xl text-neutral-900">Store Global Configurations</h3>
                  <p className="text-xs text-neutral-400 font-light mt-0.5">Adjust VAT thresholds, helpline numbers, and gateway setups.</p>
                </div>

                <div className="space-y-4 text-xs font-light text-neutral-600">
                  <div className="p-4 bg-neutral-50 border border-neutral-100 rounded-xl space-y-2">
                    <p className="font-bold text-neutral-800 text-sm">Premium Brand Support Details</p>
                    <p>Support line: <strong>+918919449475</strong> (Linked directly to WhatsApp triggers and Call requests)</p>
                    <p>Offices: Colaba Causeway, Mumbai, India</p>
                  </div>
                  <div className="p-4 bg-neutral-50 border border-neutral-100 rounded-xl space-y-1">
                    <p className="font-bold text-neutral-800 text-sm">Security Policy</p>
                    <p>All database instances use secured local storage persistence proxies.</p>
                  </div>
                </div>

              </div>
            )}

          </div>

        </div>

      </div>

      {/* Add / Edit Handbag Product Modal */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl p-6 md:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setShowProductModal(false)}
              className="absolute top-4 right-4 p-1 rounded-full bg-neutral-100 text-neutral-400 hover:text-neutral-700"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif font-bold text-xl text-neutral-900 border-b pb-3">
              {editingProduct ? 'Edit Handbag Details' : 'Add Handbag to Catalog'}
            </h3>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                
                {/* Name */}
                <div className="space-y-1 sm:col-span-2">
                  <label className="font-bold text-neutral-700 uppercase tracking-wider">Product Name *</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full p-2.5 rounded border border-neutral-200"
                    placeholder="e.g. Classic Suede Crossbody"
                  />
                </div>

                {/* Price */}
                <div className="space-y-1">
                  <label className="font-bold text-neutral-700 uppercase tracking-wider">Special Price (INR) *</label>
                  <input
                    type="number"
                    required
                    value={formPrice}
                    onChange={(e) => setFormPrice(Number(e.target.value))}
                    className="w-full p-2.5 rounded border border-neutral-200"
                  />
                </div>

                {/* Original price */}
                <div className="space-y-1">
                  <label className="font-bold text-neutral-700 uppercase tracking-wider">Original Price (INR) *</label>
                  <input
                    type="number"
                    required
                    value={formOriginalPrice}
                    onChange={(e) => setFormOriginalPrice(Number(e.target.value))}
                    className="w-full p-2.5 rounded border border-neutral-200"
                  />
                </div>

                {/* Category Selection */}
                <div className="space-y-1">
                  <label className="font-bold text-neutral-700 uppercase tracking-wider">Category Style *</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full p-2.5 rounded border border-neutral-200"
                  >
                    <option value="Office Bags">Office Bags</option>
                    <option value="Party Bags">Party Bags</option>
                    <option value="Sling Bags">Sling Bags</option>
                    <option value="Tote Bags">Tote Bags</option>
                    <option value="Designer Bags">Designer Bags</option>
                  </select>
                </div>

                {/* Stock selection */}
                <div className="space-y-1">
                  <label className="font-bold text-neutral-700 uppercase tracking-wider">Stock Quantity *</label>
                  <input
                    type="number"
                    required
                    value={formStock}
                    onChange={(e) => setFormStock(Number(e.target.value))}
                    className="w-full p-2.5 rounded border border-neutral-200"
                  />
                </div>

                {/* Image URL */}
                <div className="space-y-1 sm:col-span-2">
                  <label className="font-bold text-neutral-700 uppercase tracking-wider">Main Handbag Image URL *</label>
                  <input
                    type="text"
                    required
                    value={formImgUrl}
                    onChange={(e) => setFormImgUrl(e.target.value)}
                    className="w-full p-2.5 rounded border border-neutral-200"
                    placeholder="https://images.unsplash.com/photo-..."
                  />
                </div>

                {/* Features list */}
                <div className="space-y-1 sm:col-span-2">
                  <label className="font-bold text-neutral-700 uppercase tracking-wider">Key Features (comma separated) *</label>
                  <input
                    type="text"
                    required
                    value={formFeatures}
                    onChange={(e) => setFormFeatures(e.target.value)}
                    className="w-full p-2.5 rounded border border-neutral-200"
                    placeholder="Premium leather, gold zippers, internal pockets"
                  />
                </div>

                {/* Description */}
                <div className="space-y-1 sm:col-span-2">
                  <label className="font-bold text-neutral-700 uppercase tracking-wider">Artisan's Narrative Description *</label>
                  <textarea
                    required
                    rows={4}
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    className="w-full p-2.5 rounded border border-neutral-200 resize-none"
                    placeholder="Tell patrons about the heritage, leather sourcing, compartments, and design..."
                  />
                </div>

              </div>

              {/* Action buttons */}
              <div className="pt-4 border-t border-neutral-100 flex justify-end space-x-3 text-xs">
                <button
                  type="button"
                  onClick={() => setShowProductModal(false)}
                  className="px-5 py-2.5 rounded-lg border border-neutral-200 text-neutral-600 hover:bg-neutral-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#D8A48F] to-[#E5A995] text-white font-bold uppercase tracking-wider shadow"
                >
                  {editingProduct ? 'Save Changes' : 'Authorize & Add Handbag'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
