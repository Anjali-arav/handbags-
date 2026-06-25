import React from 'react';
import { Trash2, Plus, Minus, ArrowLeft, ArrowRight, ShoppingCart, Percent } from 'lucide-react';
import { CartItem } from '../types';

interface CartViewProps {
  cart: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
  onContinueShopping: () => void;
}

export default function CartView({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  onContinueShopping
}: CartViewProps) {
  
  const subtotal = cart.reduce((acc, item) => acc + (item.handbag.price * item.quantity), 0);
  const totalOriginal = cart.reduce((acc, item) => acc + (item.handbag.originalPrice * item.quantity), 0);
  const totalDiscount = totalOriginal - subtotal;
  const shippingFee = subtotal > 5000 || subtotal === 0 ? 0 : 499;
  const totalAmount = subtotal + shippingFee;

  return (
    <div className="bg-[#FAF6F0]/40 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Title */}
        <div className="border-b border-neutral-200 pb-4">
          <h2 className="text-3xl font-serif font-extrabold tracking-tight text-neutral-900 flex items-center space-x-3">
            <ShoppingCart className="w-8 h-8 text-[#D8A48F]" />
            <span>Shopping Salon Cart</span>
          </h2>
          <p className="text-xs text-neutral-400 font-light mt-1">Review the luxury handbags chosen for your collection.</p>
        </div>

        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Cart Items List (Lg: 8 columns) */}
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item) => {
                const bag = item.handbag;
                return (
                  <div
                    key={bag.id}
                    className="flex flex-col sm:flex-row items-center justify-between p-4 bg-white rounded-xl border border-neutral-100 shadow-sm gap-4 transition-all hover:shadow"
                  >
                    
                    {/* Left: Image & Title Info */}
                    <div className="flex items-center space-x-4 w-full sm:w-auto">
                      <div className="w-20 h-24 rounded-lg bg-neutral-50 overflow-hidden shrink-0 border border-neutral-100">
                        <img src={bag.images[0]} alt={bag.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#D8A48F]">
                          {bag.category}
                        </span>
                        <h3 className="font-serif font-bold text-neutral-900 text-sm sm:text-base line-clamp-1">
                          {bag.name}
                        </h3>
                        <p className="text-xs text-neutral-400 font-light">Stock Status: In Stock</p>
                        <div className="flex items-baseline space-x-2 sm:hidden pt-1">
                          <span className="text-sm font-bold text-neutral-900">₹{bag.price.toLocaleString('en-IN')}</span>
                          {bag.originalPrice > bag.price && (
                            <span className="text-xxs text-neutral-400 line-through">₹{bag.originalPrice.toLocaleString('en-IN')}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Middle: Quantity adjust & Price details */}
                    <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-8 border-t sm:border-t-0 pt-3 sm:pt-0 border-neutral-100">
                      
                      {/* Price (Desktop only) */}
                      <div className="hidden sm:block text-right">
                        <p className="text-sm font-bold text-neutral-900">₹{bag.price.toLocaleString('en-IN')}</p>
                        {bag.originalPrice > bag.price && (
                          <p className="text-xxs text-neutral-400 line-through">₹{bag.originalPrice.toLocaleString('en-IN')}</p>
                        )}
                      </div>

                      {/* Quantity Controller */}
                      <div className="flex items-center border border-neutral-200 rounded-md bg-neutral-50 p-1">
                        <button
                          onClick={() => onUpdateQuantity(bag.id, -1)}
                          className="p-1 text-neutral-500 hover:text-neutral-900 transition-colors disabled:opacity-40"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold text-neutral-900">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(bag.id, 1)}
                          className="p-1 text-neutral-500 hover:text-neutral-900 transition-colors disabled:opacity-40"
                          disabled={item.quantity >= bag.stock}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Total for this line */}
                      <div className="text-right">
                        <p className="text-sm font-bold text-neutral-900">
                          ₹{(bag.price * item.quantity).toLocaleString('en-IN')}
                        </p>
                      </div>

                      {/* Remove item */}
                      <button
                        onClick={() => onRemoveItem(bag.id)}
                        className="p-2 rounded-full text-neutral-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                        title="Delete item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                    </div>

                  </div>
                );
              })}

              {/* Continue Shopping back trigger */}
              <button
                onClick={onContinueShopping}
                className="inline-flex items-center space-x-2 text-xs font-extrabold uppercase tracking-widest text-[#D8A48F] hover:text-[#E5A995] pt-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Continue Shopping Luxury Collection</span>
              </button>

            </div>

            {/* Cart Summary Panel (Lg: 4 columns) */}
            <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-neutral-100 shadow-md h-fit space-y-6">
              
              <h3 className="font-serif font-bold text-lg text-neutral-900 pb-3 border-b border-neutral-100">
                Salon Checkout Details
              </h3>

              <div className="space-y-3 text-xs">
                
                <div className="flex justify-between text-neutral-500">
                  <span>Bag Items Value ({cart.reduce((a, b) => a + b.quantity, 0)})</span>
                  <span className="font-medium text-neutral-900">₹{totalOriginal.toLocaleString('en-IN')}</span>
                </div>

                {totalDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span className="flex items-center">
                      <Percent className="w-3 h-3 mr-1" />
                      <span>Loyalty discount applied</span>
                    </span>
                    <span className="font-bold">-₹{totalDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="flex justify-between text-neutral-500">
                  <span>Shipping & Secure Insurance</span>
                  {shippingFee === 0 ? (
                    <span className="text-emerald-600 font-bold">FREE DELIVERY</span>
                  ) : (
                    <span className="font-medium text-neutral-900">₹{shippingFee.toLocaleString('en-IN')}</span>
                  )}
                </div>

                {shippingFee > 0 && (
                  <p className="text-xxs text-neutral-400 font-light bg-[#FAF6F0] p-2 rounded text-center border border-neutral-100">
                    Shop for <strong>₹{(5000 - subtotal).toLocaleString('en-IN')}</strong> more to claim <strong>FREE SHIPPING!</strong>
                  </p>
                )}

                <div className="border-t border-neutral-100 pt-3 flex justify-between text-base font-bold text-neutral-900">
                  <span>Grand Total Amount</span>
                  <span className="text-lg text-neutral-950">₹{totalAmount.toLocaleString('en-IN')}</span>
                </div>

              </div>

              {/* Action Buttons */}
              <button
                onClick={onCheckout}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D8A48F] to-[#E5A995] text-white hover:opacity-90 font-bold uppercase tracking-widest text-xs sm:text-sm shadow-md transition-all flex items-center justify-center space-x-2"
              >
                <span>Proceed To Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center text-[10px] text-neutral-400 font-light flex items-center justify-center space-x-1 pt-1">
                <span>🛡️</span>
                <span>256-Bit Encrypted Secure Gateway Connection</span>
              </div>

            </div>

          </div>
        ) : (
          /* Empty state */
          <div className="text-center py-20 bg-white rounded-2xl border border-neutral-100 shadow-sm max-w-lg mx-auto space-y-5">
            <div className="w-16 h-16 bg-[#FAF6F0] text-[#D8A48F] rounded-full flex items-center justify-center mx-auto">
              <ShoppingCart className="w-8 h-8" />
            </div>
            <h3 className="font-serif font-bold text-xl text-neutral-900">Your Shopping Cart is Empty</h3>
            <p className="text-xs sm:text-sm text-neutral-400 font-light max-w-sm mx-auto px-4">
              Explore our magnificent handpicked leather handbags and party clutches to start filling your collection.
            </p>
            <button
              onClick={onContinueShopping}
              className="px-8 py-3.5 rounded-full text-xs font-bold tracking-widest uppercase bg-gradient-to-r from-[#D8A48F] to-[#E5A995] text-white hover:opacity-90 shadow"
            >
              Start Shopping Now
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
