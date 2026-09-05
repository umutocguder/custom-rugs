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
} from 'lucide-react';
import { getLocalOrders } from '@/lib/supabase/mockStore';
import type { Order, OrderStatus } from '@/types';

const STAGES: Array<{ status: OrderStatus; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { status: 'paid', label: 'Sipariş Alındı', icon: CheckCircle2 },
  { status: 'preparing_print', label: 'Baskı Hazırlığı', icon: Clock },
  { status: 'in_production', label: 'Baskıda / Üretimde', icon: Printer },
  { status: 'shipped', label: 'Kargoya Verildi', icon: Truck },
  { status: 'delivered', label: 'Teslim Edildi', icon: PackageCheck },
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
      <div className="text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-900">
          <PackageCheck className="h-6 w-6" />
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 font-serif">
          Canlı Sipariş & Üretim Takibi
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-stone-500">
          Özel baskılı siparişinizin anlık üretim ve kargo aşamasını buradan takip edin.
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
              className="w-full rounded-2xl border border-stone-300 py-2.5 pl-10 pr-4 text-xs font-medium focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800"
            />
          </div>
          <button
            type="submit"
            className="rounded-2xl bg-stone-900 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-stone-800"
          >
            Sorgula
          </button>
        </form>
      </div>

      {/* Result Section */}
      <div className="mt-10">
        {currentOrder ? (
          <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-stone-100 pb-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-800">
                  Sipariş Detayı
                </span>
                <h2 className="text-xl font-bold text-stone-900">
                  {currentOrder.orderNumber}
                </h2>
                <p className="text-xs text-stone-500">
                  Sipariş Tarihi: {new Date(currentOrder.createdAt).toLocaleDateString('tr-TR')}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                  Ödeme Onaylandı
                </span>
                {currentOrder.trackingNumber && (
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">
                    {currentOrder.shippingCarrier}: {currentOrder.trackingNumber}
                  </span>
                )}
              </div>
            </div>

            {/* STAGE TRACKER BAR */}
            <div className="mt-8">
              <div className="relative">
                {/* Connecting Line */}
                <div className="absolute left-6 right-6 top-5 hidden sm:block h-0.5 bg-stone-200" />
                <div
                  className="absolute left-6 top-5 hidden sm:block h-0.5 bg-amber-700 transition-all duration-500"
                  style={{
                    width: `${(currentStageIndex / (STAGES.length - 1)) * 100}%`,
                  }}
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-5 relative z-10">
                  {STAGES.map((stage, idx) => {
                    const isDone = idx <= currentStageIndex;
                    const isCurrent = idx === currentStageIndex;
                    const Icon = stage.icon;

                    return (
                      <div key={stage.status} className="flex flex-row items-center gap-3 sm:flex-col sm:text-center">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition ${
                            isDone
                              ? 'border-amber-700 bg-amber-700 text-white shadow-md'
                              : 'border-stone-300 bg-white text-stone-400'
                          } ${isCurrent ? 'ring-4 ring-amber-200' : ''}`}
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
                          {isCurrent && (
                            <span className="inline-block rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-900">
                              Şu anki aşama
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
            <div className="mt-10 border-t border-stone-100 pt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-800">
                Sipariş Edilen Özel Tasarımlar
              </h3>
              <div className="mt-4 space-y-4">
                {currentOrder.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 rounded-2xl border border-stone-100 bg-stone-50/50 p-3.5"
                  >
                    <img
                      src={item.design.imageUrl}
                      alt={item.productName}
                      className="h-16 w-16 rounded-xl object-cover border border-stone-200"
                    />
                    <div className="flex-1 text-xs">
                      <h4 className="font-bold text-stone-900">{item.productName}</h4>
                      <p className="text-stone-500 mt-0.5">
                        {item.selectedDimension.label} • {item.selectedMaterial.name}
                        {item.selectedEdgeFinish && ` (${item.selectedEdgeFinish.name})`}
                      </p>
                      {item.design.customText && (
                        <p className="italic text-stone-600">
                          Baskı Metni: &quot;{item.design.customText}&quot;
                        </p>
                      )}
                    </div>
                    <div className="text-right text-xs">
                      <div className="font-bold text-stone-900">{item.totalPrice} TL</div>
                      <div className="text-stone-400 text-[11px]">{item.quantity} Adet</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : hasSearched ? (
          <div className="rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-sm">
            <AlertCircle className="mx-auto h-8 w-8 text-amber-600" />
            <h3 className="mt-3 text-sm font-bold text-stone-900">Sipariş Bulunamadı</h3>
            <p className="mt-1 text-xs text-stone-500">
              Lütfen sipariş numaranızı (Örn: CR-89210) veya sipariş sırasında verdiğiniz e-posta adresini kontrol edin.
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
