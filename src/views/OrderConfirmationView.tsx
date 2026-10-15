import React from 'react';
import {
  CheckCircle2,
  Printer,
  Truck,
  ArrowRight,
  ShieldCheck,
  Receipt,
  Phone,
  MapPin,
  Calendar,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { formatKES } from '../utils/shopLogic';

export const OrderConfirmationView: React.FC = () => {
  const { orders, viewPayload, setActiveView, settings } = useShop();

  const order = orders.find((o) => o.orderNumber === viewPayload.orderNumber) || orders[0];

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold">No recent order found</h2>
        <button
          onClick={() => setActiveView('home')}
          className="px-4 py-2 bg-[#07162D] text-white text-xs font-semibold rounded-lg"
        >
          Return Home
        </button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-8">
      {/* Success Hero Card */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-6 sm:p-8 text-center space-y-3 no-print">
        <div className="w-16 h-16 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-600/20">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900">
          Thank You! Order Confirmed
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
          We received your order <strong className="text-slate-900">{order.orderNumber}</strong>. A confirmation SMS & email have been dispatched.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
          <button
            onClick={() => setActiveView('order_tracking', { orderNumber: order.orderNumber })}
            className="px-5 py-2.5 bg-[#2563EB] hover:bg-blue-600 text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-1.5"
          >
            <Truck className="w-4 h-4" />
            <span>Track Order Timeline</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-5 py-2.5 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" />
            <span>Print Official Invoice</span>
          </button>
        </div>
      </div>

      {/* Printable Invoice Component */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
        {/* Invoice Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold text-[#07162D] tracking-tight">RA GROUP GENERAL SHOP</span>
            </div>
            <p className="text-xs text-slate-500">{settings.officialAddress}</p>
            <p className="text-xs text-slate-500">Phone: {settings.officialPhone}</p>
            <p className="text-xs text-slate-500">PIN / Tax ID: P051982736Z</p>
          </div>

          <div className="text-right">
            <span className="inline-block bg-blue-50 text-[#2563EB] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Official Tax Invoice
            </span>
            <p className="text-sm font-extrabold text-slate-900 mt-2">Order #{order.orderNumber}</p>
            <p className="text-xs text-slate-500">
              Date: {new Date(order.createdAt).toLocaleDateString('en-KE', { day: 'numeric', month: 'short', year: 'numeric' })}
            </p>
            {order.mpesaReceiptNumber && (
              <p className="text-xs font-bold text-emerald-700 mt-1">
                M-PESA Ref: {order.mpesaReceiptNumber}
              </p>
            )}
          </div>
        </div>

        {/* Customer & Shipping Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-slate-600 bg-slate-50 p-4 rounded-2xl">
          <div>
            <h4 className="font-bold text-slate-900 text-xs mb-1">Billed & Delivered To:</h4>
            <p className="font-semibold text-slate-800">{order.customer.name}</p>
            <p>{order.customer.phone}</p>
            <p>{order.customer.email}</p>
            <p className="mt-1">
              {order.customer.address}, {order.customer.town}, {order.customer.county.toUpperCase()}
            </p>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 text-xs mb-1">Payment & Delivery Status:</h4>
            <p>
              Payment Method:{' '}
              <strong className="text-slate-800 uppercase">{order.paymentMethod}</strong>
            </p>
            <p>
              Status:{' '}
              <span className="font-bold text-emerald-600 uppercase">
                {order.paymentStatus === 'confirmed' ? 'Paid / Confirmed' : 'Pending Verification'}
              </span>
            </p>
            <p>
              Delivery Method:{' '}
              <strong className="text-slate-800 capitalize">{order.deliveryMethod} Dispatch</strong>
            </p>
          </div>
        </div>

        {/* Itemized Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-bold uppercase text-[11px]">
                <th className="py-2.5">Item Description</th>
                <th className="py-2.5 text-center">Qty</th>
                <th className="py-2.5 text-right">Unit Price</th>
                <th className="py-2.5 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {order.items.map((item, idx) => (
                <tr key={idx}>
                  <td className="py-3 pr-2">
                    <p className="font-semibold text-slate-900">{item.productName}</p>
                    {(item.selectedColor || item.selectedSize) && (
                      <p className="text-[11px] text-slate-500">
                        {item.selectedColor && `Color: ${item.selectedColor} `}
                        {item.selectedSize && `Size: ${item.selectedSize}`}
                      </p>
                    )}
                  </td>
                  <td className="py-3 text-center tabular-nums font-semibold">{item.quantity}</td>
                  <td className="py-3 text-right tabular-nums">{formatKES(item.price)}</td>
                  <td className="py-3 text-right tabular-nums font-bold">
                    {formatKES(item.price * item.quantity)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-slate-200 text-slate-600">
                <td colSpan={3} className="pt-3 text-right">Subtotal</td>
                <td className="pt-3 text-right tabular-nums font-semibold">{formatKES(order.subtotal)}</td>
              </tr>
              {order.discount > 0 && (
                <tr className="text-emerald-700">
                  <td colSpan={3} className="py-1 text-right">Coupon Discount</td>
                  <td className="py-1 text-right tabular-nums font-semibold">-{formatKES(order.discount)}</td>
                </tr>
              )}
              <tr className="text-slate-600">
                <td colSpan={3} className="py-1 text-right">Delivery Charges</td>
                <td className="py-1 text-right tabular-nums font-semibold">
                  {order.deliveryFee === 0 ? 'FREE' : formatKES(order.deliveryFee)}
                </td>
              </tr>
              <tr className="border-t border-slate-200 text-sm font-extrabold text-slate-900">
                <td colSpan={3} className="pt-3 text-right">Grand Total Paid</td>
                <td className="pt-3 text-right tabular-nums text-base text-[#07162D]">{formatKES(order.total)}</td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="border-t border-slate-100 pt-4 text-center text-[11px] text-slate-500">
          <p>Thank you for choosing RA GROUP GENERAL SHOP Kenya!</p>
          <p>For inquiries, call {settings.officialPhone} or email {settings.officialEmail}</p>
        </div>
      </div>
    </div>
  );
};
