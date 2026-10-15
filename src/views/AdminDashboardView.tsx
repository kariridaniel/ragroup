import React, { useState } from 'react';
import {
  ShieldCheck,
  TrendingUp,
  Package,
  Layers,
  ShoppingBag,
  Users,
  Tag,
  Settings,
  Plus,
  Edit2,
  Trash2,
  Search,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Upload,
  Download,
  Printer,
  ChevronRight,
  X,
  FileSpreadsheet,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Product, Category, Order, Coupon } from '../types';
import { formatKES } from '../utils/shopLogic';

export const AdminDashboardView: React.FC = () => {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    categories,
    addCategory,
    deleteCategory,
    orders,
    updateOrderStatus,
    confirmOrderPayment,
    coupons,
    addCoupon,
    deleteCoupon,
    settings,
    updateSettings,
    setActiveView,
    currentUser,
    logout,
  } = useShop();

  const [activeTab, setActiveTab] = useState<
    'overview' | 'products' | 'categories' | 'orders' | 'coupons' | 'settings'
  >('overview');

  // Filter & Search states
  const [productSearch, setProductSearch] = useState('');
  const [orderFilterStatus, setOrderFilterStatus] = useState<string>('all');

  // Product Add / Edit Modal State
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [prodName, setProdName] = useState('');
  const [prodCategory, setProdCategory] = useState(categories[0]?.id || 'electronics');
  const [prodSubcategory, setProdSubcategory] = useState('Smartphones');
  const [prodBrand, setProdBrand] = useState('');
  const [prodRegularPrice, setProdRegularPrice] = useState<number>(0);
  const [prodDiscountPrice, setProdDiscountPrice] = useState<number | undefined>(undefined);
  const [prodStock, setProdStock] = useState<number>(10);
  const [prodDescription, setProdDescription] = useState('');
  const [prodImageUrl, setProdImageUrl] = useState('');
  const [prodStatus, setProdStatus] = useState<'active' | 'draft' | 'out_of_stock'>('active');

  // Category Add Modal State
  const [isCatModalOpen, setIsCatModalOpen] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [newCatSlug, setNewCatSlug] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [newCatSubcategories, setNewCatSubcategories] = useState('');

  // Coupon Add Modal State
  const [isCouponModalOpen, setIsCouponModalOpen] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [couponDiscount, setCouponDiscount] = useState(10);
  const [couponMinOrder, setCouponMinOrder] = useState(5000);

  // Settings form
  const [storeName, setStoreName] = useState(settings.storeName);
  const [officialPhone, setOfficialPhone] = useState(settings.officialPhone);
  const [officialEmail, setOfficialEmail] = useState(settings.officialEmail);
  const [officialAddress, setOfficialAddress] = useState(settings.officialAddress);
  const [settingsSaved, setSettingsSaved] = useState(false);

  // CSV Bulk Upload Mock
  const [csvUploadSuccess, setCsvUploadSuccess] = useState(false);

  // Overall calculations
  const totalRevenue = orders.reduce((sum, o) => sum + (o.paymentStatus === 'confirmed' ? o.total : 0), 0);
  const pendingOrdersCount = orders.filter((o) => o.status !== 'delivered' && o.status !== 'cancelled').length;
  const lowStockCount = products.filter((p) => p.stock < 10).length;

  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProdName('');
    setProdCategory(categories[0]?.id || 'electronics');
    setProdSubcategory('Smartphones');
    setProdBrand('');
    setProdRegularPrice(5000);
    setProdDiscountPrice(undefined);
    setProdStock(20);
    setProdDescription('');
    setProdImageUrl('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80');
    setProdStatus('active');
    setIsProductModalOpen(true);
  };

  const handleOpenEditProduct = (p: Product) => {
    setEditingProduct(p);
    setProdName(p.name);
    setProdCategory(p.category);
    setProdSubcategory(p.subcategory);
    setProdBrand(p.brand);
    setProdRegularPrice(p.regularPrice);
    setProdDiscountPrice(p.discountedPrice);
    setProdStock(p.stock);
    setProdDescription(p.description);
    setProdImageUrl(p.images[0] || '');
    setProdStatus(p.status);
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      updateProduct({
        ...editingProduct,
        name: prodName,
        category: prodCategory,
        subcategory: prodSubcategory,
        brand: prodBrand,
        regularPrice: Number(prodRegularPrice),
        discountedPrice: prodDiscountPrice ? Number(prodDiscountPrice) : undefined,
        stock: Number(prodStock),
        description: prodDescription,
        images: [prodImageUrl || editingProduct.images[0]],
        status: prodStatus,
      });
    } else {
      addProduct({
        name: prodName,
        sku: `RA-${prodBrand.substring(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
        category: prodCategory,
        subcategory: prodSubcategory,
        brand: prodBrand,
        regularPrice: Number(prodRegularPrice),
        discountedPrice: prodDiscountPrice ? Number(prodDiscountPrice) : undefined,
        stock: Number(prodStock),
        description: prodDescription,
        images: [prodImageUrl || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'],
        specifications: { 'Origin': 'Authentic Import', 'Inspection': 'Quality Passed' },
        status: prodStatus,
        rating: 5.0,
        reviewsCount: 1,
      });
    }
    setIsProductModalOpen(false);
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const subs = newCatSubcategories.split(',').map((s) => s.trim()).filter(Boolean);
    addCategory({
      name: newCatName,
      slug: newCatSlug.toLowerCase().replace(/[^a-z0-9]/g, '-') || newCatName.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      icon: 'Package',
      description: newCatDesc,
      subcategories: subs.length > 0 ? subs : ['General'],
    });
    setNewCatName('');
    setNewCatSlug('');
    setNewCatDesc('');
    setNewCatSubcategories('');
    setIsCatModalOpen(false);
  };

  const handleSaveCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    addCoupon({
      code: couponCode.trim().toUpperCase(),
      discountPercent: Number(couponDiscount),
      minOrder: Number(couponMinOrder),
      isActive: true,
    });
    setCouponCode('');
    setIsCouponModalOpen(false);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      ...settings,
      storeName,
      officialPhone,
      officialEmail,
      officialAddress,
    });
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2500);
  };

  const handleCsvSimulation = () => {
    setCsvUploadSuccess(true);
    setTimeout(() => setCsvUploadSuccess(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Admin Top Header */}
      <div className="bg-[#07162D] rounded-3xl p-6 sm:p-8 text-white flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-400 text-[#07162D] flex items-center justify-center font-extrabold text-xl shadow-md">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
              Administrative Control Panel
            </h1>
            <p className="text-xs text-slate-300">
              RA GROUP GENERAL SHOP · Real-time inventory, orders & 25+ categories
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-slate-800/80 border border-slate-700/80 px-3 py-1.5 rounded-xl flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center text-xs">
              D
            </div>
            <div className="text-left text-xs">
              <span className="block font-bold text-white leading-tight">
                {currentUser?.name || 'Dan (Administrator)'}
              </span>
              <span className="block text-[10px] text-emerald-400 font-medium">
                Active Session · dan
              </span>
            </div>
          </div>

          <button
            onClick={() => setActiveView('home')}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
          >
            Storefront
          </button>

          <button
            onClick={() => {
              logout();
              setActiveView('home');
            }}
            className="px-3.5 py-2 bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/30 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
          >
            Lock & Exit
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-200 gap-2 sm:gap-6 text-xs font-semibold overflow-x-auto pb-1">
        {[
          { id: 'overview', label: 'Dashboard Overview', icon: TrendingUp },
          { id: 'products', label: `Products (${products.length})`, icon: Package },
          { id: 'categories', label: `Categories (${categories.length})`, icon: Layers },
          { id: 'orders', label: `Orders & M-Pesa (${orders.length})`, icon: ShoppingBag },
          { id: 'coupons', label: `Coupons (${coupons.length})`, icon: Tag },
          { id: 'settings', label: 'Store Settings', icon: Settings },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-3 px-2 flex items-center gap-1.5 whitespace-nowrap transition-colors border-b-2 ${
                activeTab === tab.id
                  ? 'border-[#2563EB] text-[#2563EB]'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Overview KPIs */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
              <span className="text-[11px] font-bold uppercase text-slate-400">Total Revenue (KES)</span>
              <p className="text-2xl font-extrabold text-[#07162D] tabular-nums">
                {formatKES(totalRevenue)}
              </p>
              <p className="text-[11px] text-emerald-600 font-medium">From verified M-Pesa & Card orders</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
              <span className="text-[11px] font-bold uppercase text-slate-400">Active Orders</span>
              <p className="text-2xl font-extrabold text-[#2563EB] tabular-nums">
                {pendingOrdersCount}
              </p>
              <p className="text-[11px] text-slate-500 font-medium">{orders.length} total orders recorded</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
              <span className="text-[11px] font-bold uppercase text-slate-400">Total Catalog Items</span>
              <p className="text-2xl font-extrabold text-slate-900 tabular-nums">{products.length}</p>
              <p className="text-[11px] text-slate-500 font-medium">Distributed in 25 categories</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
              <span className="text-[11px] font-bold uppercase text-slate-400">Low Stock Alert</span>
              <p className="text-2xl font-extrabold text-amber-600 tabular-nums">{lowStockCount}</p>
              <p className="text-[11px] text-amber-700 font-medium">Require warehouse replenishment</p>
            </div>
          </div>

          {/* Recent Orders table */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-900">Recent Transactions & Orders</h3>
              <button
                onClick={() => setActiveTab('orders')}
                className="text-xs font-bold text-[#2563EB] hover:underline"
              >
                View All Orders &rarr;
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 uppercase text-[11px]">
                    <th className="py-2.5">Order ID</th>
                    <th className="py-2.5">Customer</th>
                    <th className="py-2.5">County</th>
                    <th className="py-2.5">Total Amount</th>
                    <th className="py-2.5">Payment</th>
                    <th className="py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {orders.slice(0, 5).map((ord) => (
                    <tr key={ord.id} className="hover:bg-slate-50">
                      <td className="py-3 font-bold text-slate-900">{ord.orderNumber}</td>
                      <td className="py-3">
                        <p className="font-semibold text-slate-900">{ord.customer.name}</p>
                        <p className="text-[11px] text-slate-500">{ord.customer.phone}</p>
                      </td>
                      <td className="py-3 uppercase font-medium">{ord.customer.county}</td>
                      <td className="py-3 font-extrabold text-slate-900 tabular-nums">
                        {formatKES(ord.total)}
                      </td>
                      <td className="py-3">
                        <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded uppercase text-[10px]">
                          {ord.paymentMethod} {ord.mpesaReceiptNumber && `· ${ord.mpesaReceiptNumber}`}
                        </span>
                      </td>
                      <td className="py-3">
                        <span className="bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded uppercase text-[10px]">
                          {ord.status.replace(/_/g, ' ')}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Products Management */}
      {activeTab === 'products' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <input
                type="text"
                placeholder="Search products by title, SKU, brand..."
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                className="w-full px-3 py-2 pl-9 bg-slate-50 border border-slate-300 rounded-lg text-xs outline-none"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCsvSimulation}
                className="px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                <span>Bulk CSV Import</span>
              </button>

              <button
                onClick={handleOpenAddProduct}
                className="px-4 py-2 bg-[#2563EB] hover:bg-blue-600 text-white text-xs font-bold rounded-lg flex items-center gap-1.5 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Product</span>
              </button>
            </div>
          </div>

          {csvUploadSuccess && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Bulk CSV file parsed successfully! 150 demonstration products loaded into store.</span>
            </div>
          )}

          {/* Product Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase text-[11px]">
                  <th className="py-2.5">Product</th>
                  <th className="py-2.5">Category</th>
                  <th className="py-2.5">Price (KES)</th>
                  <th className="py-2.5">Stock</th>
                  <th className="py-2.5">Status</th>
                  <th className="py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {products
                  .filter((p) =>
                    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
                    p.brand.toLowerCase().includes(productSearch.toLowerCase()) ||
                    p.sku.toLowerCase().includes(productSearch.toLowerCase())
                  )
                  .map((prod) => (
                    <tr key={prod.id} className="hover:bg-slate-50">
                      <td className="py-3 pr-4 flex items-center gap-3">
                        <img
                          src={prod.images[0]}
                          alt={prod.name}
                          className="w-10 h-10 object-contain rounded bg-slate-50 border p-1 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900 truncate max-w-xs">{prod.name}</p>
                          <p className="text-[11px] text-slate-400">
                            {prod.brand} · SKU: {prod.sku}
                          </p>
                        </div>
                      </td>
                      <td className="py-3">
                        <span className="font-medium text-slate-800 capitalize">
                          {prod.category.replace('-', ' ')}
                        </span>
                        <p className="text-[11px] text-slate-400">{prod.subcategory}</p>
                      </td>
                      <td className="py-3 font-bold text-slate-900 tabular-nums">
                        {formatKES(prod.discountedPrice ?? prod.regularPrice)}
                      </td>
                      <td className="py-3 tabular-nums font-semibold">
                        <span className={prod.stock < 10 ? 'text-amber-600 font-bold' : 'text-slate-800'}>
                          {prod.stock} units
                        </span>
                      </td>
                      <td className="py-3">
                        <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                          {prod.status}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleOpenEditProduct(prod)}
                            className="p-1.5 text-slate-500 hover:text-[#2563EB] hover:bg-blue-50 rounded"
                            title="Edit Product"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteProduct(prod.id)}
                            className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded"
                            title="Delete Product"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Category Management */}
      {activeTab === 'categories' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Categories & Subcategories Architecture
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Add, rename, or remove product categories without editing source code
              </p>
            </div>
            <button
              onClick={() => setIsCatModalOpen(true)}
              className="px-4 py-2 bg-[#2563EB] hover:bg-blue-600 text-white text-xs font-bold rounded-lg flex items-center gap-1.5 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Category</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-xs text-slate-900">{cat.name}</h4>
                    <button
                      onClick={() => deleteCategory(cat.id)}
                      className="text-slate-400 hover:text-rose-500"
                      title="Delete Category"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">{cat.description}</p>
                </div>

                <div className="border-t border-slate-200/60 pt-2">
                  <p className="text-[10px] font-bold text-slate-600 uppercase">
                    Subcategories ({cat.subcategories.length})
                  </p>
                  <p className="text-[11px] text-slate-500 truncate mt-0.5">
                    {cat.subcategories.slice(0, 4).join(', ')}...
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Order & M-Pesa Management */}
      {activeTab === 'orders' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Orders & Payment Verification</h3>
              <p className="text-xs text-slate-500">
                Confirm M-Pesa receipts, update courier transit progress, and review customer consignments
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500">Filter Status:</span>
              <select
                aria-label="Filter orders by status"
                value={orderFilterStatus}
                onChange={(e) => setOrderFilterStatus(e.target.value)}
                className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-semibold outline-none bg-white"
              >
                <option value="all">All Orders</option>
                <option value="placed">Order Placed</option>
                <option value="confirmed">Confirmed</option>
                <option value="processing">Processing</option>
                <option value="shipped">Shipped</option>
                <option value="out_for_delivery">Out for Delivery</option>
                <option value="delivered">Delivered</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase text-[11px]">
                  <th className="py-2.5">Order No</th>
                  <th className="py-2.5">Customer & Phone</th>
                  <th className="py-2.5">Destination</th>
                  <th className="py-2.5">Amount</th>
                  <th className="py-2.5">Payment Ref</th>
                  <th className="py-2.5">Courier Status</th>
                  <th className="py-2.5 text-right">Update Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {orders
                  .filter((o) => orderFilterStatus === 'all' || o.status === orderFilterStatus)
                  .map((ord) => (
                    <tr key={ord.id} className="hover:bg-slate-50">
                      <td className="py-3 font-bold text-slate-900">{ord.orderNumber}</td>
                      <td className="py-3">
                        <p className="font-semibold text-slate-900">{ord.customer.name}</p>
                        <p className="text-[11px] text-slate-500">{ord.customer.phone}</p>
                      </td>
                      <td className="py-3">
                        <p className="font-semibold text-slate-800">{ord.customer.town}</p>
                        <p className="text-[11px] text-slate-400 uppercase">{ord.customer.county}</p>
                      </td>
                      <td className="py-3 font-bold text-slate-900 tabular-nums">
                        {formatKES(ord.total)}
                      </td>
                      <td className="py-3">
                        {ord.paymentStatus === 'confirmed' ? (
                          <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded text-[10px]">
                            {ord.mpesaReceiptNumber || 'PAID'}
                          </span>
                        ) : (
                          <button
                            onClick={() => confirmOrderPayment(ord.id)}
                            className="px-2 py-1 bg-amber-500 text-white rounded text-[10px] font-bold hover:bg-amber-600"
                          >
                            Confirm M-Pesa
                          </button>
                        )}
                      </td>
                      <td className="py-3">
                        <span className="bg-blue-50 text-blue-800 font-bold px-2 py-0.5 rounded uppercase text-[10px]">
                          {ord.status.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <select
                          aria-label={`Update order ${ord.orderNumber} status`}
                          value={ord.status}
                          onChange={(e) => updateOrderStatus(ord.id, e.target.value as any)}
                          className="px-2 py-1 border border-slate-300 rounded text-xs bg-white outline-none"
                        >
                          <option value="placed">Placed</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="processing">Processing</option>
                          <option value="packed">Packed</option>
                          <option value="shipped">Shipped</option>
                          <option value="out_for_delivery">Out for Delivery</option>
                          <option value="delivered">Delivered</option>
                        </select>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 5: Coupon Codes */}
      {activeTab === 'coupons' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Promotions & Discount Coupons</h3>
              <p className="text-xs text-slate-500 mt-0.5">Manage customer promotional coupon codes</p>
            </div>
            <button
              onClick={() => setIsCouponModalOpen(true)}
              className="px-4 py-2 bg-[#2563EB] hover:bg-blue-600 text-white text-xs font-bold rounded-lg flex items-center gap-1.5 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Create Coupon</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {coupons.map((c) => (
              <div
                key={c.code}
                className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-200 flex items-center justify-between"
              >
                <div>
                  <span className="font-extrabold text-sm text-emerald-900 tracking-wider">
                    {c.code}
                  </span>
                  <p className="text-xs text-emerald-700 font-semibold">{c.discountPercent}% OFF</p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Min order: {formatKES(c.minOrder)}
                  </p>
                </div>
                <button
                  onClick={() => deleteCoupon(c.code)}
                  className="text-slate-400 hover:text-rose-500 p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 6: Store Settings */}
      {activeTab === 'settings' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs max-w-xl space-y-4">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
            Storefront Configurations
          </h3>

          {settingsSaved && (
            <div className="p-3 bg-emerald-50 text-emerald-800 rounded-lg text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Store settings updated successfully!</span>
            </div>
          )}

          <form onSubmit={handleSaveSettings} className="space-y-3 text-xs">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Official Store Name</label>
              <input
                type="text"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">
                Official WhatsApp Sales & Support Desk Number
              </label>
              <input
                type="text"
                value={officialPhone}
                onChange={(e) => setOfficialPhone(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Official Support Email</label>
              <input
                type="email"
                value={officialEmail}
                onChange={(e) => setOfficialEmail(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Corporate Physical Address</label>
              <input
                type="text"
                value={officialAddress}
                onChange={(e) => setOfficialAddress(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
              />
            </div>

            <button
              type="submit"
              className="px-4 py-2.5 bg-[#2563EB] hover:bg-blue-600 text-white font-bold text-xs rounded-lg transition-colors"
            >
              Save Store Settings
            </button>
          </form>
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto border border-slate-200">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-bold text-base text-slate-900">
                {editingProduct ? 'Edit Product' : 'Add New Product to Store'}
              </h3>
              <button
                onClick={() => setIsProductModalOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  value={prodName}
                  onChange={(e) => setProdName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Category *</label>
                  <select
                    value={prodCategory}
                    onChange={(e) => setProdCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none bg-white"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Subcategory *</label>
                  <input
                    type="text"
                    required
                    value={prodSubcategory}
                    onChange={(e) => setProdSubcategory(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Brand *</label>
                  <input
                    type="text"
                    required
                    value={prodBrand}
                    onChange={(e) => setProdBrand(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Price (KES) *</label>
                  <input
                    type="number"
                    required
                    value={prodRegularPrice}
                    onChange={(e) => setProdRegularPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Discount Price</label>
                  <input
                    type="number"
                    value={prodDiscountPrice || ''}
                    onChange={(e) =>
                      setProdDiscountPrice(e.target.value ? Number(e.target.value) : undefined)
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Stock Quantity *</label>
                  <input
                    type="number"
                    required
                    value={prodStock}
                    onChange={(e) => setProdStock(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Status</label>
                  <select
                    value={prodStatus}
                    onChange={(e) => setProdStatus(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none bg-white"
                  >
                    <option value="active">Active</option>
                    <option value="draft">Draft</option>
                    <option value="out_of_stock">Out of Stock</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Image URL</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={prodImageUrl}
                  onChange={(e) => setProdImageUrl(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Description *</label>
                <textarea
                  required
                  rows={3}
                  value={prodDescription}
                  onChange={(e) => setProdDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#2563EB] hover:bg-blue-600 text-white font-semibold rounded-lg"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Category Modal */}
      {isCatModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 space-y-4 border border-slate-200">
            <h3 className="font-bold text-base text-slate-900">Add New Category</h3>
            <form onSubmit={handleSaveCategory} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Category Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Industrial Machinery"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">URL Slug</label>
                <input
                  type="text"
                  placeholder="e.g. industrial-machinery"
                  value={newCatSlug}
                  onChange={(e) => setNewCatSlug(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Description</label>
                <input
                  type="text"
                  placeholder="Brief description of products"
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  Subcategories (comma separated)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Generators, Compressors, Lathes, Forklifts"
                  value={newCatSubcategories}
                  onChange={(e) => setNewCatSubcategories(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCatModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#2563EB] text-white font-semibold rounded-lg"
                >
                  Add Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Coupon Modal */}
      {isCouponModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 space-y-4 border border-slate-200">
            <h3 className="font-bold text-base text-slate-900">Create Promotional Coupon</h3>
            <form onSubmit={handleSaveCoupon} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Coupon Code *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. EASTER25"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none uppercase font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Discount % *</label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    required
                    value={couponDiscount}
                    onChange={(e) => setCouponDiscount(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Min Order (KES) *</label>
                  <input
                    type="number"
                    required
                    value={couponMinOrder}
                    onChange={(e) => setCouponMinOrder(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCouponModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#2563EB] text-white font-semibold rounded-lg"
                >
                  Save Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
