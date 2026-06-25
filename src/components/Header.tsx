import React, { useState } from 'react';
import { ShoppingCart, Heart, Phone, User, LogOut, Menu, X, ShieldAlert } from 'lucide-react';
import { CartItem } from '../types';

interface HeaderProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  cart: CartItem[];
  wishlist: string[];
  onOpenCallNow: () => void;
  isAuthenticated: boolean;
  onOpenLogin: () => void;
  userRole: 'customer' | 'admin';
  onLogout: () => void;
}

export default function Header({
  currentView,
  setCurrentView,
  cart,
  wishlist,
  onOpenCallNow,
  isAuthenticated,
  onOpenLogin,
  userRole,
  onLogout
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const menuItems = [
    { label: 'Home', view: 'home' },
    { label: 'Shop', view: 'shop' },
    { label: 'Collections', view: 'shop' }, // Collections opens shop
    { label: 'About Us', view: 'about' },
    { label: 'Contact Us', view: 'contact' }
  ];

  const handleNavClick = (view: string) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
  };

  return (
    <header id="app-header" className="sticky top-0 z-50 w-full bg-[#111111]/95 text-white backdrop-blur-md shadow-md border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div 
            id="logo-container" 
            className="flex items-center cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <span className="text-2xl sm:text-3xl font-serif tracking-widest bg-gradient-to-r from-[#D8A48F] via-[#FAF6F0] to-[#E5A995] bg-clip-text text-transparent font-bold">
              LUXE
            </span>
            <span className="ml-2 text-xs font-sans tracking-widest text-[#FAF6F0] border-l border-neutral-700 pl-2 uppercase font-light hidden sm:inline">
              Handbags
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex items-center space-x-8">
            {menuItems.map((item, idx) => {
              const isActive = currentView === item.view || (item.label === 'Collections' && currentView === 'shop');
              return (
                <button
                  key={idx}
                  onClick={() => handleNavClick(item.view)}
                  className={`relative py-2 text-sm tracking-wider uppercase font-medium transition-colors hover:text-[#E5A995] ${
                    isActive ? 'text-[#E5A995]' : 'text-neutral-300'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#D8A48F] to-[#E5A995]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center space-x-6">
            {/* Call Now highlighted action */}
            <button
              id="header-call-btn"
              onClick={onOpenCallNow}
              className="flex items-center space-x-2 px-4 py-2 rounded-full border border-[#D8A48F]/40 text-[#E5A995] hover:bg-[#D8A48F]/10 transition-all text-xs sm:text-sm font-semibold tracking-wider uppercase bg-[#111111]"
            >
              <Phone className="w-4 h-4 animate-pulse text-[#D8A48F]" />
              <span>📞 Call Now</span>
            </button>

            {/* Wishlist */}
            <button
              onClick={() => handleNavClick('customer')}
              className="relative p-2 text-neutral-300 hover:text-[#E5A995] transition-colors"
              title="Wishlist / Customer Dashboard"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xxs font-bold leading-none text-white bg-[#E5A995] rounded-full transform translate-x-1/2 -translate-y-1/2">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Cart */}
            <button
              onClick={() => handleNavClick('cart')}
              className="relative p-2 text-neutral-300 hover:text-[#E5A995] transition-colors"
              title="Shopping Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemsCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xxs font-bold leading-none text-neutral-900 bg-[#FAF6F0] rounded-full transform translate-x-1/2 -translate-y-1/2">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* User Account Button */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-3 bg-neutral-900/60 pl-3 pr-2 py-1 rounded-full border border-neutral-800">
                <button
                  onClick={() => handleNavClick(userRole === 'admin' ? 'admin' : 'customer')}
                  className="flex items-center space-x-1.5 text-xs font-semibold tracking-wide uppercase text-[#FAF6F0] hover:text-[#E5A995] transition-colors"
                >
                  {userRole === 'admin' ? (
                    <span className="flex items-center text-rose-400">
                      <ShieldAlert className="w-3.5 h-3.5 mr-1 text-rose-400" />
                      Admin
                    </span>
                  ) : (
                    <span>Account</span>
                  )}
                </button>
                <button
                  onClick={onLogout}
                  className="p-1.5 text-neutral-400 hover:text-red-400 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenLogin}
                className="flex items-center space-x-1 px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase text-neutral-950 bg-[#FAF6F0] hover:bg-neutral-200 transition-colors"
              >
                <User className="w-4 h-4 text-neutral-950" />
                <span>Login</span>
              </button>
            )}
          </div>

          {/* Tablet/Mobile icons + hamburger */}
          <div className="flex items-center lg:hidden space-x-4">
            {/* Wishlist Mobile */}
            <button
              onClick={() => handleNavClick('customer')}
              className="relative p-2 text-neutral-300 hover:text-[#E5A995]"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xxs font-bold text-white bg-[#E5A995] rounded-full transform translate-x-1/2 -translate-y-1/2">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Cart Mobile */}
            <button
              onClick={() => handleNavClick('cart')}
              className="relative p-2 text-neutral-300 hover:text-[#E5A995]"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemsCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xxs font-bold text-neutral-950 bg-white rounded-full transform translate-x-1/2 -translate-y-1/2">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-neutral-300 hover:text-[#E5A995]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div id="mobile-menu" className="lg:hidden border-t border-neutral-800 bg-[#111111] px-4 py-4 space-y-3 shadow-inner">
          <nav className="flex flex-col space-y-2">
            {menuItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleNavClick(item.view)}
                className={`py-2 text-left text-sm tracking-wider uppercase font-medium border-b border-neutral-900 ${
                  currentView === item.view ? 'text-[#E5A995]' : 'text-neutral-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="pt-4 flex flex-col space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCallNow();
              }}
              className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-md border border-[#D8A48F]/40 text-[#E5A995] font-semibold bg-[#1a1a1a]"
            >
              <Phone className="w-4 h-4 text-[#D8A48F]" />
              <span>📞 Call Now</span>
            </button>

            {isAuthenticated ? (
              <div className="flex items-center justify-between p-2 bg-neutral-900 rounded-md">
                <button
                  onClick={() => handleNavClick(userRole === 'admin' ? 'admin' : 'customer')}
                  className="flex items-center space-x-2 text-sm text-[#FAF6F0] font-semibold uppercase"
                >
                  <User className="w-4 h-4 text-[#D8A48F]" />
                  <span>{userRole === 'admin' ? 'Admin Dashboard' : 'My Dashboard'}</span>
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout();
                  }}
                  className="flex items-center space-x-1.5 text-xs text-red-400 font-semibold"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLogin();
                }}
                className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-md font-semibold text-neutral-950 bg-[#FAF6F0] hover:bg-neutral-200 transition-colors"
              >
                <User className="w-4 h-4 text-neutral-950" />
                <span>Login / Register</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
