import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Product,
  Category,
  CartItem,
  Order,
  PropertyListing,
  VehicleHire,
  ServiceOffering,
  Inquiry,
  User,
  Coupon,
  StoreSettings,
} from '../types';
import {
  INITIAL_CATEGORIES,
  INITIAL_PRODUCTS,
  INITIAL_PROPERTIES,
  INITIAL_VEHICLES,
  INITIAL_SERVICES,
  INITIAL_COUPONS,
  INITIAL_ORDERS,
  INITIAL_SETTINGS,
} from '../data/seedData';
import {
  calculateCartTotals,
  generateOrderNumber,
  generateMpesaReceiptNumber,
} from '../utils/shopLogic';

interface ViewPayload {
  productId?: string;
  categorySlug?: string;
  orderNumber?: string;
  filterType?: string;
}

interface ShopContextType {
  products: Product[];
  categories: Category[];
  properties: PropertyListing[];
  vehicles: VehicleHire[];
  services: ServiceOffering[];
  coupons: Coupon[];
  settings: StoreSettings;
  orders: Order[];
  inquiries: Inquiry[];
  currentUser: User | null;

  // Navigation & View state
  activeView: string;
  viewPayload: ViewPayload;
  setActiveView: (view: string, payload?: ViewPayload) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;

  // Cart & Checkout
  cart: CartItem[];
  savedForLater: CartItem[];
  appliedCoupon: Coupon | null;
  deliveryCounty: string;
  deliveryMethod: 'standard' | 'express' | 'pickup';
  setDeliveryCounty: (county: string) => void;
  setDeliveryMethod: (method: 'standard' | 'express' | 'pickup') => void;
  addToCart: (product: Product, quantity?: number, color?: string, size?: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  saveForLater: (productId: string) => void;
  moveToCart: (productId: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  cartTotals: ReturnType<typeof calculateCartTotals>;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;

  // Wishlist & Compare
  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  comparisonIds: string[];
  toggleComparison: (productId: string) => void;
  clearComparison: () => void;
  isComparisonModalOpen: boolean;
  setIsComparisonModalOpen: (open: boolean) => void;

  // Orders & Inquiries
  placeOrder: (orderInput: {
    customer: Order['customer'];
    paymentMethod: Order['paymentMethod'];
    mpesaPhone?: string;
  }) => Order;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  confirmOrderPayment: (orderId: string, receiptNumber?: string) => void;
  submitInquiry: (inquiry: Omit<Inquiry, 'id' | 'createdAt' | 'status'>) => Inquiry;

  // Admin Operations
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  addCategory: (category: Omit<Category, 'id'>) => void;
  updateCategory: (category: Category) => void;
  deleteCategory: (categoryId: string) => void;
  addCoupon: (coupon: Coupon) => void;
  deleteCoupon: (code: string) => void;
  updateSettings: (newSettings: StoreSettings) => void;

  // Auth
  login: (email: string, role?: 'customer' | 'admin', name?: string) => void;
  loginAdmin: (username: string, password: string) => boolean;
  logout: () => void;
  isAdminModalOpen: boolean;
  setIsAdminModalOpen: (open: boolean) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Local storage state with initial fallbacks
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('ragroup_products');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    try {
      const saved = localStorage.getItem('ragroup_categories');
      return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
    } catch {
      return INITIAL_CATEGORIES;
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('ragroup_orders');
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [properties] = useState<PropertyListing[]>(INITIAL_PROPERTIES);
  const [vehicles] = useState<VehicleHire[]>(INITIAL_VEHICLES);
  const [services] = useState<ServiceOffering[]>(INITIAL_SERVICES);
  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    try {
      const saved = localStorage.getItem('ragroup_coupons');
      return saved ? JSON.parse(saved) : INITIAL_COUPONS;
    } catch {
      return INITIAL_COUPONS;
    }
  });

  const [settings, setSettings] = useState<StoreSettings>(() => {
    try {
      const saved = localStorage.getItem('ragroup_settings');
      return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
    } catch {
      return INITIAL_SETTINGS;
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('ragroup_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [savedForLater, setSavedForLater] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ragroup_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [comparisonIds, setComparisonIds] = useState<string[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  // Auth User
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('ragroup_user');
      return saved
        ? JSON.parse(saved)
        : {
            id: 'usr-1',
            name: 'Daniel Kariuki',
            email: 'daniel.kariuki@gmail.com',
            phone: '0712345678',
            role: 'customer',
            county: 'Nairobi',
            town: 'Westlands',
            address: 'Woodvale Grove, Rhapta Road, Apt 4B',
          };
    } catch {
      return null;
    }
  });

  // UI state
  const [activeView, setActiveViewRaw] = useState<string>('home');
  const [viewPayload, setViewPayload] = useState<ViewPayload>({});
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState<boolean>(false);
  const [isComparisonModalOpen, setIsComparisonModalOpen] = useState<boolean>(false);
  const [deliveryCounty, setDeliveryCounty] = useState<string>('nairobi');
  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'express' | 'pickup'>('standard');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState<boolean>(false);

  // Persistence hooks
  useEffect(() => {
    localStorage.setItem('ragroup_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('ragroup_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('ragroup_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('ragroup_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('ragroup_wishlist', JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    localStorage.setItem('ragroup_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('ragroup_coupons', JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('ragroup_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('ragroup_user');
    }
  }, [currentUser]);

  const setActiveView = (view: string, payload: ViewPayload = {}) => {
    setActiveViewRaw(view);
    setViewPayload(payload);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart operations
  const addToCart = (product: Product, quantity = 1, color?: string, size?: string) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.productId === product.id &&
          item.selectedColor === color &&
          item.selectedSize === size
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prev, { productId: product.id, product, quantity, selectedColor: color, selectedSize: size }];
    });
    setIsCartDrawerOpen(true);
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.productId === productId ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const saveForLater = (productId: string) => {
    const item = cart.find((i) => i.productId === productId);
    if (item) {
      removeFromCart(productId);
      setSavedForLater((prev) => [...prev, item]);
    }
  };

  const moveToCart = (productId: string) => {
    const item = savedForLater.find((i) => i.productId === productId);
    if (item) {
      setSavedForLater((prev) => prev.filter((i) => i.productId !== productId));
      addToCart(item.product, item.quantity, item.selectedColor, item.selectedSize);
    }
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    const found = coupons.find((c) => c.code.toUpperCase() === clean && c.isActive);
    if (!found) {
      return { success: false, message: 'Invalid or expired coupon code' };
    }
    const currentSubtotal = cart.reduce(
      (sum, item) => sum + (item.product.discountedPrice ?? item.product.regularPrice) * item.quantity,
      0
    );
    if (found.minOrder && currentSubtotal < found.minOrder) {
      return {
        success: false,
        message: `Minimum order of KES ${found.minOrder.toLocaleString()} required for this coupon`,
      };
    }
    setAppliedCoupon(found);
    return { success: true, message: `Coupon applied! ${found.discountPercent}% discount saved` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  const cartCalculationItems = cart.map((item) => ({
    price: item.product.regularPrice,
    discountedPrice: item.product.discountedPrice,
    quantity: item.quantity,
  }));

  const cartTotals = calculateCartTotals(cartCalculationItems, appliedCoupon, deliveryCounty);

  // Wishlist
  const toggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  // Compare
  const toggleComparison = (productId: string) => {
    setComparisonIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), productId];
      }
      return [...prev, productId];
    });
    setIsComparisonModalOpen(true);
  };

