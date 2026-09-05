/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

'use client';

import React from 'react';
import Link from 'next/link';
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag, Sparkles } from 'lucide-react';
import type { CartItem } from '@/types';
import { calculateOrderSummary, FREE_SHIPPING_THRESHOLD } from '@/lib/pricing';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (itemId: string, newQty: number) => void;
  onRemoveItem: (itemId: string) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const summary = calculateOrderSummary(items);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - (summary.subtotal - summary.discount));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-stone-900/50 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <div className="flex w-screen max-w-md flex-col bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-stone-900" />
              <h2 className="text-base font-bold text-stone-900">Alışveriş Sepeti ({items.length})</h2>
            </div>
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
              aria-label="Kapat"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="border-b border-stone-100 bg-amber-50/70 px-6 py-2.5 text-xs text-amber-900">
            {remainingForFreeShipping > 0 ? (
              <span>
                Ücretsiz kargoya <strong>{remainingForFreeShipping} TL</strong> kaldı!
              </span>
            ) : (
              <span className="font-semibold text-emerald-800">
                🎉 Tebrikler! Siparişinizde kargo ÜCRETSİZ!
              </span>
            )}
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-4">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="rounded-full bg-stone-100 p-4 text-stone-400">
                  <ShoppingBag className="h-8 w-8" />
                </div>
                <h3 className="mt-4 text-sm font-bold text-stone-900">Sepetiniz Boş</h3>
                <p className="mt-1 max-w-xs text-xs text-stone-500">
                  Kendi fotoğrafınızı yükleyip kupa, halı veya paspas tasarlamak için stüdyoya gidin.
                </p>
                <Link
                  href="/studio"
                  onClick={onClose}
                  className="mt-5 flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-stone-800"
                >
                  <Sparkles className="h-4 w-4" />
                  Tasarım Stüdyosuna Başla
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-stone-100">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 py-4">
                    <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border border-stone-200 bg-stone-50">
                      {item.design.imageUrl ? (
                        <img
                          src={item.design.imageUrl}
                          alt={item.productName}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-stone-100 text-[10px] text-stone-400">
                          Baskı
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between">
                          <h4 className="text-xs font-bold text-stone-900">{item.productName}</h4>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="text-stone-400 hover:text-rose-600"
                            aria-label="Ürünü Sil"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="text-[11px] text-stone-500 mt-0.5">
                          {item.selectedDimension.label}
                        </p>
                        <p className="text-[11px] text-amber-800 font-medium">
                          {item.selectedMaterial.name}
                          {item.selectedEdgeFinish && ` • ${item.selectedEdgeFinish.name}`}
                        </p>
                        {item.design.customText && (
                          <p className="text-[10px] italic text-stone-600 mt-0.5">
                            Metin: &quot;{item.design.customText}&quot;
                          </p>
                        )}
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center rounded-lg border border-stone-200">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="p-1 text-stone-500 hover:bg-stone-50"
                            aria-label="Azalt"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold text-stone-800">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="p-1 text-stone-500 hover:bg-stone-50"
                            aria-label="Arttır"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="text-xs font-bold text-stone-900">
                          {item.unitPrice * item.quantity} TL
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t border-stone-200 bg-stone-50 p-6">
              <div className="space-y-1.5 text-xs text-stone-600">
                <div className="flex justify-between">
                  <span>Ara Toplam</span>
                  <span>{summary.subtotal} TL</span>
                </div>
                {summary.discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Çoklu Alım İndirimi</span>
                    <span>-{summary.discount} TL</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Kargo</span>
                  <span>{summary.shippingFee === 0 ? 'ÜCRETSİZ' : `${summary.shippingFee} TL`}</span>
                </div>
                <div className="flex justify-between border-t border-stone-200 pt-2 text-sm font-bold text-stone-900">
                  <span>Genel Toplam (KDV Dahil)</span>
                  <span>{summary.grandTotal} TL</span>
                </div>
              </div>

              <Link
                href="/checkout"
                onClick={onClose}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-stone-900 py-3 text-xs font-bold text-white shadow-lg transition hover:bg-stone-800"
              >
                <span>Siparişi Tamamla</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
