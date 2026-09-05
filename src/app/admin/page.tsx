/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

'use client';

import React, { useState, useEffect } from 'react';
import {
  Wrench,
  Download,
  CheckCircle,
  Truck,
  Printer,
  Search,
  ExternalLink,
  Shield,
  Layers,
  Sparkles,
} from 'lucide-react';
import { getLocalOrders, updateLocalOrderStatus } from '@/lib/supabase/mockStore';
import type { Order, OrderStatus } from '@/types';
import { logger } from '@/lib/logger';

export default function AdminFulfillmentPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setOrders(getLocalOrders());
  }, []);

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    const updated = updateLocalOrderStatus(orderId, newStatus);
    if (updated) {
      setOrders(getLocalOrders());
    }
  };

  const handleSetTracking = (orderId: string) => {
    const trackingNo = prompt('Kargo takip numarasını giriniz:');
    if (!trackingNo) return;
    const carrier = prompt('Kargo firmasını giriniz (Örn: Yurtiçi Kargo, MNG, Aras):', 'Yurtiçi Kargo') || 'Yurtiçi Kargo';

    updateLocalOrderStatus(orderId, 'shipped', trackingNo, carrier);
    setOrders(getLocalOrders());
  };

  const filteredOrders = orders.filter((o) => {
    const matchesFilter = statusFilter === 'all' || o.status === statusFilter;
    const matchesQuery =
      o.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerEmail.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-stone-200 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-900 text-white">
              <Wrench className="h-4 w-4" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-stone-900 font-serif">
              Atölye & Üretim Operatör Paneli
            </h1>
          </div>
          <p className="mt-1 text-xs text-stone-500">
            Gelen siparişlerin orijinal baskı dosyalarını indirin, süblimasyon ve dijital tekstil baskı durumunu yönetin.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 shadow-sm">
            Toplam Sipariş: <strong>{orders.length}</strong>
          </span>
          <span className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900">
            Baskı Bekleyen: <strong>{orders.filter((o) => o.status === 'preparing_print' || o.status === 'in_production').length}</strong>
          </span>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all', label: 'Tümü' },
            { id: 'preparing_print', label: 'Baskı Hazırlığı' },
            { id: 'in_production', label: 'Baskıda' },
            { id: 'shipped', label: 'Kargolandı' },
            { id: 'delivered', label: 'Teslim Edildi' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setStatusFilter(f.id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                statusFilter === f.id
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'border border-stone-200 bg-white text-stone-600 hover:bg-stone-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-stone-400" />
          <input
            type="text"
            placeholder="Sipariş no veya müşteri ara..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-stone-300 py-1.5 pl-8 pr-3 text-xs focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800"
          />
        </div>
      </div>

      {/* Orders List */}
      <div className="mt-6 space-y-6">
        {mounted && filteredOrders.length > 0 ? (
          filteredOrders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-col gap-4 border-b border-stone-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-base font-bold text-stone-900">
                      {order.orderNumber}
                    </span>
                    <span className="text-xs text-stone-500">
                      • {new Date(order.createdAt).toLocaleString('tr-TR')}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-stone-600">
                    Müşteri: <strong>{order.customerName}</strong> ({order.customerEmail} • {order.customerPhone})
                  </p>
                  <p className="text-[11px] text-stone-500">
                    Adres: {order.shippingAddress.addressLine1}, {order.shippingAddress.district}/{order.shippingAddress.city}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                    className="rounded-xl border border-stone-300 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-stone-800 focus:border-amber-800 focus:outline-none"
                  >
                    <option value="pending">Ödeme Bekliyor</option>
                    <option value="paid">Ödeme Alındı</option>
                    <option value="preparing_print">Baskı Hazırlığı</option>
                    <option value="in_production">Baskıda / Üretimde</option>
                    <option value="shipped">Kargolandı</option>
                    <option value="delivered">Teslim Edildi</option>
                    <option value="cancelled">İptal Edildi</option>
                  </select>

                  <button
                    onClick={() => handleSetTracking(order.id)}
                    className="flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                  >
                    <Truck className="h-3.5 w-3.5" />
                    <span>Kargo No Gir</span>
                  </button>
                </div>
              </div>

              {/* Order Items & Download High-Res */}
              <div className="mt-4 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-stone-700">
                  Baskı Kalıpları & İndirme Dosyaları:
                </div>

                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-4 rounded-xl border border-stone-200 bg-stone-50/50 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative h-16 w-16 overflow-hidden rounded-lg border border-stone-300 bg-white">
                        <img
                          src={item.design.imageUrl}
                          alt={item.productName}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="text-xs">
                        <h4 className="font-bold text-stone-900">{item.productName}</h4>
                        <p className="text-stone-600">
                          Ebat: <strong>{item.selectedDimension.label}</strong>
                        </p>
                        <p className="text-amber-800">
                          Malzeme: {item.selectedMaterial.name}
                          {item.selectedEdgeFinish && ` • ${item.selectedEdgeFinish.name}`}
                        </p>
                        {item.design.customText && (
                          <p className="text-[11px] italic text-stone-600">
                            Yazılacak Metin: &quot;{item.design.customText}&quot; ({item.design.textColor || 'Beyaz'})
                          </p>
                        )}
                        <p className="text-[10px] text-stone-400">
                          Transform: Zoom {item.design.transform.zoom}x, Açı {item.design.transform.rotate}°, Filtre: {item.design.filterPreset || 'normal'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={item.design.imageUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-stone-800"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Baskı Dosyasını İndir (300 DPI)</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center text-stone-500">
            Kriterlere uygun sipariş bulunamadı.
          </div>
        )}
      </div>
    </div>
  );
}
