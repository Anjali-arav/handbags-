import React, { useState } from 'react';
import { ShieldCheck, ArrowLeft, CreditCard, Landmark, Truck, CheckCircle2 } from 'lucide-react';
import { CartItem, CustomerDetails } from '../types';

interface CheckoutViewProps {
  cart: CartItem[];
  defaultCustomerDetails: CustomerDetails;
  onPlaceOrder: (details: CustomerDetails, paymentMethod: 'UPI' | 'Card Payment' | 'Cash On Delivery') => void;
  onBackToCart: () => void;
}

export default function CheckoutView({
  cart,
  defaultCustomerDetails,
  onPlaceOrder,
  onBackToCart
}: CheckoutViewProps) {
  const [fullName, setFullName] = useState(defaultCustomerDetails.fullName || '');
  const [phone, setPhone] = useState(defaultCustomerDetails.phone || '');
  const [email, setEmail] = useState(defaultCustomerDetails.email || '');
  const [address, setAddress] = useState(defaultCustomerDetails.address || '');
  const [city, setCity] = useState(defaultCustomerDetails.city || '');
  const [state, setState] = useState(defaultCustomerDetails.state || '');
  const [pincode, setPincode] = useState(defaultCustomerDetails.pincode || '');

  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card Payment' | 'Cash On Delivery'>('UPI');
  
  // Mock UPI state or Card state
  const [upiId, setUpiId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');

  const [formErrors, setFormErrors] = useState<string>('');

  const subtotal = cart.reduce((acc, item) => acc + (item.handbag.price * item.quantity), 0);
  const shippingFee = subtotal > 5000 ? 0 : 499;
  const totalAmount = subtotal + shippingFee;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors('');

    // Verification check
    if (!fullName.trim() || !phone.trim() || !email.trim() || !address.trim() || !city.trim() || !state.trim() || !pincode.trim()) {
      setFormErrors('Please fill in all the required delivery details.');
      return;
    }

    if (paymentMethod === 'UPI' && !upiId.includes('@')) {
      setFormErrors('Please enter a valid UPI ID (e.g., name@okaxis, user@upi).');
      return;
    }

    if (paymentMethod === 'Card Payment' && (cardNumber.length < 16 || cardExpiry.length < 5 || cardCVV.length < 3)) {
      setFormErrors('Please enter valid mock credit card details.');
      return;
    }

    const details: CustomerDetails = {
      fullName,
      phone,
      email,
      address,
      city,
      state,
      pincode
    };

    onPlaceOrder(details, paymentMethod);
  };

  return (
    <div className="bg-[#FAF6F0]/40 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-neutral-200 pb-4 gap-4">
          <div>
            <button
              onClick={onBackToCart}
              className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-neutral-500 hover:text-neutral-900 mb-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back To Cart</span>
            </button>
            <h2 className="text-3xl font-serif font-extrabold tracking-tight text-neutral-900">
              Secure Salon Checkout
            </h2>
          </div>
          <div className="inline-flex items-center space-x-1.5 text-xs text-emerald-700 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-full font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>256-Bit SSL Secured Purchase</span>
          </div>
        </div>

        {formErrors && (
          <div className="p-4 bg-rose-50 text-rose-800 text-xs sm:text-sm rounded-lg border border-rose-100">
            ⚠️ <strong>Validation Error:</strong> {formErrors}
          </div>
        )}

        <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Form Details (Lg: 7 columns) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Delivery address details card */}
            <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-md space-y-4">
              <h3 className="font-serif font-bold text-lg text-neutral-900 border-b border-neutral-100 pb-2">
                1. Delivery & Contact Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Full name */}
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs font-bold text-neutral-700 uppercase tracking-wider">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your first & last name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full text-xs p-3 rounded border border-neutral-200 bg-neutral-50/30 focus:outline-none focus:border-[#D8A48F]"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-neutral-700 uppercase tracking-wider">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 99999 88888"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full text-xs p-3 rounded border border-neutral-200 bg-neutral-50/30 focus:outline-none focus:border-[#D8A48F]"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-neutral-700 uppercase tracking-wider">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. name@luxe.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs p-3 rounded border border-neutral-200 bg-neutral-50/30 focus:outline-none focus:border-[#D8A48F]"
                  />
                </div>

                {/* Address */}
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs font-bold text-neutral-700 uppercase tracking-wider">Shipping Address *</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Street Address, Appartment, Block, Landmark"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full text-xs p-3 rounded border border-neutral-200 bg-neutral-50/30 focus:outline-none focus:border-[#D8A48F] resize-none"
                  />
                </div>

                {/* City */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-neutral-700 uppercase tracking-wider">City *</label>
                  <input
                    type="text"
                    required
                    placeholder="City name"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full text-xs p-3 rounded border border-neutral-200 bg-neutral-50/30 focus:outline-none focus:border-[#D8A48F]"
                  />
                </div>

                {/* State */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-neutral-700 uppercase tracking-wider">State *</label>
                  <input
                    type="text"
                    required
                    placeholder="State name"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full text-xs p-3 rounded border border-neutral-200 bg-neutral-50/30 focus:outline-none focus:border-[#D8A48F]"
                  />
                </div>

                {/* Pincode */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-neutral-700 uppercase tracking-wider">Pincode *</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="6-digit PIN code"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="w-full text-xs p-3 rounded border border-neutral-200 bg-neutral-50/30 focus:outline-none focus:border-[#D8A48F]"
                  />
                </div>

              </div>

            </div>

            {/* Payment options selection */}
            <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-md space-y-6">
              <h3 className="font-serif font-bold text-lg text-neutral-900 border-b border-neutral-100 pb-2">
                2. Select Luxury Payment Channel
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                
                {/* UPI option */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('UPI')}
                  className={`p-4 rounded-xl border-2 text-left flex flex-col justify-between h-28 transition-all ${
                    paymentMethod === 'UPI'
                      ? 'border-[#D8A48F] bg-[#FAF6F0]'
                      : 'border-neutral-200 hover:border-neutral-300 bg-white'
                  }`}
                >
                  <Landmark className="w-5 h-5 text-[#D8A48F]" />
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">Unified UPI</h4>
                    <p className="text-[10px] text-neutral-400 font-light mt-0.5">BHIM, GPay, PhonePe</p>
                  </div>
                </button>

                {/* Credit card option */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('Card Payment')}
                  className={`p-4 rounded-xl border-2 text-left flex flex-col justify-between h-28 transition-all ${
                    paymentMethod === 'Card Payment'
                      ? 'border-[#D8A48F] bg-[#FAF6F0]'
                      : 'border-neutral-200 hover:border-neutral-300 bg-white'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-[#D8A48F]" />
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">Debit/Credit Card</h4>
                    <p className="text-[10px] text-neutral-400 font-light mt-0.5">Visa, Mastercard, RuPay</p>
                  </div>
                </button>

                {/* COD option */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('Cash On Delivery')}
                  className={`p-4 rounded-xl border-2 text-left flex flex-col justify-between h-28 transition-all ${
                    paymentMethod === 'Cash On Delivery'
                      ? 'border-[#D8A48F] bg-[#FAF6F0]'
                      : 'border-neutral-200 hover:border-neutral-300 bg-white'
                  }`}
                >
                  <Truck className="w-5 h-5 text-[#D8A48F]" />
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">Cash on Delivery</h4>
                    <p className="text-[10px] text-neutral-400 font-light mt-0.5">Pay in cash on delivery</p>
                  </div>
                </button>

              </div>

              {/* Conditional parameters container */}
              {paymentMethod === 'UPI' && (
                <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-100 space-y-2">
                  <label className="text-xs font-bold text-neutral-700 uppercase tracking-wider">Virtual Payment UPI ID</label>
                  <input
                    type="text"
                    required={paymentMethod === 'UPI'}
                    placeholder="Enter UPI ID (e.g. customname@okaxis)"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full text-xs p-3 rounded border border-neutral-200 bg-white focus:outline-none focus:border-[#D8A48F]"
                  />
                  <p className="text-[10px] text-neutral-400 font-light italic">Enter any mock UPI address to trigger mock authentication.</p>
                </div>
              )}

              {paymentMethod === 'Card Payment' && (
                <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-100 space-y-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-neutral-700 uppercase tracking-wider">16-Digit Card Number</label>
                    <input
                      type="text"
                      maxLength={16}
                      required={paymentMethod === 'Card Payment'}
                      placeholder="4000 1234 5678 9010"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ''))}
                      className="w-full text-xs p-3 rounded border border-neutral-200 bg-white focus:outline-none focus:border-[#D8A48F]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-neutral-700 uppercase tracking-wider">Expiry Date (MM/YY)</label>
                      <input
                        type="text"
                        maxLength={5}
                        required={paymentMethod === 'Card Payment'}
                        placeholder="12/28"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full text-xs p-3 rounded border border-neutral-200 bg-white focus:outline-none focus:border-[#D8A48F]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-neutral-700 uppercase tracking-wider">Security CVV Code</label>
                      <input
                        type="password"
                        maxLength={3}
                        required={paymentMethod === 'Card Payment'}
                        placeholder="***"
                        value={cardCVV}
                        onChange={(e) => setCardCVV(e.target.value.replace(/\D/g, ''))}
                        className="w-full text-xs p-3 rounded border border-neutral-200 bg-white focus:outline-none focus:border-[#D8A48F]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'Cash On Delivery' && (
                <div className="p-4 bg-emerald-50 text-emerald-800 text-xs rounded border border-emerald-100/50 flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <p className="font-light">
                    You have chosen <strong>Cash on Delivery (COD)</strong>. A secure verification OTP will be sent to your phone number <strong>{phone || 'provided above'}</strong> once the package is dispatched.
                  </p>
                </div>
              )}

            </div>

          </div>

          {/* Right Column: Order Summary (Lg: 5 columns) */}
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-neutral-100 shadow-md h-fit space-y-6">
            
            <h3 className="font-serif font-bold text-lg text-neutral-900 border-b border-neutral-100 pb-3">
              Order Summary
            </h3>

            {/* List of checkout products */}
            <div className="space-y-3 divide-y divide-neutral-100 max-h-[220px] overflow-y-auto pr-2">
              {cart.map((item) => (
                <div key={item.handbag.id} className="flex items-center space-x-3 pt-3 first:pt-0">
                  <div className="w-12 h-14 rounded overflow-hidden shrink-0 bg-neutral-50 border border-neutral-100">
                    <img src={item.handbag.images[0]} alt={item.handbag.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow min-w-0">
                    <h4 className="text-xs font-bold text-neutral-900 truncate">{item.handbag.name}</h4>
                    <p className="text-xxs text-neutral-400 font-light">Qty: {item.quantity} × ₹{item.handbag.price}</p>
                  </div>
                  <span className="text-xs font-bold text-neutral-800">
                    ₹{(item.handbag.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            {/* Price Calculations breakdown */}
            <div className="border-t border-neutral-100 pt-4 space-y-3 text-xs">
              
              <div className="flex justify-between text-neutral-500">
                <span>Items Subtotal</span>
                <span className="font-medium text-neutral-900">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between text-neutral-500">
                <span>Safe Dispatch Shipping</span>
                {shippingFee === 0 ? (
                  <span className="text-emerald-600 font-bold uppercase">Free Delivery</span>
                ) : (
                  <span className="font-medium text-neutral-900">₹{shippingFee.toLocaleString('en-IN')}</span>
                )}
              </div>

              <div className="border-t border-neutral-100 pt-3 flex justify-between text-base font-bold text-neutral-900">
                <span>Final Payable Total</span>
                <span className="text-lg text-neutral-950">₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>

            </div>

            {/* Place Order CTA */}
            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-[#D8A48F] to-[#E5A995] text-white hover:opacity-95 font-bold uppercase tracking-widest text-xs sm:text-sm shadow-md transition-all flex items-center justify-center space-x-2"
            >
              <span>Place Secure Order (₹{totalAmount.toLocaleString('en-IN')})</span>
            </button>

            <div className="text-center text-[10px] text-neutral-400 font-light">
              <p>By placing your order, you agree to the Luxe Handbags Privacy Policy and Terms of Use.</p>
            </div>

          </div>

        </form>
      </div>
    </div>
  );
}
