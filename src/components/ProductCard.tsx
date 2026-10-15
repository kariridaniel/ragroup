import React, { useState } from 'react';
import { Heart, ShoppingCart, Star, Check, Package } from 'lucide-react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';
import { formatKES } from '../utils/shopLogic';

interface ProductCardProps {
  product: Product;
  showCategoryBadge?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    addToCart,
    toggleWishlist,
    wishlistIds,
    setActiveView,
  } = useShop();

  const [imageError, setImageError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const isWishlisted = wishlistIds.includes(product.id);

  const effectivePrice = product.discountedPrice ?? product.regularPrice;
  const hasDiscount = product.discountedPrice && product.discountedPrice < product.regularPrice;
  const discountPercent = hasDiscount
    ? Math.round(((product.regularPrice - product.discountedPrice!) / product.regularPrice) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <div
      onClick={() => setActiveView('product_detail', { productId: product.id })}
      className="group relative bg-white rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden cursor-pointer p-3.5"
    >
      <div>
        {/* Media Container with badges */}
        <div className="relative aspect-[4/3] w-full bg-[#F8FAFC] rounded-xl overflow-hidden flex items-center justify-center">
          {!imageError && product.images[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              onError={() => setImageError(true)}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-slate-400 p-4">
              <Package className="w-10 h-10 text-slate-300 mb-1" />
              <span className="text-[11px] font-medium text-slate-400">{product.brand}</span>
            </div>
          )}

          {/* Discount Pill Badge */}
          {hasDiscount && (
            <div className="absolute top-2.5 left-2.5">
              <span className="bg-[#FF5722] text-white text-[11px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                -{discountPercent}%
              </span>
            </div>
          )}

          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/80 hover:bg-white text-slate-400 hover:text-[#FF5722] shadow-xs transition-colors"
            title="Wishlist"
          >
            <Heart
              className={`w-4 h-4 ${
                isWishlisted ? 'fill-[#FF5722] text-[#FF5722]' : 'text-slate-400'
              }`}
            />
          </button>
        </div>

        {/* Product Details */}
        <div className="pt-3 space-y-1">
          <h3 className="font-bold text-sm text-[#0B1E3F] leading-snug line-clamp-1 group-hover:text-[#FF5722] transition-colors">
            {product.name}
          </h3>

          {/* Star Rating */}
          <div className="flex items-center gap-1 text-xs">
            <div className="flex items-center text-[#FF9800]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="w-3.5 h-3.5 fill-[#FF9800] text-[#FF9800]"
                />
              ))}
            </div>
            <span className="text-[11px] text-slate-400 tabular-nums">
              ({product.reviewsCount})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 pt-1 pb-2">
            <span className="text-sm font-extrabold text-[#FF5722] tabular-nums">
              {formatKES(effectivePrice)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-slate-400 line-through tabular-nums">
                {formatKES(product.regularPrice)}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        className={`w-full py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-xs active:scale-98 ${
          justAdded
            ? 'bg-emerald-600 text-white'
            : 'bg-[#FF5722] hover:bg-[#e64a19] text-white'
        }`}
      >
        {justAdded ? (
          <>
            <Check className="w-4 h-4" />
            <span>Added!</span>
          </>
        ) : (
          <>
            <ShoppingCart className="w-4 h-4" />
            <span>Add to cart</span>
          </>
        )}
      </button>
    </div>
  );
};
