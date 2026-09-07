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
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag, Sparkles, CheckCircle2 } from 'lucide-react';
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
  const shippingPercent = Math.min(100, Math.round(((summary.subtotal - summary.discount) / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-6 sm:pl-10">
        <div className="flex w-screen max-w-md flex-col bg-white shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-stone-200/80 px-6 py-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-stone-100 text-stone-900">
                <ShoppingBag className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-stone-900 font-serif">Alışveriş Sepeti</h2>
                <p className="text-[11px] text-stone-500">{items.length} adet özel tasarım ürün</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="rounded-xl p-2 text-stone-400 hover:bg-stone-100 hover:text-stone-700 transition"
              aria-label="Kapat"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="border-b border-stone-100 bg-[#FAF7F2] px-6 py-3">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-stone-700">
                {remainingForFreeShipping > 0 ? (
                  <>Ücretsiz kargoya <strong>{remainingForFreeShipping} TL</strong> kaldı</>
                ) : (
                  <span className="flex items-center gap-1 text-emerald-800 font-bold">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Kargo Ücretsiz!
                  </span>
                )}
              </span>
              <span className="font-mono text-[11px] text-stone-500">%{shippingPercent}</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-600 to-emerald-600 transition-all duration-500"
                style={{ width: `${shippingPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center p-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-stone-100 text-stone-400">
                  <ShoppingBag className="h-8 w-8" />
                </div>
                <h3 className="mt-4 text-base font-bold text-stone-900 font-serif">Sepetiniz Boş</h3>
                <p className="mt-1 max-w-xs text-xs text-stone-500 leading-relaxed">
                  Kendi fotoğrafınızı yükleyip kupa, halı veya paspas tasarlamak için stüdyoya gidin.
                </p>
                <Link
                  href="/studio"
                  onClick={onClose}
                  className="mt-6 flex items-center gap-2 rounded-2xl bg-stone-900 px-6 py-3 text-xs font-bold text-white shadow-md transition hover:bg-stone-800"
                >
                  <Sparkles className="h-4 w-4 text-amber-400" />
                  <span>Tasarım Stüdyosuna Başla</span>
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-stone-100">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 py-4">
                    <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-2xl border border-stone-200 bg-stone-50 shadow-xs">
                      {item.design.imageUrl ? (
                        <img
                          src={item.design.imageUrl}
                          alt={item.productName}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-stone-100 text-[10px] text-stone-400 font-semibold">
                          Baskı
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between">
                          <h4 className="text-xs font-bold text-stone-900 font-serif">{item.productName}</h4>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="text-stone-400 hover:text-rose-600 transition p-1"
                            aria-label="Ürünü Sil"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="text-[11px] text-stone-500 mt-0.5">
                          {item.selectedDimension.label}
                        </p>
                        <p className="text-[11px] text-amber-900 font-medium">
                          {item.selectedMaterial.name}
                          {item.selectedEdgeFinish && ` • ${item.selectedEdgeFinish.name}`}
                        </p>
                        {item.design.customText && (
                          <p className="text-[10px] italic text-stone-600 mt-0.5">
                            Yazı: &quot;{item.design.customText}&quot;
                          </p>
                        )}
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center rounded-xl border border-stone-200 bg-stone-50">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="p-1.5 text-stone-500 hover:bg-white rounded-l-xl transition"
                            aria-label="Azalt"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-stone-800">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="p-1.5 text-stone-500 hover:bg-white rounded-r-xl transition"
                            aria-label="Arttır"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="text-sm font-extrabold text-stone-900 font-serif">
                          {item.unitPrice * item.quantity} TL
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Drawer Footer Summary */}
          {items.length > 0 && (
            <div className="border-t border-stone-200/80 bg-stone-50/80 p-6">
              <div className="space-y-2 text-xs text-stone-600">
                <div className="flex justify-between">
                  <span>Ara Toplam</span>
                  <span className="font-semibold">{summary.subtotal} TL</span>
                </div>
                {summary.discount > 0 && (
                  <div className="flex justify-between text-emerald-800 font-semibold">
                    <span>Çoklu Alım İndirimi</span>
                    <span>-{summary.discount} TL</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Kargo Bedeli</span>
                  <span className="font-semibold text-stone-900">
                    {summary.shippingFee === 0 ? (
                      <span className="text-emerald-700 font-bold">ÜCRETSİZ</span>
                    ) : (
                      `${summary.shippingFee} TL`
                    )}
                  </span>
                </div>
                <div className="flex justify-between border-t border-stone-200 pt-3 text-base font-black text-stone-900 font-serif">
                  <span>Genel Toplam (KDV Dahil)</span>
                  <span>{summary.grandTotal} TL</span>
                </div>
              </div>

              <Link
                href="/checkout"
                onClick={onClose}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-stone-900 py-3.5 text-xs font-bold text-white shadow-xl transition-all hover:bg-stone-800 hover:scale-101"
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
