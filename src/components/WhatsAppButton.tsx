import React, { useState } from 'react';
import { MessageCircle, X, HelpCircle, FileText, Truck, PhoneCall } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const WhatsAppButton: React.FC = () => {
  const { settings, setActiveView } = useShop();
  const [isOpen, setIsOpen] = useState(false);

  const cleanPhone = settings.officialPhone.replace(/[^0-9]/g, '');

  const openWhatsAppChat = (message: string) => {
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Popover Options */}
      {isOpen && (
        <div className="mb-3 w-72 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden text-slate-800 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="bg-[#075E54] text-white p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-xs">RA GROUP WhatsApp Desk</p>
                <p className="text-[10px] text-emerald-200">Official Kenyan Customer Support</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-emerald-200 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3 space-y-1.5 text-xs">
            <button
              onClick={() => openWhatsAppChat('Hello RA GROUP, I would like to inquire about product availability and prices.')}
              className="w-full text-left p-2 rounded-lg hover:bg-slate-100 flex items-center gap-2.5 text-slate-700 transition-colors"
            >
              <HelpCircle className="w-4 h-4 text-[#2563EB]" />
              <span>Ask a Product Question</span>
            </button>

            <button
              onClick={() => openWhatsAppChat('Hello RA GROUP, I want to request a quotation for commercial supplies / solar / IT services.')}
              className="w-full text-left p-2 rounded-lg hover:bg-slate-100 flex items-center gap-2.5 text-slate-700 transition-colors"
            >
              <FileText className="w-4 h-4 text-amber-500" />
              <span>Request Custom Quotation</span>
            </button>

            <button
              onClick={() => {
                setIsOpen(false);
                setActiveView('order_tracking');
              }}
              className="w-full text-left p-2 rounded-lg hover:bg-slate-100 flex items-center gap-2.5 text-slate-700 transition-colors"
            >
              <Truck className="w-4 h-4 text-emerald-600" />
              <span>Track Existing Order</span>
            </button>

            <button
              onClick={() => openWhatsAppChat('Hello RA GROUP, I would like to speak directly with customer support.')}
              className="w-full text-left p-2 rounded-lg hover:bg-slate-100 flex items-center gap-2.5 text-slate-700 transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-purple-600" />
              <span>Live Sales Representative</span>
            </button>
          </div>

          <div className="bg-slate-50 p-2.5 text-center text-[10px] text-slate-500 border-t border-slate-100">
            Usually responds within 2 minutes · Mon - Sun
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open WhatsApp shopping chat"
        className="group flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white p-3.5 rounded-full shadow-2xl hover:shadow-emerald-500/30 transition-all duration-200 active:scale-95 focus:outline-none"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 text-xs font-bold pl-0 group-hover:pl-1">
          Chat with Us
        </span>
      </button>
    </div>
  );
};
