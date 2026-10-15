import React, { useState } from 'react';
import {
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  CheckCircle2,
  Heart,
  SlidersHorizontal,
  ShoppingCart,
  MessageCircle,
  Plus,
  Minus,
  Check,
  ChevronRight,
  MapPin,
  Clock,
  Sparkles,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import {
  formatKES,
  generateWhatsAppOrderUrl,
  DELIVERY_FEES,
} from '../utils/shopLogic';

export const ProductDetailView: React.FC = () => {
  const {
    products,
    viewPayload,
    addToCart,
    toggleWishlist,
    wishlistIds,
    toggleComparison,
    comparisonIds,
    setActiveView,
    settings,
    deliveryCounty,
    setDeliveryCounty,
  } = useShop();

  const product = products.find((p) => p.id === viewPayload.productId) || products[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    product?.colors?.[0]
  );
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product?.sizes?.[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  // New review form
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [localReviews, setLocalReviews] = useState([
    {
      id: 'rev-1',
      author: 'Erick Mutua',
      location: 'Nairobi',
      rating: 5,
      date: '3 days ago',
      comment: 'Super fast delivery in Nairobi. Original seal and warranty card was included in the box. Highly recommended!',
      verified: true,
    },
    {
      id: 'rev-2',
      author: 'Wanjiku Kamau',
      location: 'Nakuru',
      rating: 5,
      date: '1 week ago',
      comment: 'Everything works as described in the specs. Great customer support on WhatsApp when I had questions.',
      verified: true,
    },
  ]);

  if (!product) return null;

  const isWishlisted = wishlistIds.includes(product.id);
  const isCompared = comparisonIds.includes(product.id);
  const effectivePrice = product.discountedPrice ?? product.regularPrice;
  const hasDiscount = product.discountedPrice && product.discountedPrice < product.regularPrice;
  const discountPercent = hasDiscount
    ? Math.round(((product.regularPrice - product.discountedPrice!) / product.regularPrice) * 100)
    : 0;

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
    setActiveView('checkout');
  };

  const handleWhatsAppOrder = () => {
    const url = generateWhatsAppOrderUrl(
      product.name,
      effectivePrice,
      product.sku,
      settings.officialPhone,
      window.location.href
    );
    window.open(url, '_blank');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewComment.trim()) return;

    setLocalReviews([
      {
        id: `rev-${Date.now()}`,
        author: newReviewAuthor,
        location: 'Kenya',
        rating: newReviewRating,
        date: 'Just now',
        comment: newReviewComment,
        verified: true,
      },
      ...localReviews,
    ]);

    setNewReviewAuthor('');
    setNewReviewComment('');
    setIsReviewModalOpen(false);
  };

  const countyDeliveryFee = DELIVERY_FEES[deliveryCounty] ?? DELIVERY_FEES.nairobi;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
        <button onClick={() => setActiveView('home')} className="hover:text-slate-900">
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <button
          onClick={() => setActiveView('category', { categorySlug: product.category })}
          className="hover:text-slate-900 capitalize"
        >
          {product.category.replace('-', ' ')}
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Contiguous Purchase Module (PDP Split Layout) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Gallery (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="relative aspect-square w-full bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 flex items-center justify-center overflow-hidden">
            <img
              src={product.images[activeImageIndex] || product.images[0]}
              alt={product.name}
              className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-300"
            />
            {hasDiscount && (
              <span className="absolute top-4 left-4 bg-rose-600 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
                -{discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-20 h-20 rounded-xl border p-1 bg-white shrink-0 overflow-hidden transition-all ${
                    activeImageIndex === idx
                      ? 'border-[#2563EB] ring-2 ring-blue-500/20'
                      : 'border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Purchase Module (7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/90 shadow-sm space-y-6">
          <div>
            <div className="flex items-center justify-between gap-4 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                {product.brand} · SKU: {product.sku}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-2 rounded-full border border-slate-200 hover:bg-slate-50 transition-colors ${
                    isWishlisted ? 'text-rose-500' : 'text-slate-400'
                  }`}
                  title="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500' : ''}`} />
                </button>
                <button
                  onClick={() => toggleComparison(product.id)}
                  className={`p-2 rounded-full border border-slate-200 hover:bg-slate-50 transition-colors ${
                    isCompared ? 'text-[#2563EB]' : 'text-slate-400'
                  }`}
                  title="Compare"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
              {product.name}
            </h1>

            {/* Ratings & Stock info */}
            <div className="flex flex-wrap items-center gap-3 mt-3 text-xs">
              <div className="flex items-center text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                    }`}
                  />
                ))}
                <span className="ml-1.5 font-bold text-slate-800 tabular-nums">{product.rating}</span>
              </div>
              <span className="text-slate-400">·</span>
              <span className="text-slate-500 tabular-nums">{product.reviewsCount} verified reviews</span>
              <span className="text-slate-400">·</span>
              <span className="inline-flex items-center gap-1 text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">
                <CheckCircle2 className="w-3.5 h-3.5" /> In Stock ({product.stock} units ready)
              </span>
            </div>
          </div>

          {/* Pricing strip */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex items-baseline justify-between">
            <div>
              <p className="text-xs text-slate-500 font-medium">Price in Kenyan Shillings</p>
              <div className="flex items-baseline gap-3 mt-0.5">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#07162D] tabular-nums">
                  {formatKES(effectivePrice)}
                </span>
                {hasDiscount && (
                  <span className="text-sm text-slate-400 line-through tabular-nums">
                    {formatKES(product.regularPrice)}
                  </span>
                )}
              </div>
            </div>
            <div className="text-right">
              <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> VAT Inclusive
              </span>
              <p className="text-[11px] text-slate-500">M-Pesa STK Instant</p>
            </div>
          </div>

          {/* Description Prose */}
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {product.description}
          </p>

          {/* Variants: Colors */}
          {product.colors && product.colors.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-900 block">
                Select Color: <span className="font-normal text-slate-600">{selectedColor}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                      selectedColor === color
                        ? 'border-[#2563EB] bg-blue-50 text-[#2563EB]'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Variants: Sizes */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-900 block">
                Select Size / Storage: <span className="font-normal text-slate-600">{selectedSize}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                      selectedSize === sz
                        ? 'border-[#2563EB] bg-blue-50 text-[#2563EB]'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity & Action CTAs */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold text-slate-900">Quantity:</span>
              <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden bg-slate-50">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 hover:bg-slate-200 text-slate-600 transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 text-xs font-bold text-slate-800 tabular-nums">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 hover:bg-slate-200 text-slate-600 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                onClick={handleAddToCart}
                className={`py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 ${
                  justAdded
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#07162D] hover:bg-[#0d2244] text-white'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Shopping Cart</span>
                  </>
                )}
              </button>

              <button
                onClick={handleBuyNow}
                className="py-3.5 px-4 rounded-xl bg-[#2563EB] hover:bg-blue-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-500/20 active:scale-95"
              >
                <span>Instant Checkout</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Direct WhatsApp Order Button */}
            <button
              onClick={handleWhatsAppOrder}
              className="w-full py-3 px-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>Order via WhatsApp (Instant Sales Rep Assistance)</span>
            </button>
          </div>

          {/* Delivery & County Selector */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800 flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#2563EB]" /> Calculate Delivery to Your County
              </span>
              <span className="font-bold text-slate-900 tabular-nums">
                {countyDeliveryFee === 0 ? 'Free Delivery' : formatKES(countyDeliveryFee)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-slate-400" />
              <select
                aria-label="Delivery destination county"
                value={deliveryCounty}
                onChange={(e) => setDeliveryCounty(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 outline-none"
              >
                <option value="nairobi">Nairobi (Same-day dispatch - KES 250)</option>
                <option value="kiambu">Kiambu / Thika / Ruiru (KES 300)</option>
                <option value="nakuru">Nakuru / Naivasha (KES 450)</option>
                <option value="mombasa">Mombasa / Coast (KES 500)</option>
                <option value="kisumu">Kisumu (KES 550)</option>
                <option value="eldoret">Eldoret / Uasin Gishu (KES 550)</option>
                <option value="nyeri">Nyeri / Karatina (KES 400)</option>
                <option value="meru">Meru / Nanyuki / Embu (KES 460)</option>
                <option value="other">Other Counties (KES 600)</option>
              </select>
            </div>

            <p className="text-[11px] text-slate-500 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              Estimated arrival: 24 to 48 hours via secure registered courier.
            </p>
          </div>

          {/* Guarantee Badges */}
          <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
              <span>{product.warranty || 'Official Kenyan Warranty'}</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>7-Day Return & Replacement Policy</span>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Specifications Table */}
      {product.specifications && (
        <section className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
            Product Specifications & Technical Breakdown
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-xs">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="flex justify-between py-2 border-b border-slate-100">
                <span className="font-semibold text-slate-500">{key}</span>
                <span className="text-slate-900 font-medium text-right">{value}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Customer Reviews Section */}
      <section className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Customer Ratings & Reviews ({localReviews.length})
            </h2>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex text-amber-400">
                <Star className="w-4 h-4 fill-amber-400" />
                <span className="text-xs font-bold text-slate-800 ml-1">{product.rating} out of 5</span>
              </div>
              <span className="text-xs text-slate-400">· 100% Verified Purchases</span>
            </div>
          </div>

          <button
            onClick={() => setIsReviewModalOpen(true)}
            className="px-4 py-2 bg-[#07162D] hover:bg-slate-800 text-white rounded-lg text-xs font-semibold transition-colors"
          >
            Write a Review
          </button>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {localReviews.map((rev) => (
            <div key={rev.id} className="border-b border-slate-100 pb-4 space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900">{rev.author}</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.5 rounded">
                    Verified Buyer · {rev.location}
                  </span>
                </div>
                <span className="text-slate-400 text-[11px]">{rev.date}</span>
              </div>
              <div className="flex text-amber-400">
                {Array.from({ length: rev.rating }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <p className="text-slate-700 leading-relaxed">{rev.comment}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Write Review Modal */}
      {isReviewModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900">Write a Review</h3>
            <form onSubmit={handleReviewSubmit} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Kamau"
                  value={newReviewAuthor}
                  onChange={(e) => setNewReviewAuthor(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Rating</label>
                <select
                  value={newReviewRating}
                  onChange={(e) => setNewReviewRating(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs outline-none"
                >
                  <option value={5}>5 Stars - Outstanding</option>
                  <option value={4}>4 Stars - Very Good</option>
                  <option value={3}>3 Stars - Average</option>
                  <option value={2}>2 Stars - Below Average</option>
                  <option value={1}>1 Star - Poor</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Your Comments</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Share details of your experience with this item..."
                  value={newReviewComment}
                  onChange={(e) => setNewReviewComment(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsReviewModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#2563EB] text-white font-semibold rounded-lg hover:bg-blue-600"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Related Products Carousel / Grid */}
      {relatedProducts.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Related Products You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
