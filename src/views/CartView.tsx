import React, { useState } from 'react';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Truck,
  CheckCircle2,
  Bookmark,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { formatKES } from '../utils/shopLogic';

export const CartView: React.FC = () => {
  const {
    cart,
    savedForLater,
    updateCartQuantity,
    removeFromCart,
    saveForLater,
    moveToCart,
    clearCart,
    cartTotals,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    deliveryCounty,
    setDeliveryCounty,
    setActiveView,
  } = useShop();

  const [couponCode, setCouponCode] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    const res = applyCoupon(couponCode);
    setFeedback(res.message);
    if (res.success) setCouponCode('');
  };

  if (cart.length === 0 && savedForLater.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-16 h-16 bg-blue-50 text-[#2563EB] rounded-full flex items-center justify-center mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Your Shopping Cart is Empty</h1>
        <p className="text-xs text-slate-500">
          Discover thousands of items across 25 categories in Kenya.
        </p>
        <button
          onClick={() => setActiveView('shop')}
          className="px-6 py-3 bg-[#07162D] text-white font-bold text-xs rounded-xl hover:bg-slate-800 transition-colors"
        >
          Explore Catalog Now
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Shopping Cart</h1>
          <p className="text-xs text-slate-500 mt-1">
            Review your selected items and calculate shipping to your Kenyan town
          </p>
        </div>
        {cart.length > 0 && (
          <button
            onClick={clearCart}
            className="text-xs text-rose-600 hover:underline font-semibold"
          >
            Clear Cart
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Items List (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs divide-y divide-slate-100 overflow-hidden">
            {cart.map((item) => {
              const unitPrice = item.product.discountedPrice ?? item.product.regularPrice;
              return (
                <div key={item.productId} className="p-4 sm:p-6 flex gap-4">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 object-contain rounded-xl bg-slate-50 border p-2 shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
                        {item.product.brand} · {item.product.subcategory}
                      </span>
                      <h3 className="font-semibold text-xs sm:text-sm text-slate-900 line-clamp-2">
                        {item.product.name}
                      </h3>
                      {(item.selectedColor || item.selectedSize) && (
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          {item.selectedColor && `Color: ${item.selectedColor} `}
                          {item.selectedSize && `Size: ${item.selectedSize}`}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-2 border-t border-slate-100">
                      <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden bg-slate-50">
                        <button
                          onClick={() => updateCartQuantity(item.productId, item.quantity - 1)}
                          className="p-1.5 hover:bg-slate-200 text-slate-600"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 text-xs font-bold text-slate-900 tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.productId, item.quantity + 1)}
                          className="p-1.5 hover:bg-slate-200 text-slate-600"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-sm sm:text-base font-extrabold text-[#07162D] tabular-nums">
                          {formatKES(unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-4 mt-2 text-[11px] text-slate-500">
                      <button
                        onClick={() => saveForLater(item.productId)}
                        className="hover:text-[#2563EB] flex items-center gap-1"
                      >
                        <Bookmark className="w-3 h-3" /> Save for Later
                      </button>
                      <button
                        onClick={() => removeFromCart(item.productId)}
                        className="hover:text-rose-600 flex items-center gap-1"
                      >
                        <Trash2 className="w-3 h-3" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Saved for Later list */}
          {savedForLater.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <h3 className="font-bold text-sm text-slate-900">
                Saved for Later ({savedForLater.length})
              </h3>
              <div className="divide-y divide-slate-100">
                {savedForLater.map((item) => (
                  <div key={item.productId} className="py-3 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-12 h-12 object-contain bg-slate-50 border rounded p-1" />
                      <div>
                        <p className="font-semibold text-slate-900">{item.product.name}</p>
                        <p className="font-bold text-slate-800 tabular-nums">
                          {formatKES(item.product.discountedPrice ?? item.product.regularPrice)}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => moveToCart(item.productId)}
                      className="px-3 py-1.5 bg-[#2563EB] text-white rounded text-xs font-semibold hover:bg-blue-600"
                    >
                      Move to Cart
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Summary Card (5 cols) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-5 sticky top-24">
          <h2 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100">
            Order Summary
          </h2>

          {/* County Selector for Delivery Estimation */}
          <div className="space-y-1.5 text-xs">
            <label className="font-semibold text-slate-700 block">Estimate Delivery to County:</label>
            <select
              value={deliveryCounty}
              onChange={(e) => setDeliveryCounty(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none bg-white font-medium"
            >
              <option value="nairobi">Nairobi (KES 250)</option>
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

          {/* Coupon Code Input */}
          <div className="space-y-2">
            {appliedCoupon ? (
              <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg text-xs">
                <span className="font-semibold text-emerald-800">
                  Coupon: {appliedCoupon.code} (-{appliedCoupon.discountPercent}%)
                </span>
                <button onClick={removeCoupon} className="text-rose-600 hover:underline">
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Promo Code (e.g. RAGROUP10)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-xs uppercase outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-lg"
                >
                  Apply
                </button>
              </form>
            )}
            {feedback && <p className="text-[11px] text-slate-600">{feedback}</p>}
          </div>

          {/* Breakdown */}
          <div className="space-y-2 text-xs border-t border-slate-100 pt-3">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900 tabular-nums">
                {formatKES(cartTotals.subtotal)}
              </span>
            </div>

            {cartTotals.discountAmount > 0 && (
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>Discount</span>
                <span className="tabular-nums">-{formatKES(cartTotals.discountAmount)}</span>
              </div>
            )}

            <div className="flex justify-between text-slate-600">
              <span>Delivery Fee ({deliveryCounty.toUpperCase()})</span>
              <span className="font-semibold text-slate-900 tabular-nums">
                {cartTotals.deliveryFee === 0 ? (
                  <span className="text-emerald-600 font-bold uppercase">Free</span>
                ) : (
                  formatKES(cartTotals.deliveryFee)
                )}
              </span>
            </div>

            <div className="flex justify-between text-base font-extrabold text-[#07162D] border-t border-slate-200 pt-3">
              <span>Total Cost</span>
              <span className="text-lg tabular-nums">{formatKES(cartTotals.total)}</span>
            </div>
          </div>

          <button
            onClick={() => setActiveView('checkout')}
            className="w-full py-4 bg-[#2563EB] hover:bg-blue-600 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 active:scale-95"
          >
            <span>Proceed to Secure Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
