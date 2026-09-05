/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import test from 'node:test';
import assert from 'node:assert';

function calculateItemUnitPrice(basePrice, dimensionMultiplier, materialExtra, edgeExtra = 0) {
  const scaledBase = Math.round(basePrice * dimensionMultiplier);
  return scaledBase + materialExtra + edgeExtra;
}

function calculateBulkDiscount(subtotal, totalQuantity) {
  if (totalQuantity >= 5) return Math.round(subtotal * 0.15);
  if (totalQuantity >= 3) return Math.round(subtotal * 0.10);
  if (totalQuantity >= 2) return Math.round(subtotal * 0.05);
  return 0;
}

function calculateShippingFee(subtotalAfterDiscount) {
  const FREE_SHIPPING_THRESHOLD = 1000;
  const STANDARD_SHIPPING_FEE = 79;
  return subtotalAfterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
}

test('Item unit price with dimension scaling and material extra', () => {
  const basePrice = 650;
  const dimensionMultiplier = 1.8;
  const materialExtra = 120;
  const edgeExtra = 60;
  const unitPrice = calculateItemUnitPrice(basePrice, dimensionMultiplier, materialExtra, edgeExtra);
  assert.strictEqual(unitPrice, 1350);
});

test('Bulk discount tier calculations', () => {
  assert.strictEqual(calculateBulkDiscount(1000, 1), 0);
  assert.strictEqual(calculateBulkDiscount(1000, 2), 50);
  assert.strictEqual(calculateBulkDiscount(1000, 3), 100);
  assert.strictEqual(calculateBulkDiscount(1000, 5), 150);
});

test('Free shipping threshold logic', () => {
  assert.strictEqual(calculateShippingFee(999), 79);
  assert.strictEqual(calculateShippingFee(1000), 0);
  assert.strictEqual(calculateShippingFee(2500), 0);
});
