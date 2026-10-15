/**
 * Pure business logic for RA GROUP GENERAL SHOP
 * Cart calculations, M-Pesa validations, delivery fees, order utilities
 */

export interface CartCalculationItem {
  price: number;
  quantity: number;
  discountedPrice?: number;
}

export interface CouponItem {
  code: string;
  discountPercent: number;
  minOrder?: number;
  isActive: boolean;
}

export const DELIVERY_FEES: Record<string, number> = {
  nairobi: 250,
  kiambu: 300,
  thika: 320,
  machakos: 350,
  kajiado: 350,
  nakuru: 450,
  naivasha: 420,
  mombasa: 500,
  kisumu: 550,
  eldoret: 550,
  nyeri: 400,
  karatina: 420,
  meru: 480,
  nanyuki: 460,
  embu: 440,
  kakamega: 580,
  kisii: 580,
  other: 600,
};

export const FREE_DELIVERY_THRESHOLD = 25000; // Free delivery for orders KES 25,000+

/**
 * Format numbers into KSh currency format matching design
 */
export function formatKES(amount: number): string {
  const rounded = Math.round(amount);
  return `KSh ${rounded.toLocaleString('en-KE')}`;
}

/**
 * Calculate cart subtotals, applied discount, delivery fee, and net total
 */
export function calculateCartTotals(
  items: CartCalculationItem[],
  coupon?: CouponItem | null,
  county: string = 'nairobi'
): {
  subtotal: number;
  discountAmount: number;
  deliveryFee: number;
  total: number;
  savings: number;
  freeDeliveryEligible: boolean;
  freeDeliveryShortfall: number;
} {
  const subtotal = items.reduce((acc, item) => {
    const unitPrice = item.discountedPrice ?? item.price;
    return acc + unitPrice * Math.max(1, item.quantity);
  }, 0);

  let discountAmount = 0;
  if (coupon && coupon.isActive) {
    if (!coupon.minOrder || subtotal >= coupon.minOrder) {
      discountAmount = Math.round((subtotal * coupon.discountPercent) / 100);
    }
  }

  const normalizedCounty = (county || '').trim().toLowerCase();
  const baseDelivery = DELIVERY_FEES[normalizedCounty] ?? DELIVERY_FEES.other;
  const freeDeliveryEligible = subtotal >= FREE_DELIVERY_THRESHOLD && subtotal > 0;
  const deliveryFee = items.length === 0 ? 0 : freeDeliveryEligible ? 0 : baseDelivery;
  const freeDeliveryShortfall = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  const total = Math.max(0, subtotal - discountAmount + deliveryFee);
  const savings = discountAmount + (freeDeliveryEligible && subtotal > 0 ? baseDelivery : 0);

  return {
    subtotal,
    discountAmount,
    deliveryFee,
    total,
    savings,
    freeDeliveryEligible,
    freeDeliveryShortfall,
  };
}

/**
 * Validate and normalize Kenyan phone numbers for M-Pesa STK push
 * Accepts: 07XXXXXXXX, 01XXXXXXXX, +2547XXXXXXXX, +2541XXXXXXXX, 2547XXXXXXXX
 * Normalizes to: 2547XXXXXXXX or 2541XXXXXXXX
 */
export function validateMpesaPhone(rawPhone: string): {
  valid: boolean;
  normalized: string;
  error?: string;
} {
  if (!rawPhone) {
    return { valid: false, normalized: '', error: 'Phone number is required' };
  }

  const cleaned = rawPhone.replace(/[\s\-\(\)]/g, '');

  let normalized = cleaned;
  if (normalized.startsWith('+')) {
    normalized = normalized.substring(1);
  }

  if (normalized.startsWith('0')) {
    normalized = '254' + normalized.substring(1);
  }

  // Check valid Kenyan mobile prefixes: 254 7XX XXX XXX or 254 1XX XXX XXX
  const kenyanRegex = /^254(7\d{8}|1\d{8})$/;
  if (!kenyanRegex.test(normalized)) {
    return {
      valid: false,
      normalized,
      error: 'Please enter a valid Kenyan Safaricom/Airtel number (e.g., 0712 345 678 or 0110 123 456)',
    };
  }

  return { valid: true, normalized };
}

/**
 * Generate a simulated authentic Safaricom M-Pesa receipt code
 * Format: 2 letters, 2 digits, 2 letters, 4 alphanumeric (e.g., QA82X901LZ)
 */
export function generateMpesaReceiptNumber(): string {
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const digits = '23456789';
  const pick = (chars: string) => chars.charAt(Math.floor(Math.random() * chars.length));

  return `${pick(letters)}${pick(letters)}${pick(digits)}${pick(digits)}${pick(letters)}${pick(letters)}${pick(digits)}${pick(digits)}${pick(letters)}${pick(digits)}`;
}

/**
 * Generate unique order tracking number
 * Format: RA-XXXXX
 */
export function generateOrderNumber(): string {
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  return `RA-${randomNum}`;
}

/**
 * Generate WhatsApp message URL for one-click product ordering
 */
export function generateWhatsAppOrderUrl(
  productName: string,
  priceKes: number,
  sku: string,
  phone: string = '254700000000',
  currentUrl: string = ''
): string {
  const text = `Hello RA GROUP GENERAL SHOP,\nI would like to order this item:\n*Product:* ${productName}\n*Price:* ${formatKES(priceKes)}\n*SKU:* ${sku}\n*Link:* ${currentUrl}\n\nPlease confirm availability and delivery to my location.`;
  return `https://wa.me/${phone.replace('+', '')}?text=${encodeURIComponent(text)}`;
}

/**
 * Generate WhatsApp inquiry message for vehicles, properties or services
 */
export function generateWhatsAppInquiryUrl(
  title: string,
  categoryType: 'Property' | 'Vehicle Rental' | 'Service',
  referenceId: string,
  phone: string = '254700000000'
): string {
  const text = `Hello RA GROUP GENERAL SHOP,\nI am inquiring about the following ${categoryType}:\n*Item/Service:* ${title}\n*Reference:* ${referenceId}\n\nPlease provide me with more details and scheduling/quotation options.`;
  return `https://wa.me/${phone.replace('+', '')}?text=${encodeURIComponent(text)}`;
}
