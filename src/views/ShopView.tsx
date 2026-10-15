import React, { useState, useMemo } from 'react';
import {
  Filter,
  SlidersHorizontal,
  Search,
  X,
  LayoutGrid,
  List,
  Star,
  Check,
  ChevronDown,
  RotateCcw,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { CategoryIcon } from '../components/CategoryIcon';
import { formatKES } from '../utils/shopLogic';

export const ShopView: React.FC = () => {
  const { products, categories, viewPayload, setActiveView } = useShop();

  // Filters state
  const [selectedCategory, setSelectedCategory] = useState<string>(
    viewPayload.categorySlug || viewPayload.filterType || 'all'
  );
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(500000);
  const [minRating, setMinRating] = useState<number>(0);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [discountOnly, setDiscountOnly] = useState<boolean>(
    viewPayload.filterType === 'flash_sales'
  );
  const [sortBy, setSortBy] = useState<string>(
    viewPayload.filterType === 'best_sellers' ? 'best_selling' : 'featured'
  );
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);

  // Extract unique brands
  const allBrands = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.brand))).sort();
  }, [products]);

  // Current category object
  const currentCategoryObj = categories.find((c) => c.slug === selectedCategory);

  // Filter & Sort computation
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category filter
        if (selectedCategory !== 'all' && selectedCategory !== 'flash_sales' && selectedCategory !== 'best_sellers') {
          if (p.category !== selectedCategory) return false;
        }

        // Subcategory filter
        if (selectedSubcategory !== 'all' && p.subcategory !== selectedSubcategory) {
          return false;
        }

        // Brand filter
        if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) {
          return false;
        }

        // Price filter
        const price = p.discountedPrice ?? p.regularPrice;
        if (price < minPrice || price > maxPrice) {
          return false;
        }

        // Rating filter
        if (minRating > 0 && p.rating < minRating) {
          return false;
        }

        // Stock filter
        if (inStockOnly && p.stock <= 0) {
          return false;
        }

        // Discount / Flash filter
        if (discountOnly && (!p.discountedPrice || p.discountedPrice >= p.regularPrice)) {
          return false;
        }

        if (viewPayload.filterType === 'flash_sales' && !p.isFlashSale) {
          return false;
        }

        if (viewPayload.filterType === 'best_sellers' && !p.isBestSeller) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        const priceA = a.discountedPrice ?? a.regularPrice;
        const priceB = b.discountedPrice ?? b.regularPrice;

        switch (sortBy) {
          case 'price_asc':
            return priceA - priceB;
          case 'price_desc':
            return priceB - priceA;
          case 'rating':
            return b.rating - a.rating;
          case 'best_selling':
            return (b.reviewsCount || 0) - (a.reviewsCount || 0);
          case 'newest':
          default:
            return 0;
        }
      });
  }, [
    products,
    selectedCategory,
    selectedSubcategory,
    selectedBrands,
    minPrice,
    maxPrice,
    minRating,
    inStockOnly,
    discountOnly,
    sortBy,
    viewPayload.filterType,
  ]);

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSelectedSubcategory('all');
    setSelectedBrands([]);
    setMinPrice(0);
    setMaxPrice(500000);
    setMinRating(0);
    setInStockOnly(false);
    setDiscountOnly(false);
    setSortBy('featured');
  };

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedSubcategory !== 'all' ||
    selectedBrands.length > 0 ||
    minPrice > 0 ||
    maxPrice < 500000 ||
    minRating > 0 ||
    discountOnly ||
    inStockOnly;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      {/* Category / Shop Header Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            {currentCategoryObj ? currentCategoryObj.name : 'All Products Catalog'}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Showing <span className="font-semibold text-slate-800 tabular-nums">{filteredProducts.length}</span> verified items in Kenya
          </p>
        </div>

        {/* Controls: Sort and View mode */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500 hidden sm:inline">Sort By:</span>
            <select
              aria-label="Sort products by"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1.5 border border-slate-300 rounded-lg bg-white text-slate-800 text-xs font-semibold focus:outline-none focus:border-[#2563EB]"
            >
              <option value="featured">Featured First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="best_selling">Best Selling</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          <div className="hidden sm:flex items-center border border-slate-300 rounded-lg overflow-hidden bg-white">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 ${viewMode === 'grid' ? 'bg-slate-100 text-[#2563EB]' : 'text-slate-400'}`}
              title="Grid view"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 ${viewMode === 'list' ? 'bg-slate-100 text-[#2563EB]' : 'text-slate-400'}`}
              title="List view"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Filter toggle button */}
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            className="lg:hidden px-3 py-1.5 bg-[#07162D] text-white text-xs font-semibold rounded-lg flex items-center gap-1.5"
          >
            <Filter className="w-3.5 h-3.5" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Desktop Sidebar Filters */}
        <aside
          className={`lg:block bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-6 ${
            isMobileFilterOpen
              ? 'fixed inset-0 z-50 overflow-y-auto m-0 rounded-none'
              : 'hidden'
          }`}
        >
          {isMobileFilterOpen && (
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 lg:hidden">
              <h3 className="font-bold text-sm text-slate-900">Filters</h3>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* Active Filter Clear Header */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
              <SlidersHorizontal className="w-4 h-4 text-[#2563EB]" /> Filter Results
            </span>
            {hasActiveFilters && (
              <button
                onClick={clearAllFilters}
                className="text-xs text-rose-600 hover:underline font-semibold flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            )}
          </div>

          {/* Category Selector */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-900">Category</h4>
            <div className="max-h-48 overflow-y-auto space-y-1 text-xs pr-1">
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedSubcategory('all');
                }}
                className={`w-full text-left px-2.5 py-1.5 rounded transition-colors flex items-center gap-2 ${
                  selectedCategory === 'all'
                    ? 'bg-[#2563EB] text-white font-bold'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <CategoryIcon slug="all" className="w-3.5 h-3.5 shrink-0" />
                <span>All 25 Categories</span>
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.slug);
                    setSelectedSubcategory('all');
                  }}
                  className={`w-full text-left px-2.5 py-1.5 rounded transition-colors flex items-center gap-2 truncate ${
                    selectedCategory === cat.slug
                      ? 'bg-[#2563EB] text-white font-bold'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <CategoryIcon slug={cat.slug} className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Subcategories (if a category is picked) */}
          {currentCategoryObj && currentCategoryObj.subcategories.length > 0 && (
            <div className="space-y-2 border-t border-slate-100 pt-4">
              <h4 className="text-xs font-bold text-slate-900">Subcategory</h4>
              <div className="max-h-40 overflow-y-auto space-y-1 text-xs pr-1">
                <button
                  onClick={() => setSelectedSubcategory('all')}
                  className={`w-full text-left px-2 py-1 rounded transition-colors ${
                    selectedSubcategory === 'all'
                      ? 'text-[#2563EB] font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All Subcategories
                </button>
                {currentCategoryObj.subcategories.map((sub) => (
                  <button
                    key={sub}
                    onClick={() => setSelectedSubcategory(sub)}
                    className={`w-full text-left px-2 py-1 rounded transition-colors truncate ${
                      selectedSubcategory === sub
                        ? 'text-[#2563EB] font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Price Range */}
          <div className="space-y-2 border-t border-slate-100 pt-4 text-xs">
            <h4 className="font-bold text-slate-900">Price Range (KES)</h4>
            <div className="flex items-center gap-2">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(Number(e.target.value))}
                className="w-1/2 px-2.5 py-1.5 border border-slate-300 rounded text-xs"
              />
              <span className="text-slate-400">-</span>
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-1/2 px-2.5 py-1.5 border border-slate-300 rounded text-xs"
              />
            </div>
            <div className="flex justify-between text-[11px] text-slate-500 tabular-nums">
              <span>{formatKES(minPrice)}</span>
              <span>{formatKES(maxPrice)}</span>
            </div>
          </div>

          {/* Brands */}
          <div className="space-y-2 border-t border-slate-100 pt-4">
            <h4 className="text-xs font-bold text-slate-900">Brands</h4>
            <div className="max-h-44 overflow-y-auto space-y-1.5 text-xs pr-1">
              {allBrands.map((brand) => {
                const checked = selectedBrands.includes(brand);
                return (
                  <label
                    key={brand}
                    className="flex items-center gap-2 text-slate-700 hover:text-slate-900 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleBrand(brand)}
                      className="rounded border-slate-300 text-[#2563EB] focus:ring-0"
                    />
                    <span className="truncate">{brand}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Ratings Filter */}
          <div className="space-y-2 border-t border-slate-100 pt-4 text-xs">
            <h4 className="font-bold text-slate-900">Minimum Rating</h4>
            <div className="space-y-1">
              {[4, 3, 2].map((stars) => (
                <button
                  key={stars}
                  onClick={() => setMinRating(minRating === stars ? 0 : stars)}
                  className={`w-full flex items-center justify-between px-2 py-1 rounded text-xs transition-colors ${
                    minRating === stars ? 'bg-amber-50 text-amber-900 font-bold' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${i < stars ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`}
                      />
                    ))}
                    <span className="text-slate-700 ml-1 font-medium">& Up</span>
                  </div>
                  {minRating === stars && <Check className="w-3.5 h-3.5 text-amber-600" />}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Toggles: In-stock & Discounts */}
          <div className="space-y-2 border-t border-slate-100 pt-4 text-xs">
            <label className="flex items-center gap-2 text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded border-slate-300 text-[#2563EB]"
              />
              <span>In-Stock Only</span>
            </label>
            <label className="flex items-center gap-2 text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={discountOnly}
                onChange={(e) => setDiscountOnly(e.target.checked)}
                className="rounded border-slate-300 text-[#2563EB]"
              />
              <span>Discounted Deals Only</span>
            </label>
          </div>

          {isMobileFilterOpen && (
            <button
              onClick={() => setIsMobileFilterOpen(false)}
              className="w-full py-3 bg-[#2563EB] text-white font-bold text-xs rounded-xl mt-4"
            >
              Apply Filters ({filteredProducts.length} Results)
            </button>
          )}
        </aside>

        {/* Product Grid Area */}
        <main className="lg:col-span-3">
          {/* Active Filters Pill Bar */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 mb-4 p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-xs text-slate-600">
              <span className="font-semibold text-slate-700">Active Filters:</span>

              {selectedCategory !== 'all' && (
                <span className="bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-800 flex items-center gap-1">
                  Category: {currentCategoryObj?.name || selectedCategory}
                  <button onClick={() => setSelectedCategory('all')}>
                    <X className="w-3 h-3 text-slate-400 hover:text-slate-600" />
                  </button>
                </span>
              )}

              {selectedSubcategory !== 'all' && (
                <span className="bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-800 flex items-center gap-1">
                  Sub: {selectedSubcategory}
                  <button onClick={() => setSelectedSubcategory('all')}>
                    <X className="w-3 h-3 text-slate-400 hover:text-slate-600" />
                  </button>
                </span>
              )}

              {selectedBrands.map((b) => (
                <span key={b} className="bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-800 flex items-center gap-1">
                  Brand: {b}
                  <button onClick={() => toggleBrand(b)}>
                    <X className="w-3 h-3 text-slate-400 hover:text-slate-600" />
                  </button>
                </span>
              ))}

              {discountOnly && (
                <span className="bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-800 flex items-center gap-1">
                  Discounted Deals
                  <button onClick={() => setDiscountOnly(false)}>
                    <X className="w-3 h-3 text-slate-400 hover:text-slate-600" />
                  </button>
                </span>
              )}

              <button
                onClick={clearAllFilters}
                className="text-[#2563EB] hover:underline font-bold text-xs ml-auto"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Product Listing */}
          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center bg-white rounded-2xl border border-slate-200 p-8 space-y-3">
              <Search className="w-12 h-12 mx-auto text-slate-300 stroke-1" />
              <h3 className="text-base font-bold text-slate-900">No matching products found</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Try loosening your filters, clearing the price range, or searching for other items.
              </p>
              <button
                onClick={clearAllFilters}
                className="px-4 py-2 bg-[#07162D] text-white text-xs font-semibold rounded-lg hover:bg-slate-800 transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => setActiveView('product_detail', { productId: product.id })}
                  className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row gap-4 items-center cursor-pointer"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-28 h-28 object-contain p-2 bg-slate-50 rounded-lg shrink-0"
                  />
                  <div className="flex-1 space-y-1 text-center sm:text-left">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
                      {product.brand} · {product.subcategory}
                    </span>
                    <h3 className="text-sm font-semibold text-slate-900 hover:text-[#2563EB] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2">{product.description}</p>
                    <div className="flex items-center gap-2 pt-1 text-xs">
                      <div className="flex items-center text-amber-400">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span className="font-bold text-slate-800 ml-1">{product.rating}</span>
                      </div>
                      <span className="text-slate-400">({product.reviewsCount} reviews)</span>
                      <span className="text-emerald-600 font-semibold text-[11px]">In Stock</span>
                    </div>
                  </div>
                  <div className="text-center sm:text-right shrink-0 space-y-2">
                    <p className="text-base font-extrabold text-[#07162D] tabular-nums">
                      {formatKES(product.discountedPrice ?? product.regularPrice)}
                    </p>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveView('product_detail', { productId: product.id });
                      }}
                      className="px-4 py-2 bg-[#07162D] hover:bg-[#0d2244] text-white text-xs font-semibold rounded-lg transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
