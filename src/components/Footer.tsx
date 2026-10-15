import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Footer: React.FC = () => {
  const { setActiveView, setIsAdminModalOpen } = useShop();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="relative bg-[#07162D] text-slate-300 pt-16 pb-8 overflow-hidden">
      {/* Decorative Top Orange Wave Accent */}
      <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-r from-[#FF5722] via-[#FF7043] to-[#FF5722] opacity-90" />
      <div className="absolute -top-12 -left-20 w-80 h-32 bg-[#FF5722]/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-12 -right-20 w-80 h-32 bg-[#FF5722]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          {/* Col 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              {/* Orange Speed Cart Icon */}
              <div className="w-9 h-9 text-[#FF5722] shrink-0">
                <svg
                  className="w-full h-full transform -rotate-3"
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M4 14H14" stroke="#FF5722" strokeWidth="3" strokeLinecap="round" />
                  <path d="M2 20H10" stroke="#FF5722" strokeWidth="3" strokeLinecap="round" />
                  <path d="M6 26H12" stroke="#FF5722" strokeWidth="3" strokeLinecap="round" />
                  <path
                    d="M14 12H19L23.5 30H38L42 16H20"
                    stroke="#FF5722"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="25" cy="36" r="3.5" fill="#FF5722" />
                  <circle cx="36" cy="36" r="3.5" fill="#FF5722" />
                </svg>
              </div>
              <div>
                <span className="text-2xl font-black tracking-tight text-white block leading-none">
                  RA Group
                </span>
                <span className="text-[11px] font-medium text-slate-400 block tracking-wide mt-1">
                  Shop Smarter. Live Better.
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Your trusted online store for quality products at the best prices and fast delivery.
            </p>

            <p className="text-[11px] text-slate-500 pt-2">
              © 2025 RA Group. All rights reserved.
            </p>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3 text-xs">
            <h4 className="text-sm font-bold text-white tracking-wide">Quick links</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => setActiveView('home')} className="hover:text-[#FF5722] transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('shop')} className="hover:text-[#FF5722] transition-colors">
                  Shop
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('shop')} className="hover:text-[#FF5722] transition-colors">
                  Categories
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('about')} className="hover:text-[#FF5722] transition-colors">
                  About
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('contact')} className="hover:text-[#FF5722] transition-colors">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Follow Us (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white tracking-wide">Follow us</h4>
            <div className="flex items-center gap-3">
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-[#FF5722] text-white flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-[#FF5722] text-white flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              {/* TikTok */}
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-[#FF5722] text-white flex items-center justify-center transition-colors"
                aria-label="TikTok"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.97-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-[#FF5722] text-white flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 4: Newsletter (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-bold text-white tracking-wide">Newsletter</h4>
            <p className="text-xs text-slate-400">
              Get exclusive offers and new arrivals!
            </p>

            {subscribed ? (
              <div className="p-3 bg-emerald-950/80 border border-emerald-700/50 rounded-full text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Thank you for subscribing!</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="relative flex items-center">
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full bg-white text-slate-900 placeholder-slate-400 text-xs rounded-full py-3 pl-5 pr-14 outline-none border border-transparent focus:border-[#FF5722] shadow-md"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="absolute right-1.5 w-9 h-9 bg-[#FF5722] hover:bg-[#e64a19] text-white rounded-full flex items-center justify-center transition-colors shadow-sm"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal & Staff Links */}
        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <p className="text-[11px] text-slate-500">
            © 2025 RA Group Kenya. Licensed & regulated e-commerce platform.
          </p>

          <div className="flex flex-wrap items-center gap-5 text-xs text-slate-400">
            <button
              onClick={() => setActiveView('policy', { filterType: 'terms' })}
              className="hover:text-white transition-colors"
            >
              Terms & Conditions
            </button>
            <span>|</span>
            <button
              onClick={() => setActiveView('policy', { filterType: 'privacy' })}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <span>|</span>
            <button
              onClick={() => setIsAdminModalOpen(true)}
              className="text-slate-600 hover:text-slate-300 transition-colors flex items-center gap-1 group cursor-pointer"
              title="Staff Portal (Restricted)"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-[#FF5722] transition-colors" />
              <span>Staff Portal</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
