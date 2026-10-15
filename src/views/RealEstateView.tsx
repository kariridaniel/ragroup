import React, { useState } from 'react';
import {
  Building2,
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Phone,
  CheckCircle2,
  Send,
  Calendar,
  Sparkles,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { formatKES, generateWhatsAppInquiryUrl } from '../utils/shopLogic';

export const RealEstateView: React.FC = () => {
  const { properties, submitInquiry, settings } = useShop();

  const [filterType, setFilterType] = useState<string>('all');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryDate, setInquiryDate] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const filteredProperties = properties.filter((p) => {
    if (filterType === 'all') return true;
    return p.type === filterType;
  });

  const activeProperty = properties.find((p) => p.id === selectedPropertyId);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProperty) return;

    submitInquiry({
      type: 'property',
      targetId: activeProperty.id,
      targetTitle: activeProperty.title,
      customerName: inquiryName,
      customerPhone: inquiryPhone,
      requestedDate: inquiryDate,
      message: inquiryMessage || 'Requesting viewing and title deed inspection.',
    });

    setSubmittedSuccess(true);
    setTimeout(() => {
      setSubmittedSuccess(false);
      setSelectedPropertyId(null);
      setInquiryName('');
      setInquiryPhone('');
      setInquiryMessage('');
    }, 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Real Estate Banner */}
      <div className="bg-[#07162D] rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden shadow-xl">
        <div className="relative z-10 max-w-2xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#FACC15] flex items-center gap-1.5">
            <Building2 className="w-4 h-4" /> Category 22 · RA Group Properties
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Prime Kenyan Real Estate, Land & Residential Properties
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Browse verified titled parcels, residential luxury homes in Karen and Kilimani, and strategic development land in Kiambu, Nakuru, and the Kenyan coast.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'all', label: 'All Property Listings' },
          { id: 'land', label: 'Land & Plots for Sale' },
          { id: 'house_sale', label: 'Houses for Sale' },
          { id: 'house_rent', label: 'Houses & Penthouses for Rent' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilterType(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              filterType === tab.id
                ? 'bg-[#2563EB] text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Listings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProperties.map((prop) => (
          <div
            key={prop.id}
            className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-all"
          >
            <div>
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={prop.images[0]}
                  alt={prop.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 bg-[#07162D]/90 text-white font-bold text-[10px] px-2.5 py-1 rounded-md uppercase tracking-wider backdrop-blur-xs">
                  {prop.type.replace('_', ' ')}
                </span>
                <span className="absolute bottom-3 right-3 bg-white/95 text-[#07162D] font-extrabold text-sm px-3 py-1 rounded-lg shadow tabular-nums">
                  {formatKES(prop.price)} {prop.type === 'house_rent' && '/ month'}
                </span>
              </div>

              <div className="p-5 space-y-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                  <span>{prop.location}, {prop.county}</span>
                </div>

                <h3 className="font-bold text-sm text-slate-900 leading-snug line-clamp-2">
                  {prop.title}
                </h3>

                <p className="text-xs text-slate-600 line-clamp-2">{prop.description}</p>

                {/* Features strip */}
                <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-700 border-t border-slate-100">
                  {prop.bedrooms && (
                    <span className="flex items-center gap-1">
                      <Bed className="w-3.5 h-3.5 text-slate-400" /> {prop.bedrooms} Beds
                    </span>
                  )}
                  {prop.bathrooms && (
                    <span className="flex items-center gap-1">
                      <Bath className="w-3.5 h-3.5 text-slate-400" /> {prop.bathrooms} Baths
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Maximize2 className="w-3.5 h-3.5 text-slate-400" /> {prop.size}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-5 pt-0 grid grid-cols-2 gap-2">
              <button
                onClick={() => setSelectedPropertyId(prop.id)}
                className="py-2.5 bg-[#07162D] hover:bg-[#0d2244] text-white text-xs font-semibold rounded-xl transition-colors text-center"
              >
                Schedule Viewing
              </button>

              <a
                href={generateWhatsAppInquiryUrl(prop.title, 'Property', prop.id, settings.officialPhone)}
                target="_blank"
                rel="noreferrer"
                className="py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-semibold rounded-xl transition-colors text-center flex items-center justify-center gap-1"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-600" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Inquiry Modal */}
      {selectedPropertyId && activeProperty && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 space-y-4 border border-slate-200">
            <h3 className="text-base font-bold text-slate-900">
              Schedule Property Inspection / Viewing
            </h3>
            <p className="text-xs text-slate-500">
              Listing: <strong>{activeProperty.title}</strong> ({activeProperty.location})
            </p>

            {submittedSuccess ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-2 text-emerald-800 text-xs font-semibold">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <p>Viewing request received! Our RA Group property consultant will call you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-3 text-xs">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Daniel Kariuki"
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Phone Number (Safaricom / Airtel)
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="07XX XXX XXX"
                    value={inquiryPhone}
                    onChange={(e) => setInquiryPhone(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Preferred Viewing Date
                  </label>
                  <input
                    type="date"
                    required
                    value={inquiryDate}
                    onChange={(e) => setInquiryDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Notes / Questions</label>
                  <textarea
                    rows={3}
                    placeholder="Ask about title deed verification, payment plans, or directions..."
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedPropertyId(null)}
                    className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#2563EB] text-white font-semibold rounded-lg hover:bg-blue-600 flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Submit Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
