/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import type { CartItem, Order, OrderStatus } from '@/types';
import { logger } from '@/lib/logger';

const STORAGE_KEY_ORDERS = 'custom_rugs_local_orders';
const STORAGE_KEY_CART = 'custom_rugs_cart';
const STORAGE_KEY_USER = 'custom_rugs_auth_user';

export interface LocalUser {
  id: string;
  email: string;
  name: string;
  role: 'customer' | 'operator' | 'admin';
}

const DEFAULT_ORDERS: Order[] = [
  {
    id: 'ord-demo-001',
    orderNumber: 'CR-89210',
    userId: 'usr-demo-01',
    customerName: 'Ahmet Yılmaz',
    customerEmail: 'ahmet@example.com',
    customerPhone: '+90 (532) 123 4567',
    shippingAddress: {
      fullName: 'Ahmet Yılmaz',
      addressLine1: 'Bağdat Caddesi No: 142/5',
      city: 'İstanbul',
      district: 'Kadıköy',
      postalCode: '34728',
      country: 'Türkiye',
    },
    items: [
      {
        id: 'item-1',
        productId: 'prod-rug-01',
        productName: 'Artisan Custom Printed Area Rug',
        productCategory: 'rug',
        basePrice: 650,
        unitPrice: 1230,
        quantity: 1,
        totalPrice: 1230,
        selectedDimension: { label: '120 x 180 cm (Standard Living Room)', widthCm: 120, heightCm: 180, priceMultiplier: 1.8 },
        selectedMaterial: { id: 'mat-chenille', name: 'Velvet Chenille Texture', description: 'Silky smooth', extraCost: 0 },
        selectedEdgeFinish: { id: 'edge-fringe', name: 'Hand-knotted Ecru Fringe (Püsküllü)', extraCost: 60 },
        design: {
          id: 'dsg-1',
          productId: 'prod-rug-01',
          imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&q=80',
          transform: { zoom: 1, rotate: 0, x: 0, y: 0 },
          filterPreset: 'normal',
          createdAt: new Date().toISOString(),
        },
      },
    ],
    totalAmount: 1230,
    currency: 'TRY',
    status: 'in_production',
    paymentStatus: 'paid',
    trackingNumber: 'YRT-94182941',
    shippingCarrier: 'Yurtiçi Kargo',
    notes: 'Please ensure ecru fringe edges are reinforced.',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 4).toISOString(),
  },
  {
    id: 'ord-demo-002',
    orderNumber: 'CR-89211',
    userId: 'usr-demo-02',
    customerName: 'Elif Demir',
    customerEmail: 'elif@example.com',
    customerPhone: '+90 (555) 987 6543',
    shippingAddress: {
      fullName: 'Elif Demir',
      addressLine1: 'Tunalı Hilmi Cad. No: 28/3',
      city: 'Ankara',
      district: 'Çankaya',
      postalCode: '06680',
      country: 'Türkiye',
    },
    items: [
      {
        id: 'item-2',
        productId: 'prod-mug-01',
        productName: 'Ceramic Artisan Coffee Mug',
        productCategory: 'mug',
        basePrice: 180,
        unitPrice: 215,
        quantity: 2,
        totalPrice: 430,
        selectedDimension: { label: 'Standard 330 ml (11 oz)', widthCm: 20, heightCm: 9, priceMultiplier: 1.0 },
        selectedMaterial: { id: 'mat-matte', name: 'Matte Satin Finish', description: 'Velvet touch', extraCost: 35 },
        design: {
          id: 'dsg-2',
          productId: 'prod-mug-01',
          imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&q=80',
          transform: { zoom: 1.1, rotate: 0, x: 0, y: 0 },
          customText: 'Coffee First ☕',
          filterPreset: 'normal',
          createdAt: new Date().toISOString(),
        },
      },
    ],
    totalAmount: 509,
    currency: 'TRY',
    status: 'preparing_print',
    paymentStatus: 'paid',
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
];

export function getLocalOrders(): Order[] {
  if (typeof window === 'undefined') return DEFAULT_ORDERS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_ORDERS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(DEFAULT_ORDERS));
      return DEFAULT_ORDERS;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_ORDERS;
  }
}

export function saveLocalOrder(order: Order): void {
  if (typeof window === 'undefined') return;
  try {
    const orders = getLocalOrders();
    orders.unshift(order);
    localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(orders));
    logger.audit('ORDER_SAVED_LOCAL', `Order ${order.orderNumber} stored in local state`, {
      metadata: { orderNumber: order.orderNumber, total: order.totalAmount },
    });
  } catch (error) {
    logger.error('ORDER_SAVE_ERROR', 'Failed to store local order', {
      metadata: { error: String(error) },
    });
  }
}

export function updateLocalOrderStatus(
  orderId: string,
  status: OrderStatus,
  trackingNumber?: string,
  shippingCarrier?: string
): Order | null {
  if (typeof window === 'undefined') return null;
  try {
    const orders = getLocalOrders();
    const target = orders.find((o) => o.id === orderId || o.orderNumber === orderId);
    if (target) {
      target.status = status;
      if (trackingNumber) target.trackingNumber = trackingNumber;
      if (shippingCarrier) target.shippingCarrier = shippingCarrier;
      target.updatedAt = new Date().toISOString();
      localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(orders));
      logger.audit('ORDER_STATUS_UPDATED', `Order ${target.orderNumber} updated to ${status}`, {
        metadata: { orderNumber: target.orderNumber, status, trackingNumber },
      });
      return target;
    }
  } catch (error) {
    logger.error('ORDER_UPDATE_ERROR', 'Failed to update order status', {
      metadata: { error: String(error) },
    });
  }
  return null;
}

export function getLocalCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CART);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveLocalCart(items: CartItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY_CART, JSON.stringify(items));
  } catch (error) {
    logger.error('CART_SAVE_ERROR', 'Failed to save cart items', {
      metadata: { error: String(error) },
    });
  }
}

export function getLocalUser(): LocalUser | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_USER);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveLocalUser(user: LocalUser | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (user) {
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY_USER);
    }
  } catch (error) {
    logger.error('USER_SAVE_ERROR', 'Failed to update local user session', {
      metadata: { error: String(error) },
    });
  }
}
