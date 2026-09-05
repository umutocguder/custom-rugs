/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import type { EdgeFinishOption, MaterialOption, ProductDimensionOption } from '@/types';

export const FREE_SHIPPING_THRESHOLD = 1000;
export const STANDARD_SHIPPING_FEE = 79;
export const VAT_RATE = 0.20;

export function calculateItemUnitPrice(
  basePrice: number,
  dimension: ProductDimensionOption,
  material: MaterialOption,
  edgeFinish?: EdgeFinishOption
): number {
  const scaledBase = Math.round(basePrice * dimension.priceMultiplier);
  const materialCost = material.extraCost || 0;
  const edgeCost = edgeFinish?.extraCost || 0;
  return scaledBase + materialCost + edgeCost;
}

export function calculateBulkDiscount(subtotal: number, totalQuantity: number): number {
  if (totalQuantity >= 5) {
    return Math.round(subtotal * 0.15);
  }
  if (totalQuantity >= 3) {
    return Math.round(subtotal * 0.10);
  }
  if (totalQuantity >= 2) {
    return Math.round(subtotal * 0.05);
  }
  return 0;
}

export function calculateShippingFee(subtotalAfterDiscount: number): number {
  if (subtotalAfterDiscount >= FREE_SHIPPING_THRESHOLD) {
    return 0;
  }
  return STANDARD_SHIPPING_FEE;
}

export function calculateOrderSummary(
  items: Array<{ unitPrice: number; quantity: number }>
): {
  subtotal: number;
  totalQuantity: number;
  discount: number;
  shippingFee: number;
  grandTotal: number;
  vatAmount: number;
} {
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const discount = calculateBulkDiscount(subtotal, totalQuantity);
  const subtotalAfterDiscount = Math.max(0, subtotal - discount);
  const shippingFee = calculateShippingFee(subtotalAfterDiscount);
  const grandTotal = subtotalAfterDiscount + shippingFee;
  const vatAmount = Math.round((grandTotal * VAT_RATE) / (1 + VAT_RATE));

  return {
    subtotal,
    totalQuantity,
    discount,
    shippingFee,
    grandTotal,
    vatAmount,
  };
}
