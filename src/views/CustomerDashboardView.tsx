import React, { useState } from 'react';
import {
  User,
  ShoppingBag,
  Heart,
  MapPin,
  Clock,
  ShieldCheck,
  ChevronRight,
  Trash2,
  ShoppingCart,
  Phone,
  Mail,
  CheckCircle2,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { formatKES } from '../utils/shopLogic';

export const CustomerDashboardView: React.FC = () => {
  const {
    currentUser,
    orders,
    wishlistIds,
    toggleWishlist,
    products,
    addToCart,
    setActiveView,
    viewPayload,
  } = useShop();

  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist' | 'profile' | 'addresses'>(
    (viewPayload.filterType as any) || 'orders'
  );

  const customerOrders = orders.filter((o) =>
    currentUser ? o.customer.email.toLowerCase() === currentUser.email.toLowerCase() : true
  );

  const wishlistedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Header Profile Banner */}
      <div className="bg-[#07162D] rounded-3xl p-6 sm:p-8 text-white flex flex-wrap items-center justify-between gap-6 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#2563EB] to-[#FACC15] p-0.5 flex items-center justify-center">
            <div className="w-full h-full bg-[#07162D] rounded-[14px] flex items-center justify-center text-xl font-extrabold text-white">
              {currentUser?.name ? currentUser.name.charAt(0) : 'U'}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold">{currentUser?.name || 'Customer Account'}</h1>
              <span className="text-[10px] font-bold bg-blue-500/30 text-blue-300 border border-blue-400/30 px-2 py-0.5 rounded uppercase">
                Verified Buyer
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1 flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              <span>{currentUser?.email || 'customer@ragroup.co.ke'}</span>
              <span>·</span>
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              <span>{currentUser?.phone || '+254 712 345 678'}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveView('shop')}
            className="px-4 py-2 bg-white text-[#07162D] text-xs font-bold rounded-xl hover:bg-slate-100 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 gap-6 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-3 flex items-center gap-1.5 transition-colors border-b-2 ${
            activeTab === 'orders'
              ? 'border-[#2563EB] text-[#2563EB]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>My Orders ({customerOrders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('wishlist')}
          className={`pb-3 flex items-center gap-1.5 transition-colors border-b-2 ${
            activeTab === 'wishlist'
              ? 'border-[#2563EB] text-[#2563EB]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Heart className="w-4 h-4" />
          <span>Wishlist ({wishlistedProducts.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('addresses')}
          className={`pb-3 flex items-center gap-1.5 transition-colors border-b-2 ${
            activeTab === 'addresses'
              ? 'border-[#2563EB] text-[#2563EB]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>Delivery Addresses</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`pb-3 flex items-center gap-1.5 transition-colors border-b-2 ${
            activeTab === 'profile'
              ? 'border-[#2563EB] text-[#2563EB]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Account Settings</span>
        </button>
      </div>

      {/* Tab: Orders */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {customerOrders.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
              <ShoppingBag className="w-12 h-12 mx-auto text-slate-300 stroke-1" />
              <p className="text-sm font-bold text-slate-800">You haven't placed any orders yet</p>
              <button
                onClick={() => setActiveView('shop')}
                className="px-4 py-2 bg-[#07162D] text-white text-xs font-semibold rounded-lg"
              >
                Browse Catalog
              </button>
            </div>
          ) : (
            customerOrders.map((ord) => (
              <div
                key={ord.id}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-slate-100 text-xs">
                  <div>
                    <span className="font-extrabold text-sm text-slate-900">{ord.orderNumber}</span>
                    <p className="text-slate-400 text-[11px]">
                      Placed on {new Date(ord.createdAt).toLocaleDateString('en-KE', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="bg-blue-50 text-blue-700 font-bold px-2.5 py-1 rounded uppercase text-[10px]">
                      {ord.status.replace(/_/g, ' ')}
                    </span>
                    <button
                      onClick={() => setActiveView('order_tracking', { orderNumber: ord.orderNumber })}
                      className="px-3 py-1.5 bg-[#2563EB] hover:bg-blue-600 text-white font-semibold rounded-lg text-xs flex items-center gap-1"
                    >
                      <span>Track Shipment</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  {ord.items.map((item, i) => (
                    <div key={i} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.productImage}
                          alt={item.productName}
                          className="w-10 h-10 object-contain rounded bg-slate-50 border p-1"
                        />
                        <div>
                          <p className="font-semibold text-slate-900">{item.productName}</p>
                          <p className="text-slate-500 text-[11px]">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <span className="font-bold text-slate-900 tabular-nums">
                        {formatKES(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs font-bold text-slate-900">
                  <span className="text-slate-500 font-normal">
                    Payment Method: <strong className="text-slate-800 uppercase">{ord.paymentMethod}</strong>
                    {ord.mpesaReceiptNumber && ` (${ord.mpesaReceiptNumber})`}
                  </span>
                  <span>Total: {formatKES(ord.total)}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab: Wishlist */}
      {activeTab === 'wishlist' && (
        <div>
          {wishlistedProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
              <Heart className="w-12 h-12 mx-auto text-slate-300 stroke-1" />
              <p className="text-sm font-bold text-slate-800">Your wishlist is currently empty</p>
              <button
                onClick={() => setActiveView('shop')}
                className="px-4 py-2 bg-[#07162D] text-white text-xs font-semibold rounded-lg"
              >
                Explore Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {wishlistedProducts.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-xl border border-slate-200 p-4 space-y-3 shadow-xs flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <img src={p.images[0]} alt={p.name} className="w-full h-36 object-contain bg-slate-50 p-2 rounded-lg" />
                    <p className="text-xs font-bold text-slate-900 line-clamp-1">{p.name}</p>
                    <p className="text-sm font-extrabold text-[#07162D] tabular-nums">
                      {formatKES(p.discountedPrice ?? p.regularPrice)}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => addToCart(p, 1)}
                      className="flex-1 py-1.5 bg-[#2563EB] hover:bg-blue-600 text-white rounded text-xs font-semibold flex items-center justify-center gap-1"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" /> Move to Cart
                    </button>
                    <button
                      onClick={() => toggleWishlist(p.id)}
                      className="p-1.5 border border-slate-200 text-rose-500 rounded hover:bg-rose-50"
                      title="Remove from wishlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab: Addresses */}
      {activeTab === 'addresses' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border-2 border-[#2563EB] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#2563EB] uppercase">Default Shipping Address</span>
              <span className="text-[10px] bg-blue-100 text-blue-900 font-bold px-2 py-0.5 rounded">Primary</span>
            </div>
            <p className="text-xs font-bold text-slate-900">{currentUser?.name}</p>
            <p className="text-xs text-slate-600">
              {currentUser?.address || 'Woodvale Grove, Rhapta Road, Building 3, Apt 4B'}
            </p>
            <p className="text-xs text-slate-600">
              {currentUser?.town || 'Westlands'}, {currentUser?.county || 'Nairobi'}, Kenya
            </p>
            <p className="text-xs text-slate-600">Phone: {currentUser?.phone || '+254 712 345 678'}</p>
          </div>
        </div>
      )}

      {/* Tab: Profile Settings */}
      {activeTab === 'profile' && (
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/90 shadow-xs max-w-xl space-y-4 text-xs">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
            Personal Information
          </h3>
          <div className="space-y-3">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Full Name</label>
              <input
                type="text"
                defaultValue={currentUser?.name}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Email Address</label>
              <input
                type="email"
                defaultValue={currentUser?.email}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none bg-slate-50"
                disabled
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Phone Number</label>
              <input
                type="tel"
                defaultValue={currentUser?.phone}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
              />
            </div>
            <button className="px-4 py-2 bg-[#2563EB] text-white font-semibold rounded-lg hover:bg-blue-600">
              Save Profile Changes
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
