import React, { useState } from 'react';
import { Star, Heart, ShoppingBag, ArrowLeft, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { Handbag, Review } from '../types';

interface ProductDetailsViewProps {
  product: Handbag;
  reviews: Review[];
  onBack: () => void;
  onAddToCart: (product: Handbag) => void;
  onBuyNow: (product: Handbag) => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddReview: (productId: string, rating: number, comment: string, customerName: string) => void;
}

export default function ProductDetailsView({
  product,
  reviews,
  onBack,
  onAddToCart,
  onBuyNow,
  isWishlisted,
  onToggleWishlist,
  onAddReview
}: ProductDetailsViewProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [reviewerName, setReviewerName] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);

  const productReviews = reviews.filter((r) => r.productId === product.id);

  const handleWhatsAppChat = () => {
    const message = `Hello! I am viewing the *${product.name}* on Luxe Handbags.
Price: ₹${product.price}
Category: ${product.category}
Please let me know if this handbag is available and how I can place my order. Thank you!`;
    const url = `https://wa.me/918919449475?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'referrerPolicy=no-referrer');
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !reviewerName.trim()) return;

    onAddReview(product.id, newRating, newComment, reviewerName);
    setNewComment('');
    setReviewerName('');
    setNewRating(5);
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 3000);
  };

  return (
    <div className="bg-[#FAF6F0]/40 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Back Button */}
        <button
          onClick={onBack}
          className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-neutral-600 hover:text-neutral-900"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Catalog</span>
        </button>

        {/* Main Product Panel */}
        <div className="bg-white rounded-2xl border border-neutral-100 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-8">
          
          {/* Left Column: Image Gallery (Lg: 5 columns) */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            
            {/* Main Stage Image */}
            <div className="relative aspect-[4/5] w-full bg-neutral-50 rounded-xl overflow-hidden border border-neutral-100">
              <img
                src={product.images[activeImageIdx]}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              {product.discount > 0 && (
                <span className="absolute top-4 left-4 px-3 py-1 text-xs font-black tracking-widest uppercase bg-gradient-to-r from-[#D8A48F] to-[#E5A995] text-white rounded-full shadow">
                  {product.discount}% SPECIAL OFF
                </span>
              )}
            </div>

            {/* Thumbnail Carousel */}
            <div className="flex gap-3 justify-center">
              {product.images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative w-20 h-20 rounded-md overflow-hidden bg-neutral-50 border-2 transition-all shrink-0 ${
                    activeImageIdx === idx ? 'border-[#D8A48F] scale-105 shadow-md' : 'border-transparent hover:border-neutral-300'
                  }`}
                >
                  <img src={imgUrl} alt="Thumbnail" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

          </div>

          {/* Right Column: Product Info & Buy Actions (Lg: 7 columns) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              <span className="text-xs font-bold tracking-widest text-[#D8A48F] uppercase bg-[#D8A48F]/10 px-3 py-1 rounded-full">
                {product.category}
              </span>

              <div className="flex items-start justify-between">
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900 leading-tight">
                  {product.name}
                </h1>
                <button
                  onClick={() => onToggleWishlist(product.id)}
                  className="p-2.5 rounded-full bg-neutral-50 border border-neutral-100 text-neutral-400 hover:text-red-500 hover:bg-neutral-100 transition-colors shrink-0 ml-4"
                  title="Save to Wishlist"
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
              </div>

              {/* Rating Summary */}
              <div className="flex items-center space-x-2 text-sm">
                <div className="flex items-center text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-neutral-200'}`} />
                  ))}
                </div>
                <span className="font-semibold text-neutral-900">{product.rating} / 5.0</span>
                <span className="text-neutral-300">|</span>
                <span className="text-neutral-500 font-light">{productReviews.length} authenticated reviews</span>
              </div>

              {/* Pricing Grid */}
              <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-100/60 flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-xs text-neutral-400 uppercase tracking-widest font-semibold">Special Premium Price</p>
                  <div className="flex items-baseline space-x-3">
                    <span className="text-3xl font-extrabold text-neutral-900">₹{product.price.toLocaleString('en-IN')}</span>
                    {product.originalPrice > product.price && (
                      <span className="text-sm text-neutral-400 line-through font-light">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                    )}
                  </div>
                </div>
                {product.discount > 0 && (
                  <div className="text-right">
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-md">
                      SAVE ₹{(product.originalPrice - product.price).toLocaleString('en-IN')} ({product.discount}%)
                    </span>
                  </div>
                )}
              </div>

              {/* Stock status */}
              <div className="flex items-center space-x-2 text-sm text-neutral-700">
                <span className="font-semibold">Availability:</span>
                {product.stock > 0 ? (
                  <span className="inline-flex items-center space-x-1 text-emerald-600 font-semibold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>In Stock ({product.stock} bags available)</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center space-x-1 text-rose-500 font-semibold">
                    <AlertCircle className="w-4 h-4" />
                    <span>Out of Stock</span>
                  </span>
                )}
              </div>

              {/* Bullet features */}
              <div className="space-y-2">
                <p className="text-xs font-extrabold text-neutral-900 uppercase tracking-wider">Product Features:</p>
                <div className="grid grid-cols-2 gap-2 text-xs text-neutral-600 font-light">
                  {product.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-[#D8A48F] rounded-full shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Narrative description */}
              <div className="space-y-2 pt-2">
                <p className="text-xs font-extrabold text-neutral-900 uppercase tracking-wider">Artisan's Note:</p>
                <p className="text-xs sm:text-sm text-neutral-500 font-light leading-relaxed">
                  {product.description}
                </p>
              </div>

            </div>

            {/* CTA Buy Buttons */}
            <div className="pt-6 border-t border-neutral-100 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  disabled={product.stock === 0}
                  onClick={() => onAddToCart(product)}
                  className="flex items-center justify-center space-x-2 py-3.5 rounded-lg border border-neutral-800 text-neutral-800 hover:bg-neutral-50 font-bold uppercase tracking-wider text-xs sm:text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add To Cart</span>
                </button>

                <button
                  disabled={product.stock === 0}
                  onClick={() => onBuyNow(product)}
                  className="py-3.5 rounded-lg bg-gradient-to-r from-[#D8A48F] to-[#E5A995] text-white hover:opacity-90 font-bold uppercase tracking-wider text-xs sm:text-sm shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Buy Now
                </button>
              </div>

              {/* WhatsApp direct chat button */}
              <button
                onClick={handleWhatsAppChat}
                className="flex items-center justify-center space-x-2 w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold uppercase tracking-wider text-xs sm:text-sm rounded-lg shadow-sm transition-colors"
              >
                <span>💬 WhatsApp Chat With Advisory</span>
              </button>
            </div>

          </div>

        </div>

        {/* Customer Reviews Section */}
        <div className="bg-white rounded-2xl border border-neutral-100 shadow-md p-6 md:p-8 space-y-8">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-neutral-100 pb-4 gap-4">
            <div>
              <h3 className="font-serif font-bold text-xl text-neutral-900">Customer Testimonials</h3>
              <p className="text-xs text-neutral-400 font-light mt-1">Authentic ratings from verified Luxe patrons.</p>
            </div>
            
            {/* Average Star display */}
            <div className="flex items-center space-x-2">
              <div className="bg-amber-50 text-amber-700 font-bold text-lg px-2.5 py-1 rounded border border-amber-100 flex items-center space-x-1">
                <Star className="w-5 h-5 fill-current text-amber-400" />
                <span>{product.rating}</span>
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-neutral-800">Verified Patron Average</p>
                <p className="text-xxs text-neutral-400 font-light">Based on {productReviews.length} logs</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Logged reviews list (Lg: 7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              {productReviews.length > 0 ? (
                <div className="space-y-4 division-y divide-neutral-100 max-h-[400px] overflow-y-auto pr-2">
                  {productReviews.map((review) => (
                    <div key={review.id} className="pt-4 first:pt-0 space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-neutral-900 text-sm">{review.customerName}</p>
                        <p className="text-xxs text-neutral-400 font-light">{review.date}</p>
                      </div>
                      
                      <div className="flex items-center text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`w-3.5 h-3.5 ${i < review.rating ? 'fill-current' : 'text-neutral-100'}`} />
                        ))}
                      </div>

                      <p className="text-xs sm:text-sm text-neutral-500 font-light italic bg-neutral-50 p-3 rounded-lg border border-neutral-100/50">
                        "{review.comment}"
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 bg-neutral-50 rounded-xl border border-dashed border-neutral-200">
                  <p className="text-sm text-neutral-400 font-light">No customer testimonials logged yet. Be the first to add yours below!</p>
                </div>
              )}
            </div>

            {/* Add Review Form (Lg: 5 cols) */}
            <div className="lg:col-span-5 bg-neutral-50/50 rounded-xl border border-neutral-100 p-4 sm:p-6 space-y-4">
              <h4 className="text-sm font-extrabold text-neutral-900 uppercase tracking-wider">Leave a Review</h4>
              
              {successMsg && (
                <div className="p-3 bg-emerald-50 text-emerald-800 text-xs rounded border border-emerald-100 flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Review logged successfully! Thank you.</span>
                </div>
              )}

              <form onSubmit={handleSubmitReview} className="space-y-4">
                
                {/* Selector Name */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-neutral-700">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    className="w-full text-xs p-2.5 rounded border border-neutral-200 bg-white focus:outline-none focus:border-[#D8A48F]"
                  />
                </div>

                {/* Rating selection */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-neutral-700 block">Rating</label>
                  <div className="flex items-center space-x-1.5 pt-1">
                    {[1, 2, 3, 4, 5].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setNewRating(val)}
                        className="p-1 rounded hover:bg-neutral-200"
                        title={`${val} Stars`}
                      >
                        <Star className={`w-6 h-6 transition-colors ${val <= newRating ? 'text-amber-400 fill-current' : 'text-neutral-300'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Comment Textarea */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-neutral-700">Patron Review</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your premium experience with this handbag..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="w-full text-xs p-2.5 rounded border border-neutral-200 bg-white focus:outline-none focus:border-[#D8A48F] placeholder-neutral-400 resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-md text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-[#D8A48F] to-[#E5A995] hover:opacity-90 transition-opacity flex items-center justify-center space-x-1.5 shadow"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Patron Review</span>
                </button>

              </form>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
