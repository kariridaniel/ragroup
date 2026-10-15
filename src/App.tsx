import React, { useEffect } from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { ProductComparisonModal } from './components/ProductComparisonModal';
import { AdminLoginModal } from './components/AdminLoginModal';

// Views
import { HomeView } from './views/HomeView';
import { ShopView } from './views/ShopView';
import { ProductDetailView } from './views/ProductDetailView';
import { CartView } from './views/CartView';
import { CheckoutView } from './views/CheckoutView';
import { OrderConfirmationView } from './views/OrderConfirmationView';
import { OrderTrackingView } from './views/OrderTrackingView';
import { CustomerDashboardView } from './views/CustomerDashboardView';
import { RealEstateView } from './views/RealEstateView';
import { VehicleHireView } from './views/VehicleHireView';
import { ServicesView } from './views/ServicesView';
import { AdminDashboardView } from './views/AdminDashboardView';
import { AboutView } from './views/AboutView';
import { ContactView } from './views/ContactView';
import { PolicyView } from './views/PolicyView';

// Mobile Bottom Nav Icons
import { Home, Layers, Search, ShoppingBag, User } from 'lucide-react';

const AppContent: React.FC = () => {
  const {
    activeView,
    setActiveView,
    cart,
    setIsCartDrawerOpen,
    currentUser,
    isAdminModalOpen,
    setIsAdminModalOpen,
  } = useShop();

  const totalCartCount = cart.reduce((s, i) => s + i.quantity, 0);

  // Global Keyboard Shortcut: Ctrl + Shift + A or Cmd + Shift + A to open Admin Login
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        if (currentUser?.role === 'admin') {
          setActiveView('admin');
        } else {
          setIsAdminModalOpen(true);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentUser, setActiveView, setIsAdminModalOpen]);

  // Support #admin in URL hash to trigger login modal
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash.toLowerCase() === '#admin' || window.location.hash.toLowerCase() === '#/admin') {
        if (currentUser?.role === 'admin') {
          setActiveView('admin');
        } else {
          setIsAdminModalOpen(true);
        }
      }
    };

    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, [currentUser, setActiveView, setIsAdminModalOpen]);

  const renderActiveView = () => {
    // Admin route protection: If non-admin tries to view admin page directly, redirect or prompt login
    if (activeView === 'admin' && currentUser?.role !== 'admin') {
      return (
        <div className="max-w-md mx-auto my-16 p-8 bg-white rounded-3xl shadow-xl text-center space-y-4 border border-slate-200">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-xl">
            🔒
          </div>
          <h2 className="text-xl font-bold text-slate-900">Restricted Admin Area</h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            Administrative credentials are required to view store operations, inventory management, and orders.
          </p>
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => setIsAdminModalOpen(true)}
              className="w-full py-2.5 bg-[#07162D] hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition-colors shadow-md"
            >
              Log In as Administrator
            </button>
            <button
              onClick={() => setActiveView('home')}
              className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors"
            >
              Return to Storefront
            </button>
          </div>
        </div>
      );
    }

    switch (activeView) {
      case 'home':
        return <HomeView />;
      case 'shop':
      case 'category':
        return <ShopView />;
      case 'product_detail':
        return <ProductDetailView />;
      case 'cart':
        return <CartView />;
      case 'checkout':
        return <CheckoutView />;
      case 'order_confirmation':
        return <OrderConfirmationView />;
      case 'order_tracking':
        return <OrderTrackingView />;
      case 'customer_dashboard':
        return <CustomerDashboardView />;
      case 'real_estate':
        return <RealEstateView />;
      case 'vehicle_hire':
        return <VehicleHireView />;
      case 'services':
        return <ServicesView />;
      case 'admin':
        return <AdminDashboardView />;
      case 'about':
        return <AboutView />;
      case 'contact':
        return <ContactView />;
      case 'policy':
        return <PolicyView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#111827]">
      {/* Top Header */}
      <Header />

      {/* Main View Area */}
      <main className="flex-1 pb-16 md:pb-0">
        {renderActiveView()}
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Overlays */}
      <CartDrawer />
      <ProductComparisonModal />
      <WhatsAppButton />
      <AdminLoginModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
      />

      {/* Mobile Bottom Navigation Bar (Home | Categories | Search | Cart | Account) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#07162D] text-slate-300 border-t border-slate-800 px-4 py-2 flex items-center justify-around shadow-2xl">
        <button
          onClick={() => setActiveView('home')}
          className={`flex flex-col items-center gap-1 ${
            activeView === 'home' ? 'text-[#FACC15]' : 'hover:text-white'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-medium">Home</span>
        </button>

        <button
          onClick={() => setActiveView('shop')}
          className={`flex flex-col items-center gap-1 ${
            activeView === 'shop' || activeView === 'category' ? 'text-[#FACC15]' : 'hover:text-white'
          }`}
        >
          <Layers className="w-5 h-5" />
          <span className="text-[10px] font-medium">Categories</span>
        </button>

        <button
          onClick={() => setActiveView('shop')}
          className="flex flex-col items-center gap-1 hover:text-white"
        >
          <Search className="w-5 h-5" />
          <span className="text-[10px] font-medium">Search</span>
        </button>

        <button
          onClick={() => setIsCartDrawerOpen(true)}
          className="relative flex flex-col items-center gap-1 hover:text-white"
        >
          <ShoppingBag className="w-5 h-5" />
          {totalCartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#FACC15] text-[#07162D] text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
              {totalCartCount}
            </span>
          )}
          <span className="text-[10px] font-medium">Cart</span>
        </button>

        <button
          onClick={() => setActiveView('customer_dashboard')}
          className={`flex flex-col items-center gap-1 ${
            activeView === 'customer_dashboard' ? 'text-[#FACC15]' : 'hover:text-white'
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-[10px] font-medium">Account</span>
        </button>
      </nav>
    </div>
  );
};

export default function App() {
  return (
    <ShopProvider>
      <AppContent />
    </ShopProvider>
  );
}
