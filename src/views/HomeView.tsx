import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Truck,
  Award,
  Clock,
  ChevronRight,
  Zap,
  Building2,
  CarFront,
  Wrench,
  HelpCircle,
  ChevronDown,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { CategoryIcon } from '../components/CategoryIcon';
import { formatKES } from '../utils/shopLogic';

export const HomeView: React.FC = () => {
  const { categories, products, properties, vehicles, services, setActiveView } = useShop();

  // Simulated Flash Sale Countdown (hours, mins, secs)
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Filter products by tag/category
  const flashSaleProducts = products.filter((p) => p.isFlashSale).slice(0, 4);
  const bestSellerProducts = products.filter((p) => p.isBestSeller).slice(0, 4);
  const electronicsProducts = products.filter((p) => p.category === 'electronics').slice(0, 4);
  const appliancesProducts = products.filter((p) => p.category === 'home-appliances').slice(0, 4);

  // FAQ state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does M-Pesa payment work on RA GROUP GENERAL SHOP?',
      a: 'During checkout, simply select M-Pesa and enter your Safaricom phone number. An instant STK push prompt will appear on your phone screen requesting your M-Pesa PIN. Once entered, payment is confirmed immediately and an official receipt is issued.',
    },
    {
      q: 'Which towns in Kenya do you deliver to?',
      a: 'We offer same-day delivery within Nairobi and Kiambu, and next-day courier delivery to Mombasa, Kisumu, Nakuru, Eldoret, Nyeri, Karatina, Thika, Meru, Nanyuki, Embu, Kisii, Kakamega, and all other 47 counties.',
    },
    {
      q: 'Are all products genuine with warranty?',
      a: 'Yes, 100% of our products are brand new, genuine, and sourced directly from certified manufacturers with official Kenyan and international manufacturer warranties up to 10 years.',
    },
    {
      q: 'How can I order via WhatsApp?',
      a: 'Every product page features a green "Order via WhatsApp" button. Tapping it automatically pre-fills a message to our official sales line with the product title, SKU, and price for expedited assistance.',
    },
  ];

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#07162D] via-[#0d2244] to-[#1e3a8a] text-white overflow-hidden py-12 md:py-20 px-4">
        {/* Subtle decorative geometric backdrop */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#FACC15_1px,transparent_1px)] [background-size:16px_16px]"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/20 border border-blue-400/30 rounded-full text-xs font-semibold text-blue-200">
              <Sparkles className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>Everything You Need, All in One Place</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-[#FACC15]">RA GROUP</span> GENERAL SHOP
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-xl font-normal leading-relaxed">
              Shop over 25 comprehensive retail categories with instant Safaricom M-Pesa checkout, rapid door-to-door delivery across Kenya, and guaranteed authentic manufacturer warranties.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => setActiveView('shop')}
                className="px-6 py-3.5 bg-[#FACC15] hover:bg-amber-400 text-[#07162D] font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-amber-500/20 flex items-center gap-2 active:scale-95"
              >
                <span>Shop All Products</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActiveView('shop', { filterType: 'flash_sales' })}
                className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider rounded-xl border border-white/20 backdrop-blur-sm transition-all"
              >
                View Flash Deals
              </button>
            </div>

            {/* Micro stats banner */}
            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-slate-700/60 max-w-lg text-slate-300 text-xs">
              <div>
                <p className="font-extrabold text-white text-lg tabular-nums">25+</p>
                <p className="text-slate-400 text-[11px]">Retail Categories</p>
              </div>
              <div>
                <p className="font-extrabold text-white text-lg tabular-nums">47</p>
                <p className="text-slate-400 text-[11px]">Counties Covered</p>
              </div>
              <div>
                <p className="font-extrabold text-[#FACC15] text-lg tabular-nums">100%</p>
                <p className="text-slate-400 text-[11px]">M-Pesa Verified</p>
              </div>
            </div>
          </div>

          {/* Right Hero Showcase Card */}
          <div className="lg:col-span-5">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-xs font-bold text-[#FACC15] flex items-center gap-1.5 uppercase tracking-wider">
                  <Zap className="w-4 h-4 fill-amber-400 text-amber-400" /> Featured Technology
                </span>
                <span className="text-[11px] bg-white/20 px-2 py-0.5 rounded text-white font-medium">
                  Same-Day Nairobi
                </span>
              </div>

              <div className="mt-4 relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-900/50 flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=800&q=80"
                  alt="Flagship Smartphone"
                  className="w-full h-full object-contain p-4 hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="mt-4 space-y-2">
                <h3 className="font-bold text-white text-sm">
                  Samsung Galaxy S24 Ultra 5G (512GB) Titanium Gray
                </h3>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-lg font-extrabold text-[#FACC15] tabular-nums">
                      {formatKES(179999)}
                    </span>
                    <span className="text-xs text-slate-400 line-through ml-2 tabular-nums">
                      {formatKES(195000)}
                    </span>
                  </div>
                  <button
                    onClick={() => setActiveView('product_detail', { productId: 'prod-elec-1' })}
                    className="px-3.5 py-1.5 bg-[#2563EB] hover:bg-blue-600 text-white text-xs font-semibold rounded-lg transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured 25 Categories Showcase */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
              Explore Our 25 Major Categories
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Browse through Kenya's most comprehensive catalog
            </p>
          </div>
          <button
            onClick={() => setActiveView('shop')}
            className="text-xs font-bold text-[#2563EB] hover:underline flex items-center gap-1"
          >
            <span>Browse All</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveView('category', { categorySlug: cat.slug })}
              className="group p-4 bg-white rounded-xl border border-slate-200/90 shadow-xs hover:border-[#2563EB] hover:shadow-md transition-all text-left flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white flex items-center justify-center mb-3 transition-colors">
                  <CategoryIcon slug={cat.slug} className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-xs text-slate-900 group-hover:text-[#2563EB] transition-colors line-clamp-1">
                  {cat.name}
                </h4>
                <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                  {cat.subcategories.length} subcategories
                </p>
              </div>
              <div className="mt-3 text-[10px] text-slate-400 group-hover:text-slate-600 flex items-center gap-1">
                <span>Explore</span>
                <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Flash Sale Banner & Cards */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 rounded-2xl p-6 text-white shadow-xl mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Zap className="w-6 h-6 text-white fill-current" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold tracking-tight">Today's Flash Deals</h3>
                <p className="text-xs text-rose-100">Limited quantities at wholesale prices</p>
              </div>
            </div>

            {/* Countdown timer */}
            <div className="flex items-center gap-2 text-slate-900 font-bold">
              <span className="text-xs text-white uppercase tracking-wider font-semibold mr-1">
                Ends In:
              </span>
              <div className="bg-white px-2.5 py-1.5 rounded-lg text-xs tabular-nums text-slate-900">
                {String(timeLeft.hours).padStart(2, '0')}h
              </div>
              <span className="text-white font-bold">:</span>
              <div className="bg-white px-2.5 py-1.5 rounded-lg text-xs tabular-nums text-slate-900">
                {String(timeLeft.minutes).padStart(2, '0')}m
              </div>
              <span className="text-white font-bold">:</span>
              <div className="bg-white px-2.5 py-1.5 rounded-lg text-xs tabular-nums text-slate-900">
                {String(timeLeft.seconds).padStart(2, '0')}s
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {flashSaleProducts.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>

      {/* Best Sellers Grid */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#2563EB]" />
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
              Best Selling Products in Kenya
            </h2>
          </div>
          <button
            onClick={() => setActiveView('shop', { filterType: 'best_sellers' })}
            className="text-xs font-bold text-[#2563EB] hover:underline flex items-center gap-1"
          >
            <span>See More</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {bestSellerProducts.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>

      {/* Specialized Divisions Strip (Real Estate, Car Hire, Certified Services) */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Real Estate card */}
          <div className="relative rounded-2xl overflow-hidden bg-slate-900 text-white p-6 flex flex-col justify-between group shadow-lg min-h-[220px]">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
              alt="Real Estate"
              className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="relative z-10 space-y-1">
              <span className="text-[10px] uppercase font-bold text-[#FACC15] tracking-wider flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5" /> RA Group Properties
              </span>
              <h3 className="text-lg font-bold">Land & Residential Real Estate</h3>
              <p className="text-xs text-slate-300">
                Verified titled land, luxury villas in Karen, and modern apartments in Nairobi & Kiambu.
              </p>
            </div>
            <div className="relative z-10 pt-4">
              <button
                onClick={() => setActiveView('real_estate')}
                className="px-4 py-2 bg-white text-[#07162D] rounded-lg text-xs font-bold hover:bg-slate-100 transition-colors flex items-center gap-1.5"
              >
                <span>View Properties & Land</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Vehicle Hire card */}
          <div className="relative rounded-2xl overflow-hidden bg-slate-900 text-white p-6 flex flex-col justify-between group shadow-lg min-h-[220px]">
            <img
              src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80"
              alt="Vehicle Hire"
              className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="relative z-10 space-y-1">
              <span className="text-[10px] uppercase font-bold text-[#FACC15] tracking-wider flex items-center gap-1">
                <CarFront className="w-3.5 h-3.5" /> Mobility & Fleet
              </span>
              <h3 className="text-lg font-bold">Vehicle Hire & Commercial Haulage</h3>
              <p className="text-xs text-slate-300">
                Land Cruiser Prado TX, executive vans, safari tourers, and cargo delivery trucks.
              </p>
            </div>
            <div className="relative z-10 pt-4">
              <button
                onClick={() => setActiveView('vehicle_hire')}
                className="px-4 py-2 bg-white text-[#07162D] rounded-lg text-xs font-bold hover:bg-slate-100 transition-colors flex items-center gap-1.5"
              >
                <span>Reserve Vehicle</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Professional Services */}
          <div className="relative rounded-2xl overflow-hidden bg-slate-900 text-white p-6 flex flex-col justify-between group shadow-lg min-h-[220px]">
            <img
              src="https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80"
              alt="Professional Services"
              className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="relative z-10 space-y-1">
              <span className="text-[10px] uppercase font-bold text-[#FACC15] tracking-wider flex items-center gap-1">
                <Wrench className="w-3.5 h-3.5" /> Technical Solutions
              </span>
              <h3 className="text-lg font-bold">Certified Engineering & Services</h3>
              <p className="text-xs text-slate-300">
                Solar PV system sizing, CCTV installation, electrical, plumbing, and IT networking.
              </p>
            </div>
            <div className="relative z-10 pt-4">
              <button
                onClick={() => setActiveView('services')}
                className="px-4 py-2 bg-white text-[#07162D] rounded-lg text-xs font-bold hover:bg-slate-100 transition-colors flex items-center gap-1.5"
              >
                <span>Request Free Quotation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Electronics Category Spotlight */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
              Electronics & Smart Tech
            </h2>
            <p className="text-xs text-slate-500 mt-1">Smartphones, OLED TVs, Laptops & Audio</p>
          </div>
          <button
            onClick={() => setActiveView('category', { categorySlug: 'electronics' })}
            className="text-xs font-bold text-[#2563EB] hover:underline flex items-center gap-1"
          >
            <span>View All Electronics</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {electronicsProducts.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>

      {/* Home Appliances Category Spotlight */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
              Home & Kitchen Appliances
            </h2>
            <p className="text-xs text-slate-500 mt-1">Refrigerators, Cookers, Washers & Blenders</p>
          </div>
          <button
            onClick={() => setActiveView('category', { categorySlug: 'home-appliances' })}
            className="text-xs font-bold text-[#2563EB] hover:underline flex items-center gap-1"
          >
            <span>View All Appliances</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {appliancesProducts.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>

      {/* Customer Reviews & Testimonials */}
      <section className="max-w-7xl mx-auto px-4 bg-slate-100/70 rounded-3xl py-12 px-6">
        <div className="text-center max-w-xl mx-auto mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
            Loved by Customers Across Kenya
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Real shopping experiences and verified deliveries from Nairobi to Mombasa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200/80 space-y-3">
            <div className="flex text-amber-400 text-xs">★★★★★</div>
            <p className="text-xs text-slate-700 leading-relaxed italic">
              "Ordered the Samsung Galaxy S24 Ultra and it arrived in Westlands Nairobi within 3 hours. The M-Pesa STK push checkout was smooth and instant. 100% original product with valid warranty."
            </p>
            <div className="border-t border-slate-100 pt-3">
              <p className="font-bold text-xs text-slate-900">Dr. Kevin Mwangi</p>
              <p className="text-[11px] text-slate-500">Nairobi · Verified Purchase</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200/80 space-y-3">
            <div className="flex text-amber-400 text-xs">★★★★★</div>
            <p className="text-xs text-slate-700 leading-relaxed italic">
              "We ordered DeWalt power tools and Bamburi cement for our construction site in Ruiru. Excellent communication via WhatsApp and delivery arrived on time as promised."
            </p>
            <div className="border-t border-slate-100 pt-3">
              <p className="font-bold text-xs text-slate-900">Eng. Faith Cherono</p>
              <p className="text-[11px] text-slate-500">Kiambu / Ruiru · Contractor</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200/80 space-y-3">
            <div className="flex text-amber-400 text-xs">★★★★★</div>
            <p className="text-xs text-slate-700 leading-relaxed italic">
              "Hired a Toyota Prado for a family trip to Masai Mara. The booking process was effortless and the vehicle was in pristine condition. RA GROUP is now our go-to shop."
            </p>
            <div className="border-t border-slate-100 pt-3">
              <p className="font-bold text-xs text-slate-900">Brian Ochieng</p>
              <p className="text-[11px] text-slate-500">Kisumu · Vehicle Hire Client</p>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-slate-500 mt-1">Everything you need to know about ordering and delivery</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full p-4 text-left flex items-center justify-between font-semibold text-xs text-slate-900 hover:text-[#2563EB]"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#2563EB] shrink-0" />
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
