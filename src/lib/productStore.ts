/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import { useState, useEffect, useCallback } from 'react';
import type { Product } from '@/types';
import { PRODUCTS as DEFAULT_PRODUCTS } from '@/lib/mockData';

const STORAGE_KEY = 'asanat_custom_products_v3';
const UPDATE_EVENT_NAME = 'asanat_products_changed';

export function getStoredProducts(): Product[] {
  if (typeof window === 'undefined') {
    return DEFAULT_PRODUCTS;
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PRODUCTS));
      return DEFAULT_PRODUCTS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return DEFAULT_PRODUCTS;
  } catch {
    return DEFAULT_PRODUCTS;
  }
}

export function saveStoredProducts(products: Product[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    window.dispatchEvent(new Event(UPDATE_EVENT_NAME));
  } catch (err) {
    console.error('Failed to save products:', err);
  }
}

export function addProduct(productData: Omit<Product, 'id'> & { id?: string }): Product {
  const current = getStoredProducts();
  const id = productData.id || `prod-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`;
  const newProduct: Product = {
    ...productData,
    id,
  };
  const updated = [newProduct, ...current];
  saveStoredProducts(updated);
  return newProduct;
}

export function updateProduct(id: string, updates: Partial<Product>): Product | null {
  const current = getStoredProducts();
  const index = current.findIndex((p) => p.id === id);
  if (index === -1) return null;
  const updatedProduct: Product = { ...current[index], ...updates };
  current[index] = updatedProduct;
  saveStoredProducts(current);
  return updatedProduct;
}

export function deleteProduct(id: string): boolean {
  const current = getStoredProducts();
  const filtered = current.filter((p) => p.id !== id);
  if (filtered.length === current.length) return false;
  saveStoredProducts(filtered);
  return true;
}

export function resetProductsToDefault(): Product[] {
  saveStoredProducts(DEFAULT_PRODUCTS);
  return DEFAULT_PRODUCTS;
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>(() => {
    return getStoredProducts();
  });

  const reload = useCallback(() => {
    setProducts(getStoredProducts());
  }, []);

  useEffect(() => {
    reload();

    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        reload();
      }
    };

    const handleCustomEvent = () => {
      reload();
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener(UPDATE_EVENT_NAME, handleCustomEvent);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(UPDATE_EVENT_NAME, handleCustomEvent);
    };
  }, [reload]);

  return {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    resetProductsToDefault,
    reload,
  };
}
