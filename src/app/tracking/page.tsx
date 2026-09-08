/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Search,
  PackageCheck,
  Truck,
  CheckCircle2,
  Clock,
  Printer,
  ShieldCheck,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { getLocalOrders } from '@/lib/supabase/mockStore';
import type { Order, OrderStatus } from '@/types';

const STAGES: Array<{
  status: OrderStatus;
  label: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { status: 'paid', label: 'Sipariş Alındı', desc: 'Ödeme onaylandı', icon: CheckCircle2 },
  { status: 'preparing_print', label: 'Baskı Hazırlığı', desc: '300 DPI dosya hazırlandı', icon: Clock },
  { status: 'in_production', label: 'Baskıda / Üretimde', desc: 'Tekstil & UV makinesinde', icon: Printer },
  { status: 'shipped', label: 'Kargoya Verildi', desc: 'Kurye takipte', icon: Truck },
  { status: 'delivered', label: 'Teslim Edildi', desc: 'Adrese ulaştı', icon: PackageCheck },
];

function getStageIndex(status: OrderStatus): number {
  switch (status) {
    case 'pending':
    case 'paid':
      return 0;
    case 'preparing_print':
      return 1;
    case 'in_production':
      return 2;
    case 'shipped':
      return 3;
    case 'delivered':
      return 4;
    default:
      return 0;
  }
}

function TrackingContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('orderNumber') || '';

  const [query, setQuery] = useState(initialQuery);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    if (initialQuery) {
      handleSearch(initialQuery);
    } else {
      // Auto-load the first available order for pleasant out-of-the-box demo
      const orders = getLocalOrders();
      if (orders.length > 0) {
        setCurrentOrder(orders[0]);
        setQuery(orders[0].orderNumber);
      }
    }
  }, [initialQuery]);

  const handleSearch = (searchTerm: string) => {
    setHasSearched(true);
    const clean = searchTerm.trim().toUpperCase();
    const orders = getLocalOrders();
    const match = orders.find(
      (o) =>
        o.orderNumber.toUpperCase() === clean ||
        o.customerEmail.toLowerCase() === searchTerm.trim().toLowerCase()
    );
    setCurrentOrder(match || null);
  };

  const currentStageIndex = currentOrder ? getStageIndex(currentOrder.status) : 0;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-3xl bg-amber-100 text-amber-900 shadow-sm mb-3">
          <PackageCheck className="h-7 w-7" />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 font-serif sm:text-4xl">
          Canlı Sipariş & Üretim Takibi
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
          Kişiye özel baskılı siparişinizin atölyemizdeki hazırlık, dijital baskı ve kargo aşamalarını anlık olarak buradan takip edebilirsiniz.
        </p>

        {/* Search Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch(query);
          }}
          className="mx-auto mt-6 flex max-w-md items-center gap-2"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Sipariş No (Örn: CR-89210) veya E-Posta"
              className="w-full rounded-2xl border border-stone-300 py-3 pl-10 pr-4 text-xs font-semibold focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800 transition shadow-xs"
            />
          </div>
          <button
            type="submit"
            className="rounded-2xl bg-stone-900 px-6 py-3 text-xs font-bold text-white transition hover:bg-stone-800 shadow-md"
          >
            Sorgula
          </button>
        </form>

        {/* Demo Order Pills for Instant Testing */}
        <div className="mt-3 flex items-center justify-center gap-2 text-xs text-stone-500">
          <span>Örnek Siparişler:</span>
          {['CR-89210', 'CR-89211'].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => {
                setQuery(num);
                handleSearch(num);
              }}
              className="font-mono text-xs font-bold text-amber-900 underline hover:text-amber-700"
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      {/* Result Card */}
      <div className="mt-10">
        {currentOrder ? (
          <div className="rounded-[36px] border border-stone-200/90 bg-white p-6 sm:p-10 shadow-lg">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-stone-100 pb-5">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-800">
                  Sipariş Bilgisi
                </span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <h2 className="text-2xl font-black text-stone-900 font-serif">
                    {currentOrder.orderNumber}
                  </h2>
                  <span className="text-xs text-stone-400">
                    ({new Date(currentOrder.createdAt).toLocaleDateString('tr-TR')})
                  </span>
                </div>
                <p className="text-xs text-stone-600 mt-1">
                  Alıcı: <strong>{currentOrder.customerName}</strong> • {currentOrder.customerEmail}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                  Ödeme Onaylandı
                </span>
                {currentOrder.trackingNumber ? (
                  <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-bold text-stone-800 border border-stone-200">
                    {currentOrder.shippingCarrier}: {currentOrder.trackingNumber}
                  </span>
                ) : (
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                    Üretim Aşaması
                  </span>
                )}
              </div>
            </div>

            {/* STAGE TRACKER BAR */}
            <div className="mt-10">
              <div className="relative">
                {/* Connecting Line */}
                <div className="absolute left-6 right-6 top-5 hidden sm:block h-1 bg-stone-100 rounded-full" />
                <div
                  className="absolute left-6 top-5 hidden sm:block h-1 bg-amber-700 rounded-full transition-all duration-700"
                  style={{
                    width: `${(currentStageIndex / (STAGES.length - 1)) * 100}%`,
                  }}
                />

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-5 relative z-10">
                  {STAGES.map((stage, idx) => {
                    const isDone = idx <= currentStageIndex;
                    const isCurrent = idx === currentStageIndex;
                    const Icon = stage.icon;

                    return (
                      <div key={stage.status} className="flex flex-row items-center gap-3.5 sm:flex-col sm:text-center">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-2xl border-2 transition-all duration-300 ${
                            isDone
                              ? 'border-amber-700 bg-amber-700 text-white shadow-md'
                              : 'border-stone-200 bg-white text-stone-400'
                          } ${isCurrent ? 'ring-4 ring-amber-300/60 scale-105' : ''}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p
                            className={`text-xs font-bold ${
                              isDone ? 'text-stone-900' : 'text-stone-400'
                            }`}
                          >
                            {stage.label}
                          </p>
                          <p className="text-[10px] text-stone-500 mt-0.5">{stage.desc}</p>
                          {isCurrent && (
                            <span className="mt-1 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-bold text-amber-950">
                              Güncel Aşama
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Ordered Custom Items */}
            <div className="mt-12 border-t border-stone-100 pt-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-stone-800">
                Sipariş Edilen Tasarımlar & Ürünler
              </h3>
              <div className="mt-4 space-y-3.5">
                {currentOrder.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 rounded-2xl border border-stone-200/80 bg-stone-50/60 p-4"
                  >
                    <img
                      src={item.design.imageUrl}
                      alt={item.productName}
                      className="h-16 w-16 rounded-xl object-cover border border-stone-300 shadow-xs"
                    />
                    <div className="flex-1 text-xs">
                      <h4 className="font-bold text-stone-900 font-serif">{item.productName}</h4>
                      <p className="text-stone-600 mt-0.5">
                        {item.selectedDimension.label} • {item.selectedMaterial.name}
                        {item.selectedEdgeFinish && ` (${item.selectedEdgeFinish.name})`}
                      </p>
                      {item.design.customText && (
                        <p className="italic text-stone-700 text-[11px]">
                          Özel Yazı: &quot;{item.design.customText}&quot;
                        </p>
                      )}
                    </div>
                    <div className="text-right text-xs">
                      <div className="font-extrabold text-stone-900 font-serif">{item.totalPrice} TL</div>
                      <div className="text-stone-500 text-[11px]">{item.quantity} Adet</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : hasSearched ? (
          <div className="rounded-3xl border border-stone-200 bg-white p-12 text-center shadow-sm">
            <AlertCircle className="mx-auto h-10 w-10 text-amber-600 mb-2" />
            <h3 className="text-base font-bold text-stone-900 font-serif">Sipariş Bulunamadı</h3>
            <p className="mt-1 text-xs text-stone-500">
              Lütfen sipariş numaranızı (Örn: CR-89210) veya verdiğiniz e-posta adresini kontrol edin.
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default function TrackingPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-amber-800 border-t-transparent" />
        </div>
      }
    >
      <TrackingContent />
    </Suspense>
  );
}
