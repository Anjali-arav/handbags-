import React from 'react';
import { Star, Heart, ShoppingBag, MessageSquare } from 'lucide-react';
import { Handbag } from '../types';

interface ProductCardProps {
  product: Handbag;
  onAddToCart: (product: Handbag) => void;
  onBuyNow: (product: Handbag) => void;
  onSelect: (productId: string) => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  key?: React.Key;
}

export default function ProductCard({
  product,
  onAddToCart,
  onBuyNow,
  onSelect,
  isWishlisted,
  onToggleWishlist
}: ProductCardProps) {
  
  const formattedPrice = `₹${product.price.toLocaleString('en-IN')}`;
  const formattedOriginalPrice = `₹${product.originalPrice.toLocaleString('en-IN')}`;

  const handleWhatsAppChat = (e: React.MouseEvent) => {
    e.stopPropagation();
    const message = `Hello! I am interested in buying the *${product.name}* handbag (Price: ₹${product.price}). Please share more details!`;
    const url = `https://wa.me/918919449475?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'referrerPolicy=no-referrer');
  };

  return (
    <div 
      id={`product-card-${product.id}`}
      className="group relative flex flex-col bg-white rounded-xl overflow-hidden border border-neutral-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
      onClick={() => onSelect(product.id)}
    >
      
      {/* Badge & Heart overlay */}
      <div className="absolute top-3 left-3 z-20 flex flex-col space-y-1">
        {product.discount > 0 && (
          <span className="px-2.5 py-1 text-[10px] font-extrabold tracking-widest uppercase bg-gradient-to-r from-[#D8A48F] to-[#E5A995] text-white rounded-full shadow-sm">
            {product.discount}% OFF
          </span>
        )}
        {product.stock <= 4 && (
          <span className="px-2.5 py-1 text-[9px] font-bold tracking-wider bg-rose-50 text-rose-600 rounded-full border border-rose-100 uppercase">
            Only {product.stock} Left
          </span>
        )}
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleWishlist(product.id);
        }}
        className="absolute top-3 right-3 z-20 p-2 rounded-full bg-white/90 text-neutral-500 hover:text-red-500 hover:scale-115 transition-all duration-200 shadow-md border border-neutral-100"
        title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
      >
        <Heart 
          className={`w-4 h-4 transition-colors ${
            isWishlisted ? 'fill-red-500 text-red-500' : 'text-neutral-500'
          }`} 
        />
      </button>

      {/* Handbag Image Gallery Preview */}
      <div className="relative aspect-[4/5] bg-neutral-50 overflow-hidden shrink-0">
        <img
          src={product.images[0]}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {/* Subtle overlay gradient on hover */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Product Information */}
      <div className="flex flex-col flex-grow p-4 space-y-2">
        <span className="text-[10px] font-sans font-bold tracking-wider uppercase text-neutral-400">
          {product.category}
        </span>

        <h3 className="font-serif font-semibold text-neutral-900 group-hover:text-[#D8A48F] transition-colors line-clamp-1 text-sm sm:text-base">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center space-x-1.5 text-xs text-amber-500">
          <div className="flex items-center text-amber-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star 
                key={i} 
                className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-neutral-200'}`} 
              />
            ))}
          </div>
          <span className="font-medium text-neutral-600">({product.rating})</span>
          <span className="text-neutral-300">|</span>
          <span className="text-neutral-400 font-light">{product.reviewsCount} reviews</span>
        </div>

        {/* Pricing */}
        <div className="flex items-baseline space-x-2 pt-1">
          <span className="text-lg font-bold text-neutral-900">{formattedPrice}</span>
          {product.originalPrice > product.price && (
            <span className="text-xs text-neutral-400 line-through font-light">{formattedOriginalPrice}</span>
          )}
        </div>

        {/* Feature bullets snippet */}
        <div className="text-xxs text-neutral-500 flex flex-wrap gap-1 pt-1">
          {product.features.slice(0, 2).map((feat, idx) => (
            <span key={idx} className="bg-neutral-50 text-neutral-600 px-2 py-0.5 rounded border border-neutral-100 font-light">
              {feat}
            </span>
          ))}
        </div>

        {/* Call to Actions Spacer */}
        <div className="flex-grow" />

        {/* Buttons Grid */}
        <div className="grid grid-cols-2 gap-2 pt-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="flex items-center justify-center space-x-1 py-2 text-xs font-semibold tracking-wide uppercase rounded-md border border-neutral-200 hover:border-neutral-900 text-neutral-700 hover:text-neutral-900 transition-all bg-neutral-50/50 hover:bg-neutral-50"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add to Cart</span>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onBuyNow(product);
            }}
            className="py-2 text-xs font-semibold tracking-wide uppercase rounded-md bg-gradient-to-r from-[#D8A48F] to-[#E5A995] hover:opacity-90 text-white shadow-sm transition-all"
          >
            Buy Now
          </button>
        </div>

        {/* 💬 WhatsApp Chat with Us button */}
        <button
          onClick={handleWhatsAppChat}
          className="flex items-center justify-center space-x-1.5 w-full mt-2 py-2 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-md border border-emerald-100 transition-colors"
          title="Inquire about this bag on WhatsApp"
        >
          <span>💬 WhatsApp Chat</span>
        </button>

      </div>
    </div>
  );
}
