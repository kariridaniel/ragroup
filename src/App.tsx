import React from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { ProductComparisonModal } from './components/ProductComparisonModal';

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
  const { activeView, setActiveView, cart, setIsCartDrawerOpen } = useShop();

  const totalCartCount = cart.reduce((s, i) => s + i.quantity, 0);

  const renderActiveView = () => {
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
