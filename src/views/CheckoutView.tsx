import React, { useState } from 'react';
import {
  ShieldCheck,
  CreditCard,
  Truck,
  MapPin,
  Lock,
  ArrowRight,
  CheckCircle2,
  Phone,
  AlertCircle,
  Building,
  Banknote,
  Sparkles,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import {
  formatKES,
  validateMpesaPhone,
  DELIVERY_FEES,
} from '../utils/shopLogic';

export const CheckoutView: React.FC = () => {
  const {
    cart,
    cartTotals,
    deliveryCounty,
    setDeliveryCounty,
    deliveryMethod,
    setDeliveryMethod,
    placeOrder,
    setActiveView,
    currentUser,
  } = useShop();

  // Form State
  const [customerName, setCustomerName] = useState(currentUser?.name || 'Daniel Kariuki');
  const [customerEmail, setCustomerEmail] = useState(currentUser?.email || 'daniel.kariuki@gmail.com');
  const [customerPhone, setCustomerPhone] = useState(currentUser?.phone || '0712345678');
  const [town, setTown] = useState(currentUser?.town || 'Westlands');
  const [address, setAddress] = useState(currentUser?.address || 'Woodvale Grove, Rhapta Road, Apt 4B');
  const [notes, setNotes] = useState('');

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState<'mpesa' | 'card' | 'bank' | 'cod'>('mpesa');
  const [mpesaPhone, setMpesaPhone] = useState(currentUser?.phone || '0712345678');
  const [mpesaError, setMpesaError] = useState<string | null>(null);

  // Card Inputs
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('123');

  // M-Pesa STK Push Simulation Modal State
  const [isStkProcessing, setIsStkProcessing] = useState(false);
  const [stkStatus, setStkStatus] = useState<'sending' | 'prompting' | 'confirmed'>('sending');

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-16 h-16 bg-blue-50 text-[#2563EB] rounded-full flex items-center justify-center mx-auto">
          <Truck className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Your shopping cart is empty</h2>
        <p className="text-xs text-slate-500">
          Please add items to your cart before proceeding to checkout.
        </p>
        <button
          onClick={() => setActiveView('shop')}
          className="px-6 py-2.5 bg-[#07162D] text-white text-xs font-semibold rounded-xl hover:bg-slate-800 transition-colors"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (paymentMethod === 'mpesa') {
      const validation = validateMpesaPhone(mpesaPhone);
      if (!validation.valid) {
        setMpesaError(validation.error || 'Invalid phone number');
        return;
      }
      setMpesaError(null);

      // Trigger M-Pesa STK Push Simulation Workflow
      setIsStkProcessing(true);
      setStkStatus('sending');

      // STK Push dispatched to Safaricom Daraja API Gateway
      setTimeout(() => {
        setStkStatus('prompting');

        // Customer enters PIN on phone
        setTimeout(() => {
          setStkStatus('confirmed');

          setTimeout(() => {
            const confirmedOrder = placeOrder({
              customer: {
                name: customerName,
                email: customerEmail,
                phone: customerPhone,
                county: deliveryCounty,
                town,
                address,
                notes,
              },
              paymentMethod: 'mpesa',
              mpesaPhone: validation.normalized,
            });

            setIsStkProcessing(false);
            setActiveView('order_confirmation', { orderNumber: confirmedOrder.orderNumber });
          }, 1200);
        }, 2200);
      }, 1500);
    } else {
      // Card, Bank, or COD
      const confirmedOrder = placeOrder({
        customer: {
          name: customerName,
          email: customerEmail,
          phone: customerPhone,
          county: deliveryCounty,
          town,
          address,
          notes,
        },
        paymentMethod,
      });

      setActiveView('order_confirmation', { orderNumber: confirmedOrder.orderNumber });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Secure Checkout</h1>
        <p className="text-xs text-slate-500 mt-1">
          Complete your order with instant Safaricom M-Pesa or Card payment
        </p>
      </div>

      <form onSubmit={handleCompleteOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form Steps (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1: Customer Contact */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <span className="w-6 h-6 rounded-full bg-[#07162D] text-white flex items-center justify-center text-xs font-bold">
                1
              </span>
              <h2 className="text-sm font-bold text-slate-900">Contact Information</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:border-[#2563EB]"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:border-[#2563EB]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-semibold text-slate-700 block mb-1">
                  Kenyan Mobile Number (for Order Updates & Courier SMS) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="07XX XXX XXX or 01XX XXX XXX"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:border-[#2563EB]"
                />
              </div>
            </div>
          </div>

          {/* Step 2: Shipping Destination */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <span className="w-6 h-6 rounded-full bg-[#07162D] text-white flex items-center justify-center text-xs font-bold">
                2
              </span>
              <h2 className="text-sm font-bold text-slate-900">Delivery Address in Kenya</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">County *</label>
                <select
                  value={deliveryCounty}
                  onChange={(e) => setDeliveryCounty(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:border-[#2563EB] bg-white font-medium"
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

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Town / Suburb *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Westlands, Kilimani, Nyali, Milimani"
                  value={town}
                  onChange={(e) => setTown(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:border-[#2563EB]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-semibold text-slate-700 block mb-1">
                  Street, Estate, Building & House / Door Number *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Woodvale Grove, Rhapta Road, Building 3, Apt 4B"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:border-[#2563EB]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-semibold text-slate-700 block mb-1">
                  Delivery Notes / Landmarks (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Near total petrol station, gate with black pillars"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:border-[#2563EB]"
                />
              </div>
            </div>
          </div>

          {/* Step 3: Delivery Speed */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <span className="w-6 h-6 rounded-full bg-[#07162D] text-white flex items-center justify-center text-xs font-bold">
                3
              </span>
              <h2 className="text-sm font-bold text-slate-900">Choose Delivery Speed</h2>
            </div>

            <div className="space-y-2 text-xs">
              <label
                onClick={() => setDeliveryMethod('standard')}
                className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all ${
                  deliveryMethod === 'standard'
                    ? 'border-[#2563EB] bg-blue-50/50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="deliveryMethod"
                    checked={deliveryMethod === 'standard'}
                    onChange={() => setDeliveryMethod('standard')}
                    className="text-[#2563EB]"
                  />
                  <div>
                    <p className="font-bold text-slate-900">Standard Registered Courier (1 - 2 Days)</p>
                    <p className="text-[11px] text-slate-500">Delivered directly to your door or office</p>
                  </div>
                </div>
                <span className="font-bold text-slate-900 tabular-nums">
                  {cartTotals.deliveryFee === 0 ? 'FREE' : formatKES(cartTotals.deliveryFee)}
                </span>
              </label>

              <label
                onClick={() => setDeliveryMethod('express')}
                className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all ${
                  deliveryMethod === 'express'
                    ? 'border-[#2563EB] bg-blue-50/50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="deliveryMethod"
                    checked={deliveryMethod === 'express'}
                    onChange={() => setDeliveryMethod('express')}
                    className="text-[#2563EB]"
                  />
                  <div>
                    <p className="font-bold text-slate-900 flex items-center gap-1.5">
                      <span>Express Same-Day Dispatch (Nairobi & Kiambu Only)</span>
                      <span className="bg-amber-100 text-amber-900 text-[10px] font-bold px-1.5 py-0.2 rounded">Fast</span>
                    </p>
                    <p className="text-[11px] text-slate-500">Order by 2:00 PM for same afternoon delivery</p>
                  </div>
                </div>
                <span className="font-bold text-slate-900 tabular-nums">
                  {cartTotals.deliveryFee === 0 ? 'FREE' : formatKES(cartTotals.deliveryFee + 150)}
                </span>
              </label>
            </div>
          </div>

          {/* Step 4: Payment Method */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <span className="w-6 h-6 rounded-full bg-[#07162D] text-white flex items-center justify-center text-xs font-bold">
                4
              </span>
              <h2 className="text-sm font-bold text-slate-900">Payment Option</h2>
            </div>

            <div className="space-y-3">
              {/* M-Pesa Option */}
              <div
                onClick={() => setPaymentMethod('mpesa')}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  paymentMethod === 'mpesa'
                    ? 'border-emerald-600 bg-emerald-50/50 ring-1 ring-emerald-500'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="paymentOption"
                      checked={paymentMethod === 'mpesa'}
                      onChange={() => setPaymentMethod('mpesa')}
                      className="text-emerald-600"
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-900 flex items-center gap-2">
                        <span>Lipa na M-PESA Online (STK Push)</span>
                        <span className="bg-emerald-600 text-white font-extrabold text-[9px] px-2 py-0.5 rounded uppercase">
                          Instant
                        </span>
                      </p>
                      <p className="text-[11px] text-slate-500">Enter your PIN on your phone to complete order</p>
                    </div>
                  </div>
                </div>

                {paymentMethod === 'mpesa' && (
                  <div className="mt-3 pt-3 border-t border-emerald-200/60 space-y-2">
                    <label className="text-xs font-semibold text-slate-700 block">
                      Safaricom Mobile Number for STK Push:
                    </label>
                    <div className="flex items-center gap-2 max-w-sm">
                      <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-2 rounded-lg border border-slate-300">
                        +254
                      </span>
                      <input
                        type="tel"
                        placeholder="0712 345 678 or 0110 123 456"
                        value={mpesaPhone}
                        onChange={(e) => {
                          setMpesaPhone(e.target.value);
                          setMpesaError(null);
                        }}
                        className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-xs font-bold outline-none focus:border-emerald-600"
                      />
                    </div>
                    {mpesaError && (
                      <p className="text-[11px] text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{mpesaError}</span>
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Credit/Debit Card Option */}
              <div
                onClick={() => setPaymentMethod('card')}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  paymentMethod === 'card'
                    ? 'border-[#2563EB] bg-blue-50/50 ring-1 ring-blue-500'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="paymentOption"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="text-[#2563EB]"
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-900">Credit / Debit Card</p>
                      <p className="text-[11px] text-slate-500">Visa, Mastercard, American Express</p>
                    </div>
                  </div>
                </div>

                {paymentMethod === 'card' && (
                  <div className="mt-3 pt-3 border-t border-blue-200/60 grid grid-cols-2 gap-3 text-xs">
                    <div className="col-span-2">
                      <label className="font-semibold text-slate-700 block mb-1">Card Number</label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">Expiry Date</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">CVV</label>
                      <input
                        type="password"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Cash On Delivery */}
              <div
                onClick={() => setPaymentMethod('cod')}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  paymentMethod === 'cod'
                    ? 'border-amber-500 bg-amber-50/50 ring-1 ring-amber-500'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentOption"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="text-amber-500"
                  />
                  <div>
                    <p className="text-xs font-bold text-slate-900">Cash on Delivery (COD)</p>
                    <p className="text-[11px] text-slate-500">Pay cash or M-Pesa to courier rider upon inspection</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Order Summary (5 cols) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-5 sticky top-24">
          <h2 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100">
            Order Summary ({cart.reduce((s, i) => s + i.quantity, 0)} Items)
          </h2>

          <div className="max-h-60 overflow-y-auto space-y-3 pr-1 divide-y divide-slate-100">
            {cart.map((item) => (
              <div key={`${item.productId}-${item.selectedColor}`} className="pt-2 flex gap-3 text-xs">
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-12 h-12 object-contain rounded bg-slate-50 border border-slate-100 p-1 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-slate-900 truncate">{item.product.name}</h4>
                  <p className="text-[11px] text-slate-500">Qty: {item.quantity}</p>
                </div>
                <div className="text-right font-bold text-slate-900 tabular-nums">
                  {formatKES((item.product.discountedPrice ?? item.product.regularPrice) * item.quantity)}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-xs border-t border-slate-100 pt-3">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900 tabular-nums">
                {formatKES(cartTotals.subtotal)}
              </span>
            </div>

            {cartTotals.discountAmount > 0 && (
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>Discount Applied</span>
                <span className="tabular-nums">-{formatKES(cartTotals.discountAmount)}</span>
              </div>
            )}

            <div className="flex justify-between text-slate-600">
              <span>Delivery Fee ({deliveryCounty.toUpperCase()})</span>
              <span className="font-semibold text-slate-900 tabular-nums">
                {cartTotals.deliveryFee === 0 ? (
                  <span className="text-emerald-600 uppercase font-bold">Free</span>
                ) : (
                  formatKES(cartTotals.deliveryFee)
                )}
              </span>
            </div>

            <div className="flex justify-between text-base font-extrabold text-[#07162D] border-t border-slate-200 pt-3">
              <span>Total Payable</span>
              <span className="text-lg tabular-nums">{formatKES(cartTotals.total)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-[#2563EB] hover:bg-blue-600 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 active:scale-95"
          >
            <Lock className="w-4 h-4" />
            <span>Pay {formatKES(cartTotals.total)} & Place Order</span>
          </button>

          <p className="text-[10px] text-center text-slate-400 flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            256-Bit SSL Encrypted Safaricom Daraja & Banking Gateway
          </p>
        </div>
      </form>

      {/* STK Push Simulation Interactive Modal */}
      {isStkProcessing && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-6 text-center space-y-4 border border-slate-200 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-500 flex items-center justify-center mx-auto text-emerald-600">
              <Phone className="w-8 h-8 animate-bounce" />
            </div>

            <h3 className="text-base font-bold text-slate-900">
              {stkStatus === 'sending' && 'Connecting to Safaricom Daraja...'}
              {stkStatus === 'prompting' && 'STK Push Sent to Your Phone!'}
              {stkStatus === 'confirmed' && 'Payment Verified Successfully!'}
            </h3>

            <div className="bg-slate-50 p-3 rounded-xl text-xs text-slate-600 space-y-1">
              <p>
                Amount: <strong className="text-slate-900">{formatKES(cartTotals.total)}</strong>
              </p>
              <p>
                Paybill / Merchant: <strong>RA GROUP GENERAL SHOP</strong>
              </p>
              <p>
                Phone: <strong>+254 {mpesaPhone.replace(/^0/, '')}</strong>
              </p>
            </div>

            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 font-medium">
              {stkStatus === 'sending' && 'Initializing encrypted transaction handshake...'}
              {stkStatus === 'prompting' && 'Please check your phone screen and enter your M-Pesa PIN.'}
              {stkStatus === 'confirmed' && 'Safaricom confirmed transaction! Generating invoice...'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
