import React from 'react';
import { ShieldCheck, Truck, Users, Award, MapPin, Phone, Mail } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const AboutView: React.FC = () => {
  const { settings, setActiveView } = useShop();

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-12">
      {/* Hero */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
          About Our Enterprise
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          RA GROUP GENERAL SHOP
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          "Everything You Need, All in One Place."
        </p>
      </div>

      {/* Main Story Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white rounded-3xl border border-slate-200/90 p-8 shadow-xs">
        <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <h2 className="text-xl font-bold text-slate-900">Kenya's Modern Commercial Engine</h2>
          <p>
            Established to provide a seamless, secure, and modern digital shopping ecosystem, RA GROUP GENERAL SHOP brings together 25 retail and commercial categories under one unified platform.
          </p>
          <p>
            From the latest smartphones and cutting-edge home appliances to industrial generators, certified building cement, prime titled Kenyan real estate, and commercial vehicle fleet rentals, we deliver quality and trust right to your doorstep.
          </p>
          <div className="pt-2 flex items-center gap-3">
            <button
              onClick={() => setActiveView('shop')}
              className="px-5 py-2.5 bg-[#07162D] text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-colors"
            >
              Explore Products
            </button>
            <button
              onClick={() => setActiveView('contact')}
              className="px-5 py-2.5 bg-blue-50 text-[#2563EB] text-xs font-bold rounded-xl hover:bg-blue-100 transition-colors"
            >
              Contact Our Team
            </button>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden bg-slate-900 aspect-video relative">
          <img
            src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80"
            alt="Logistics & Warehousing"
            className="w-full h-full object-cover opacity-80"
          />
        </div>
      </div>

      {/* Core Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-2xl border border-slate-200 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-sm text-slate-900">Guaranteed Authenticity</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Every product in our store is backed by manufacturer warranties and certified supplier partnerships.
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-slate-200 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center">
            <Truck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-sm text-slate-900">47-County Logistics</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Fast, reliable distribution across all Kenyan counties from our central fulfillment hubs in Nairobi and Mombasa.
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-slate-200 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-sm text-slate-900">24/7 WhatsApp Support</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Direct access to dedicated human sales representatives for product guidance and custom commercial quotations.
          </p>
        </div>
      </div>
    </div>
  );
};
