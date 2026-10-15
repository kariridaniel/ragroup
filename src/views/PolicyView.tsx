import React from 'react';
import { ShieldCheck, Truck, RotateCcw, FileText } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const PolicyView: React.FC = () => {
  const { viewPayload } = useShop();
  const type = viewPayload.filterType || 'shipping';

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
      {type === 'shipping' && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-6 text-xs text-slate-700 leading-relaxed">
          <div className="flex items-center gap-2 text-[#2563EB]">
            <Truck className="w-6 h-6" />
            <h1 className="text-xl font-bold text-slate-900">Nationwide Shipping & Delivery Policy</h1>
          </div>

          <div className="space-y-4">
            <h2 className="text-sm font-bold text-slate-900">1. Coverage Across Kenya</h2>
            <p>
              RA GROUP GENERAL SHOP delivers to every postal and residential address in all 47 counties of Kenya. We maintain regional transit centers in Nairobi, Mombasa, Kisumu, Nakuru, Eldoret, Nyeri, and Meru.
            </p>

            <h2 className="text-sm font-bold text-slate-900">2. Delivery Rates & Free Threshold</h2>
            <p>
              Orders of KES 25,000 and above qualify for <strong>100% Free Nationwide Delivery</strong>. For orders below this threshold, standard courier fees are:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Nairobi County: KES 250 (Same-day dispatch available)</li>
              <li>Kiambu, Thika, Ruiru: KES 300</li>
              <li>Nakuru & Naivasha: KES 450</li>
              <li>Mombasa & Coast: KES 500</li>
              <li>Kisumu & Eldoret: KES 550</li>
              <li>Nyeri, Karatina, Embu, Meru: KES 400 - 460</li>
              <li>All Other Counties: KES 600</li>
            </ul>

            <h2 className="text-sm font-bold text-slate-900">3. Live Courier Tracking</h2>
            <p>
              Upon dispatch from our fulfillment centers, customers receive an SMS with their unique RA Tracking ID (e.g. RA-78219) enabling real-time status tracking on our portal.
            </p>
          </div>
        </div>
      )}

      {type === 'returns' && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-6 text-xs text-slate-700 leading-relaxed">
          <div className="flex items-center gap-2 text-emerald-600">
            <RotateCcw className="w-6 h-6" />
            <h1 className="text-xl font-bold text-slate-900">7-Day Free Return & Refund Policy</h1>
          </div>

          <div className="space-y-4">
            <h2 className="text-sm font-bold text-slate-900">1. Return Eligibility</h2>
            <p>
              Items may be returned within 7 days of delivery if damaged in transit, defective out of the box, or incorrect from what was ordered. Items must retain original packaging, manuals, accessories, and warranty documentation.
            </p>

            <h2 className="text-sm font-bold text-slate-900">2. Instant M-Pesa / Bank Refunds</h2>
            <p>
              Once a returned item is received and inspected at our Nairobi hub, refunds are credited back to the original Safaricom M-Pesa number or bank account within 24 hours.
            </p>
          </div>
        </div>
      )}

      {(type === 'privacy' || type === 'terms') && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-6 text-xs text-slate-700 leading-relaxed">
          <div className="flex items-center gap-2 text-[#07162D]">
            <ShieldCheck className="w-6 h-6" />
            <h1 className="text-xl font-bold text-slate-900">
              {type === 'privacy' ? 'Data Protection & Privacy Policy' : 'Terms & Conditions'}
            </h1>
          </div>

          <div className="space-y-4">
            <p>
              In compliance with the Kenya Data Protection Act 2019, RA GROUP GENERAL SHOP ensures customer details, phone numbers, and delivery addresses are encrypted and strictly utilized for order fulfillment and logistics communications.
            </p>
            <p>
              Payment data processed via Safaricom Lipa na M-Pesa Daraja APIs complies with strict financial industry standards. No customer PINs or banking credentials are ever stored on our servers.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
