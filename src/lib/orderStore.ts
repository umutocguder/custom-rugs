/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import { useState, useEffect, useCallback } from 'react';
import type { WhatsAppOrderRequest } from '@/types';

const STORAGE_KEY = 'asanat_whatsapp_orders_v1';
const UPDATE_EVENT_NAME = 'asanat_orders_changed';

export function getWhatsAppOrders(): WhatsAppOrderRequest[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveWhatsAppOrder(order: Omit<WhatsAppOrderRequest, 'id' | 'orderNumber' | 'createdAt' | 'status'> & { id?: string; orderNumber?: string }): WhatsAppOrderRequest {
  const current = getWhatsAppOrders();
  const orderNumber = order.orderNumber || `AS-${Math.floor(100000 + Math.random() * 900000)}`;
  const id = order.id || `ord-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`;
  
  const newOrder: WhatsAppOrderRequest = {
    ...order,
    id,
    orderNumber,
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  const updated = [newOrder, ...current];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event(UPDATE_EVENT_NAME));
  } catch (err) {
    console.error('Failed to save order to localStorage:', err);
  }

  return newOrder;
}

export function updateWhatsAppOrderStatus(id: string, status: WhatsAppOrderRequest['status']): boolean {
  const current = getWhatsAppOrders();
  const index = current.findIndex((o) => o.id === id);
  if (index === -1) return false;
  current[index].status = status;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
    window.dispatchEvent(new Event(UPDATE_EVENT_NAME));
    return true;
  } catch {
    return false;
  }
}

export function useWhatsAppOrders() {
  const [orders, setOrders] = useState<WhatsAppOrderRequest[]>(() => getWhatsAppOrders());

  const reload = useCallback(() => {
    setOrders(getWhatsAppOrders());
  }, []);

  useEffect(() => {
    reload();

    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) reload();
    };
    const handleCustom = () => reload();

    window.addEventListener('storage', handleStorage);
    window.addEventListener(UPDATE_EVENT_NAME, handleCustom);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(UPDATE_EVENT_NAME, handleCustom);
    };
  }, [reload]);

  return {
    orders,
    saveWhatsAppOrder,
    updateWhatsAppOrderStatus,
    reload,
  };
}
