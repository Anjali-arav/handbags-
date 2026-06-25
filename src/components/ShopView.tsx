import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, X, Sparkles } from 'lucide-react';
import { Handbag } from '../types';
import ProductCard from './ProductCard';

interface ShopViewProps {
  products: Handbag[];
  onAddToCart: (product: Handbag) => void;
  onBuyNow: (product: Handbag) => void;
  onSelectProduct: (productId: string) => void;
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
  key?: React.Key;
}

export default function ShopView({
  products,
  onAddToCart,
  onBuyNow,
  onSelectProduct,
  wishlist,
  onToggleWishlist
}: ShopViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<string>('All');
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Extract all categories
  const categoriesList = useMemo(() => {
    const list = new Set(products.map((p) => p.category));
    return ['All', ...Array.from(list)];
  }, [products]);

  // Filtered and Sorted products
  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        // Search filter
        const matchesSearch =
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.features.some((f) => f.toLowerCase().includes(searchTerm.toLowerCase()));

        // Category filter
        const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;

        // Price filter
        let matchesPrice = true;
        if (priceRange === 'under-2000') {
          matchesPrice = product.price < 2000;
        } else if (priceRange === '2000-3000') {
          matchesPrice = product.price >= 2000 && product.price <= 3000;
        } else if (priceRange === 'over-3000') {
          matchesPrice = product.price > 3000;
        }

        // Rating filter
        const matchesRating = product.rating >= minRating;

        return matchesSearch && matchesCategory && matchesPrice && matchesRating;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low-high') {
          return a.price - b.price;
        }
        if (sortBy === 'price-high-low') {
          return b.price - a.price;
        }
        if (sortBy === 'rating') {
          return b.rating - a.rating;
        }
        if (sortBy === 'newest') {
          // New Arrivals: simulate by ID sorting or discount
          return b.discount - a.discount;
        }
        // Featured default
        return 0;
      });
  }, [products, searchTerm, selectedCategory, priceRange, minRating, sortBy]);

  const clearAllFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setPriceRange('All');
    setMinRating(0);
    setSortBy('featured');
  };

  return (
    <div className="bg-[#FAF6F0]/40 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Title and Short Description */}
        <div className="text-center max-w-xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#E5A995]/10 border border-[#E5A995]/20 text-[#D8A48F]">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold tracking-widest uppercase">The Curated Salon</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-extrabold tracking-tight text-neutral-900">
            Explore Handbag Collections
          </h2>
          <p className="text-sm text-neutral-500 font-light leading-relaxed">
            Filter through premium designs meticulously crafted with luxury leathers, stunning gold ornaments, and versatile structures.
          </p>
        </div>

        {/* Quick Filter Categories chips */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {categoriesList.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#D8A48F] to-[#E5A995] text-white shadow-md scale-105'
                  : 'bg-white border border-neutral-200 text-neutral-600 hover:border-neutral-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Filters and Search Action Bar */}
        <div className="bg-white p-4 sm:p-6 rounded-xl border border-neutral-100 shadow-sm flex flex-col md:flex-row items-center gap-4">
          
          {/* Search Box */}
          <div className="relative w-full md:w-1/3">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              placeholder="Search by handbag name, leather, features..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-neutral-200 focus:outline-none focus:border-[#D8A48F] focus:ring-1 focus:ring-[#D8A48F] text-sm text-neutral-800 placeholder-neutral-400 bg-neutral-50/50"
            />
          </div>

          {/* Filters triggers & Sorting options */}
          <div className="flex items-center justify-between w-full md:w-2/3 gap-4">
            
            {/* Show Desktop Filters */}
            <div className="hidden lg:flex items-center space-x-4 w-full">
              
              {/* Price Filter */}
              <div className="flex items-center space-x-1">
                <span className="text-xs text-neutral-400 font-medium whitespace-nowrap">Price:</span>
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="bg-neutral-50 text-xs font-medium border border-neutral-200 rounded-md px-3 py-2 text-neutral-700 focus:outline-none focus:border-[#D8A48F]"
                >
                  <option value="All">All Prices</option>
                  <option value="under-2000">Under ₹2,000</option>
                  <option value="2000-3000">₹2,000 - ₹3,000</option>
                  <option value="over-3000">Over ₹3,000</option>
                </select>
              </div>

              {/* Rating Filter */}
              <div className="flex items-center space-x-1">
                <span className="text-xs text-neutral-400 font-medium whitespace-nowrap">Rating:</span>
                <select
                  value={minRating}
                  onChange={(e) => setMinRating(Number(e.target.value))}
                  className="bg-neutral-50 text-xs font-medium border border-neutral-200 rounded-md px-3 py-2 text-neutral-700 focus:outline-none focus:border-[#D8A48F]"
                >
                  <option value="0">All Ratings</option>
                  <option value="4.5">★ 4.5 & Up</option>
                  <option value="4.7">★ 4.7 & Up</option>
                  <option value="4.8">★ 4.8 & Up</option>
                </select>
              </div>

              {/* Reset button */}
              {(selectedCategory !== 'All' || priceRange !== 'All' || minRating > 0 || searchTerm !== '') && (
                <button
                  onClick={clearAllFilters}
                  className="text-xs text-[#D8A48F] hover:text-[#E5A995] font-semibold underline underline-offset-2"
                >
                  Clear Filters
                </button>
              )}

            </div>

            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden flex items-center space-x-1.5 px-3 py-2 border border-neutral-200 rounded-md text-xs font-semibold text-neutral-700 bg-neutral-50"
            >
              <SlidersHorizontal className="w-4 h-4 text-neutral-500" />
              <span>Filters</span>
            </button>

            {/* Sorting Select */}
            <div className="flex items-center space-x-2 shrink-0">
              <ArrowUpDown className="w-4 h-4 text-neutral-400 hidden sm:inline" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-neutral-50 text-xs font-medium border border-neutral-200 rounded-md px-3 py-2 text-neutral-700 focus:outline-none focus:border-[#D8A48F]"
              >
                <option value="featured">Sort by: Featured</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="newest">New Arrivals</option>
              </select>
            </div>

          </div>
        </div>

        {/* Mobile Filters Drawer Overlay */}
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm lg:hidden">
            <div className="bg-white w-4/5 max-w-sm h-full p-6 shadow-2xl flex flex-col space-y-6">
              <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
                <h3 className="font-serif font-bold text-lg text-neutral-900">Filters</h3>
                <button onClick={() => setMobileFiltersOpen(false)} className="p-1 rounded-full bg-neutral-100 text-neutral-500">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Category Filter Group */}
              <div className="space-y-2">
                <h4 className="text-xs font-extrabold text-neutral-900 uppercase tracking-wider">Category</h4>
                <div className="flex flex-wrap gap-1.5">
                  {categoriesList.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-full text-xxs font-semibold uppercase tracking-wider border ${
                        selectedCategory === cat
                          ? 'bg-[#E5A995] border-[#E5A995] text-white'
                          : 'bg-neutral-50 border-neutral-200 text-neutral-600'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter Group */}
              <div className="space-y-2">
                <h4 className="text-xs font-extrabold text-neutral-900 uppercase tracking-wider">Price Range</h4>
                <div className="flex flex-col space-y-2">
                  {[
                    { label: 'All Prices', value: 'All' },
                    { label: 'Under ₹2,000', value: 'under-2000' },
                    { label: '₹2,000 - ₹3,000', value: '2000-3000' },
                    { label: 'Over ₹3,000', value: 'over-3000' }
                  ].map((p) => (
                    <label key={p.value} className="flex items-center space-x-2 text-xs text-neutral-700 cursor-pointer">
                      <input
                        type="radio"
                        name="price-mobile"
                        checked={priceRange === p.value}
                        onChange={() => setPriceRange(p.value)}
                        className="text-[#D8A48F] focus:ring-[#D8A48F]"
                      />
                      <span>{p.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating Filter Group */}
              <div className="space-y-2">
                <h4 className="text-xs font-extrabold text-neutral-900 uppercase tracking-wider">Minimum Rating</h4>
                <div className="flex flex-col space-y-2">
                  {[
                    { label: 'All Ratings', value: 0 },
                    { label: '★ 4.5 & Up', value: 4.5 },
                    { label: '★ 4.7 & Up', value: 4.7 },
                    { label: '★ 4.8 & Up', value: 4.8 }
                  ].map((r) => (
                    <label key={r.value} className="flex items-center space-x-2 text-xs text-neutral-700 cursor-pointer">
                      <input
                        type="radio"
                        name="rating-mobile"
                        checked={minRating === r.value}
                        onChange={() => setMinRating(r.value)}
                        className="text-[#D8A48F] focus:ring-[#D8A48F]"
                      />
                      <span>{r.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Call-to-actions */}
              <div className="pt-6 border-t border-neutral-100 flex items-center space-x-3 mt-auto">
                <button
                  onClick={() => {
                    clearAllFilters();
                    setMobileFiltersOpen(false);
                  }}
                  className="w-1/2 py-2.5 rounded-md border border-neutral-200 text-xs text-neutral-500 hover:bg-neutral-50 text-center font-medium"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="w-1/2 py-2.5 rounded-md bg-gradient-to-r from-[#D8A48F] to-[#E5A995] text-white text-xs font-semibold uppercase text-center tracking-wider shadow"
                >
                  Apply Filters
                </button>
              </div>

            </div>
          </div>
        )}

        {/* Results Counter and Summary */}
        <div className="flex items-center justify-between text-xs text-neutral-500 font-light px-1">
          <p>
            Showing <span className="font-semibold text-neutral-900">{filteredProducts.length}</span> luxury bags
            {selectedCategory !== 'All' && <span> in <strong className="text-[#D8A48F]">{selectedCategory}</strong></span>}
          </p>
          {(selectedCategory !== 'All' || priceRange !== 'All' || minRating > 0 || searchTerm !== '') && (
            <p className="text-[#D8A48F]">Filters active</p>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div id="shop-product-grid" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onBuyNow={onBuyNow}
                onSelect={onSelectProduct}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border border-neutral-100 shadow-sm max-w-lg mx-auto space-y-4">
            <SlidersHorizontal className="w-12 h-12 text-neutral-300 mx-auto" />
            <h3 className="font-serif font-bold text-lg text-neutral-900">No Handbags Found</h3>
            <p className="text-sm text-neutral-400 font-light max-w-sm mx-auto px-4">
              We couldn’t find any handbags matching your search or filters. Please try modifying your specifications or clear filters.
            </p>
            <button
              onClick={clearAllFilters}
              className="px-6 py-2 rounded-full text-xs font-semibold tracking-wider uppercase bg-neutral-900 text-white hover:bg-neutral-800 transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