  const clearComparison = () => {
    setComparisonIds([]);
  };

  // Orders
  const placeOrder = (orderInput: {
    customer: Order['customer'];
    paymentMethod: Order['paymentMethod'];
    mpesaPhone?: string;
  }): Order => {
    const orderNumber = generateOrderNumber();
    const isMpesa = orderInput.paymentMethod === 'mpesa';
    const mpesaReceipt = isMpesa ? generateMpesaReceiptNumber() : undefined;

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber,
      customer: orderInput.customer,
      items: cart.map((item) => ({
        productId: item.productId,
        productName: item.product.name,
        productImage: item.product.images[0],
        price: item.product.discountedPrice ?? item.product.regularPrice,
        quantity: item.quantity,
        selectedColor: item.selectedColor,
        selectedSize: item.selectedSize,
      })),
      subtotal: cartTotals.subtotal,
      discount: cartTotals.discountAmount,
      deliveryFee: cartTotals.deliveryFee,
      total: cartTotals.total,
      couponCode: appliedCoupon?.code,
      paymentMethod: orderInput.paymentMethod,
      paymentStatus: isMpesa ? 'confirmed' : 'pending',
      mpesaReceiptNumber: mpesaReceipt,
      mpesaPhone: orderInput.mpesaPhone,
      deliveryMethod,
      status: isMpesa ? 'confirmed' : 'placed',
      createdAt: new Date().toISOString(),
      trackingSteps: [
        { status: 'placed', label: 'Order Received', date: 'Just now', completed: true, current: !isMpesa },
        {
          status: 'confirmed',
          label: isMpesa ? `Payment Confirmed via M-Pesa (${mpesaReceipt})` : 'Awaiting Payment Confirmation',
          date: isMpesa ? 'Instant M-Pesa STK' : 'Pending',
          completed: isMpesa,
          current: isMpesa,
        },
        { status: 'processing', label: 'Order Processing & Quality Check', date: 'Pending', completed: false, current: false },
        { status: 'packed', label: 'Packed & Dispatched from Warehouse', date: 'Pending', completed: false, current: false },
        { status: 'shipped', label: 'In Transit with Courier', date: 'Pending', completed: false, current: false },
        { status: 'out_for_delivery', label: 'Out for Delivery to Destination', date: 'Pending', completed: false, current: false },
        { status: 'delivered', label: 'Delivered & Completed', date: 'Pending', completed: false, current: false },
      ],
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id !== orderId) return ord;
        const updatedSteps = ord.trackingSteps.map((step) => {
          if (step.status === status) {
            return { ...step, completed: true, current: true, date: 'Updated today' };
          }
          return step;
        });
        return { ...ord, status, trackingSteps: updatedSteps };
      })
    );
  };

  const confirmOrderPayment = (orderId: string, receiptNumber?: string) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id !== orderId) return ord;
        const code = receiptNumber || generateMpesaReceiptNumber();
        return {
          ...ord,
          paymentStatus: 'confirmed',
          mpesaReceiptNumber: code,
          status: 'confirmed',
        };
      })
    );
  };

  const submitInquiry = (inquiryInput: Omit<Inquiry, 'id' | 'createdAt' | 'status'>): Inquiry => {
    const newInquiry: Inquiry = {
      ...inquiryInput,
      id: `inq-${Date.now()}`,
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    setInquiries((prev) => [newInquiry, ...prev]);
    return newInquiry;
  };

  // Admin Product Operations
  const addProduct = (prodData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...prodData,
      id: `prod-custom-${Date.now()}`,
      rating: 5.0,
      reviewsCount: 1,
    };
    setProducts((prev) => [newProduct, ...prev]);
  };

  const updateProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  // Category Operations
  const addCategory = (catData: Omit<Category, 'id'>) => {
    const newCategory: Category = {
      ...catData,
      id: catData.slug.toLowerCase().replace(/[^a-z0-9]/g, '-'),
    };
    setCategories((prev) => [...prev, newCategory]);
  };

  const updateCategory = (updated: Category) => {
    setCategories((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
  };

  const deleteCategory = (catId: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== catId));
  };

  // Coupons
  const addCoupon = (newCoupon: Coupon) => {
    setCoupons((prev) => [...prev.filter((c) => c.code !== newCoupon.code), newCoupon]);
  };

  const deleteCoupon = (code: string) => {
    setCoupons((prev) => prev.filter((c) => c.code !== code));
  };

  const updateSettings = (newSettings: StoreSettings) => {
    setSettings(newSettings);
  };

  // Auth Operations
  const login = (email: string, role: 'customer' | 'admin' = 'customer', name?: string) => {
    const user: User = {
      id: `usr-${Date.now()}`,
      email,
      name: name || (email.split('@')[0].replace('.', ' ').toUpperCase()),
      phone: '0712345678',
      role,
      county: 'Nairobi',
      town: 'CBD',
    };
    setCurrentUser(user);
  };

  const loginAdmin = (username: string, password: string): boolean => {
    if (username.trim().toLowerCase() === 'dan' && password === '12345678') {
      const adminUser: User = {
        id: 'usr-admin-dan',
        name: 'Dan (Administrator)',
        email: 'dan@ragroup.co.ke',
        phone: '+254 700 000 000',
        role: 'admin',
        county: 'Nairobi',
        town: 'Westlands HQ',
        address: 'RA Group Enterprise Center',
      };
      setCurrentUser(adminUser);
      localStorage.setItem('ragroup_user', JSON.stringify(adminUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('ragroup_user');
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        categories,
        properties,
        vehicles,
        services,
        coupons,
        settings,
        orders,
        inquiries,
        currentUser,
        activeView,
        viewPayload,
        setActiveView,
        searchQuery,
        setSearchQuery,
        cart,
        savedForLater,
        appliedCoupon,
        deliveryCounty,
        deliveryMethod,
        setDeliveryCounty,
        setDeliveryMethod,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        saveForLater,
        moveToCart,
        clearCart,
        applyCoupon,
        removeCoupon,
        cartTotals,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        wishlistIds,
        toggleWishlist,
        comparisonIds,
        toggleComparison,
        clearComparison,
        isComparisonModalOpen,
        setIsComparisonModalOpen,
        placeOrder,
        updateOrderStatus,
        confirmOrderPayment,
        submitInquiry,
        addProduct,
        updateProduct,
        deleteProduct,
        addCategory,
        updateCategory,
        deleteCategory,
        addCoupon,
        deleteCoupon,
        updateSettings,
        login,
        loginAdmin,
        logout,
        isAdminModalOpen,
        setIsAdminModalOpen,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
