import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatKES,
  calculateCartTotals,
  validateMpesaPhone,
  generateMpesaReceiptNumber,
  generateOrderNumber,
  generateWhatsAppOrderUrl,
  DELIVERY_FEES,
} from './shopLogic.ts';

test('formatKES formats values correctly', () => {
  assert.equal(formatKES(0), 'KSh 0');
  assert.equal(formatKES(1500), 'KSh 1,500');
  assert.equal(formatKES(125400), 'KSh 125,400');
});

test('calculateCartTotals calculates standard subtotal and county delivery', () => {
  const items = [
    { price: 2000, quantity: 2 }, // 4000
    { price: 1500, quantity: 1 }, // 1500
  ];
  const result = calculateCartTotals(items, null, 'nairobi');
  assert.equal(result.subtotal, 5500);
  assert.equal(result.discountAmount, 0);
  assert.equal(result.deliveryFee, DELIVERY_FEES.nairobi); // 250
  assert.equal(result.total, 5750);
  assert.equal(result.freeDeliveryEligible, false);
});

test('calculateCartTotals applies coupon discount properly', () => {
  const items = [{ price: 10000, quantity: 1 }];
  const coupon = { code: 'SAVE10', discountPercent: 10, isActive: true, minOrder: 5000 };
  const result = calculateCartTotals(items, coupon, 'mombasa');
  assert.equal(result.subtotal, 10000);
  assert.equal(result.discountAmount, 1000); // 10%
  assert.equal(result.deliveryFee, DELIVERY_FEES.mombasa); // 500
  assert.equal(result.total, 9500); // 10000 - 1000 + 500
});

test('calculateCartTotals ignores coupon if below minimum order requirement', () => {
  const items = [{ price: 3000, quantity: 1 }];
  const coupon = { code: 'BIGBUY', discountPercent: 20, isActive: true, minOrder: 5000 };
  const result = calculateCartTotals(items, coupon, 'nairobi');
  assert.equal(result.subtotal, 3000);
  assert.equal(result.discountAmount, 0);
  assert.equal(result.total, 3250);
});

test('calculateCartTotals provides free delivery when above threshold', () => {
  const items = [{ price: 30000, quantity: 1 }];
  const result = calculateCartTotals(items, null, 'eldoret');
  assert.equal(result.subtotal, 30000);
  assert.equal(result.deliveryFee, 0);
  assert.equal(result.freeDeliveryEligible, true);
  assert.equal(result.total, 30000);
});

test('validateMpesaPhone validates and normalizes Safaricom and Airtel Kenyan numbers', () => {
  // Local standard 07XX
  const r1 = validateMpesaPhone('0712345678');
  assert.equal(r1.valid, true);
  assert.equal(r1.normalized, '254712345678');

  // Local 01XX (newer Safaricom / Airtel series)
  const r2 = validateMpesaPhone('0110123456');
  assert.equal(r2.valid, true);
  assert.equal(r2.normalized, '254110123456');

  // International with +254
  const r3 = validateMpesaPhone('+254 722 000 111');
  assert.equal(r3.valid, true);
  assert.equal(r3.normalized, '254722000111');

  // Invalid numbers
  const r4 = validateMpesaPhone('12345');
  assert.equal(r4.valid, false);

  const r5 = validateMpesaPhone('');
  assert.equal(r5.valid, false);
});

test('generateMpesaReceiptNumber generates 10-character code', () => {
  const code = generateMpesaReceiptNumber();
  assert.equal(code.length, 10);
});

test('generateOrderNumber generates RA- prefix order ID', () => {
  const orderId = generateOrderNumber();
  assert.match(orderId, /^RA-\d{5}$/);
});

test('generateWhatsAppOrderUrl builds valid wa.me link with message', () => {
  const url = generateWhatsAppOrderUrl('Samsung 65" 4K QLED TV', 115000, 'SAM-Q65-2026', '254711223344');
  assert.match(url, /^https:\/\/wa\.me\/254711223344\?text=/);
  assert.equal(url.includes('Samsung'), true);
});
