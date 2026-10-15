import React, { useState } from 'react';
import {
  Wrench,
  CheckCircle2,
  Clock,
  Send,
  Phone,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { formatKES, generateWhatsAppInquiryUrl } from '../utils/shopLogic';

export const ServicesView: React.FC = () => {
  const { services, submitInquiry, settings } = useShop();

  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientCounty, setClientCounty] = useState('Nairobi');
  const [projectDetails, setProjectDetails] = useState('');
  const [submittedQuote, setSubmittedQuote] = useState(false);

  const activeService = services.find((s) => s.id === selectedServiceId);

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeService) return;

    submitInquiry({
      type: 'service',
      targetId: activeService.id,
      targetTitle: activeService.title,
      customerName: clientName,
      customerPhone: clientPhone,
      message: `County: ${clientCounty}. Details: ${projectDetails}`,
    });

    setSubmittedQuote(true);
    setTimeout(() => {
      setSubmittedQuote(false);
      setSelectedServiceId(null);
    }, 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Banner */}
      <div className="bg-[#07162D] rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden shadow-xl">
        <div className="relative z-10 max-w-2xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#FACC15] flex items-center gap-1.5">
            <Wrench className="w-4 h-4" /> Category 24 · Engineering & Certified Services
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Professional Engineering, Solar PV & Contractor Services
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            EPRA-certified solar technicians, Hikvision-certified security installers, licensed master plumbers, and certified enterprise IT networking teams across Kenya.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((srv) => (
          <div
            key={srv.id}
            className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition-all space-y-6"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center">
                <Zap className="w-6 h-6" />
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
                  {srv.category}
                </span>
                <h3 className="font-bold text-base text-slate-900 mt-1">{srv.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Duration: {srv.duration}
                </p>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">{srv.description}</p>

              <div className="space-y-1.5 border-t border-slate-100 pt-3">
                <p className="text-[11px] font-bold text-slate-800">What is included:</p>
                <ul className="space-y-1 text-xs text-slate-600">
                  {srv.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-100">
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-slate-500 font-medium">Starting from:</span>
                <span className="font-extrabold text-base text-[#07162D] tabular-nums">
                  {formatKES(srv.startingPrice)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setSelectedServiceId(srv.id)}
                  className="py-2.5 bg-[#07162D] hover:bg-[#0d2244] text-white text-xs font-semibold rounded-xl transition-colors text-center"
                >
                  Request Quote
                </button>

                <a
                  href={generateWhatsAppInquiryUrl(srv.title, 'Service', srv.id, settings.officialPhone)}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-semibold rounded-xl transition-colors text-center flex items-center justify-center gap-1"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-600" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quotation Request Modal */}
      {selectedServiceId && activeService && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 space-y-4 border border-slate-200">
            <h3 className="text-base font-bold text-slate-900">Request Custom Quotation</h3>
            <p className="text-xs text-slate-500">
              Service: <strong>{activeService.title}</strong>
            </p>

            {submittedQuote ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-2 text-emerald-800 text-xs font-semibold">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <p>Quotation request dispatched! An engineering specialist will review your requirements and reply with a formal estimate.</p>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Your Full Name / Company</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Daniel Kariuki"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="07XX XXX XXX"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">County / Town of Project</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Nairobi, Nakuru, Eldoret"
                    value={clientCounty}
                    onChange={(e) => setClientCounty(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Project Scope & Requirements</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Describe your property type, power capacity, number of cameras, or scope..."
                    value={projectDetails}
                    onChange={(e) => setProjectDetails(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedServiceId(null)}
                    className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#2563EB] text-white font-semibold rounded-lg hover:bg-blue-600 flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Submit for Quotation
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
