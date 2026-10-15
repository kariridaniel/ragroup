import React, { useState } from 'react';
import {
  Search,
  Truck,
  CheckCircle2,
  Clock,
  Package,
  MapPin,
  Calendar,
  AlertCircle,
  Phone,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { formatKES } from '../utils/shopLogic';

export const OrderTrackingView: React.FC = () => {
  const { orders, viewPayload, setActiveView, settings } = useShop();

  const [inputOrderNumber, setInputOrderNumber] = useState(
    viewPayload.orderNumber || (orders[0] ? orders[0].orderNumber : 'RA-78219')
  );
  const [searchedOrder, setSearchedOrder] = useState(
    orders.find((o) => o.orderNumber === (viewPayload.orderNumber || 'RA-78219')) || orders[0]
  );
  const [searchError, setSearchError] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = inputOrderNumber.trim().toUpperCase();
    const found = orders.find((o) => o.orderNumber.toUpperCase() === clean);
    if (found) {
      setSearchedOrder(found);
      setSearchError(false);
    } else {
      setSearchError(true);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Live Order Tracking</h1>
        <p className="text-xs text-slate-500 mt-1">
          Monitor your package transit status across Kenyan fulfillment centers in real-time
        </p>
      </div>

      {/* Order Search Form */}
      <form onSubmit={handleSearch} className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-xs flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <input
            type="text"
            required
            placeholder="Enter Order ID (e.g. RA-78219)"
            value={inputOrderNumber}
            onChange={(e) => {
              setInputOrderNumber(e.target.value);
              setSearchError(false);
            }}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-900 outline-none focus:border-[#2563EB]"
          />
        </div>
        <button
          type="submit"
          className="px-6 py-3 bg-[#07162D] hover:bg-[#0d2244] text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          <Search className="w-4 h-4" />
          <span>Track Package</span>
        </button>
      </form>

      {searchError && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
          <span>No order found with number "{inputOrderNumber}". Please verify and try again.</span>
        </div>
      )}

      {searchedOrder && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          {/* Header Status Card */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                Shipment Identifier
              </span>
              <h2 className="text-xl font-extrabold text-slate-900">{searchedOrder.orderNumber}</h2>
              <p className="text-xs text-slate-500">
                Destination: {searchedOrder.customer.town}, {searchedOrder.customer.county.toUpperCase()}
              </p>
            </div>

            <div className="text-right">
              <span className="inline-block bg-blue-100 text-blue-900 text-xs font-bold px-3 py-1 rounded-full uppercase">
                {searchedOrder.status.replace(/_/g, ' ')}
              </span>
              <p className="text-xs text-slate-500 mt-1 font-medium">
                Recipient: {searchedOrder.customer.name}
              </p>
            </div>
          </div>

          {/* Interactive Step-by-Step Progress Timeline */}
          <div className="space-y-6 py-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Courier Transit Steps
            </h3>

            <div className="relative pl-6 space-y-6 border-l-2 border-slate-200">
              {searchedOrder.trackingSteps.map((step, idx) => (
                <div key={idx} className="relative">
                  {/* Step circle node */}
                  <div
                    className={`absolute -left-[31px] top-0 w-6 h-6 rounded-full flex items-center justify-center text-white ${
                      step.completed
                        ? 'bg-emerald-600 shadow-md shadow-emerald-500/30'
                        : step.current
                        ? 'bg-[#2563EB] ring-4 ring-blue-100'
                        : 'bg-slate-300'
                    }`}
                  >
                    {step.completed ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <Clock className="w-3.5 h-3.5" />
                    )}
                  </div>

                  <div className="text-xs">
                    <p className={`font-bold ${step.completed || step.current ? 'text-slate-900' : 'text-slate-400'}`}>
                      {step.label}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{step.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Items In Transit */}
          <div className="border-t border-slate-100 pt-6 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Packages In This Consignment
            </h3>

            <div className="space-y-2">
              {searchedOrder.items.map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl text-xs">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.productImage}
                      alt={item.productName}
                      className="w-10 h-10 object-contain rounded bg-white border border-slate-200 p-1"
                    />
                    <div>
                      <p className="font-semibold text-slate-900">{item.productName}</p>
                      <p className="text-[11px] text-slate-500">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-bold text-slate-900 tabular-nums">
                    {formatKES(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Help Line */}
          <div className="p-4 bg-blue-50 border border-blue-200/80 rounded-2xl flex flex-wrap items-center justify-between gap-4 text-xs text-blue-900">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#2563EB]" />
              <span>Need courier assistance or delivery rescheduling?</span>
            </div>
            <a
              href={`https://wa.me/${settings.officialPhone.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-1.5 bg-[#2563EB] text-white font-bold rounded-lg hover:bg-blue-600 transition-colors"
            >
              Contact Dispatcher
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
