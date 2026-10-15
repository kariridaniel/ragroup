export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  subcategory: string;
  brand: string;
  description: string;
  regularPrice: number;
  discountedPrice?: number;
  images: string[];
  colors?: string[];
  sizes?: string[];
  stock: number;
  rating: number;
  reviewsCount: number;
  specifications: Record<string, string>;
  warranty?: string;
  deliveryInfo?: string;
  featured?: boolean;
  isFlashSale?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  status: 'active' | 'draft' | 'out_of_stock';
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
  subcategories: string[];
  itemCount?: number;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userEmail: string;
  rating: number;
  comment: string;
  verifiedPurchase: boolean;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface TrackingStep {
  status: string;
  label: string;
  date: string;
  completed: boolean;
  current: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    county: string;
    town: string;
    address: string;
    notes?: string;
  };
  items: {
    productId: string;
    productName: string;
    productImage: string;
    price: number;
    quantity: number;
    selectedColor?: string;
    selectedSize?: string;
  }[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  couponCode?: string;
  paymentMethod: 'mpesa' | 'card' | 'bank' | 'cod';
  paymentStatus: 'pending' | 'confirmed' | 'failed';
  mpesaReceiptNumber?: string;
  mpesaPhone?: string;
  deliveryMethod: 'standard' | 'express' | 'pickup';
  status:
    | 'placed'
    | 'confirmed'
    | 'processing'
    | 'packed'
    | 'shipped'
    | 'out_for_delivery'
    | 'delivered'
    | 'cancelled';
  createdAt: string;
  trackingSteps: TrackingStep[];
}

export interface PropertyListing {
  id: string;
  title: string;
  type: 'land' | 'house_sale' | 'house_rent' | 'commercial' | 'apartment';
  price: number;
  location: string;
  county: string;
  bedrooms?: number;
  bathrooms?: number;
  size: string;
  description: string;
  features: string[];
  images: string[];
}

export interface VehicleHire {
  id: string;
  title: string;
  type: 'car' | 'van' | 'truck' | 'event' | 'corporate';
  ratePerDay: number;
  capacity: string;
  transmission: 'Automatic' | 'Manual';
  fuel: 'Petrol' | 'Diesel' | 'Hybrid';
  images: string[];
  available: boolean;
  features: string[];
}

export interface ServiceOffering {
  id: string;
  title: string;
  category: string;
  startingPrice: number;
  description: string;
  duration: string;
  features: string[];
}

export interface Inquiry {
  id: string;
  type: 'property' | 'vehicle' | 'service';
  targetId: string;
  targetTitle: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  requestedDate?: string;
  message: string;
  status: 'new' | 'contacted' | 'completed';
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'admin';
  address?: string;
  county?: string;
  town?: string;
}

export interface Coupon {
  code: string;
  discountPercent: number;
  minOrder: number;
  isActive: boolean;
}

export interface StoreSettings {
  storeName: string;
  tagline: string;
  officialPhone: string;
  officialEmail: string;
  officialAddress: string;
  currency: string;
  freeDeliveryThreshold: number;
  bannerAnnouncement: string;
}
