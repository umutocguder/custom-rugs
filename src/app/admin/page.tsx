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
  X,
  Clock,
} from 'lucide-react';
import { getLocalOrders, updateLocalOrderStatus } from '@/lib/supabase/mockStore';
import type { Order, OrderStatus } from '@/types';
import { logger } from '@/lib/logger';

export default function AdminFulfillmentPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);

  // Modal state for entering tracking information without ugly browser prompt()
  const [trackingModalOrder, setTrackingModalOrder] = useState<Order | null>(null);
  const [trackingCarrierInput, setTrackingCarrierInput] = useState('Yurtiçi Kargo');
  const [trackingNumberInput, setTrackingNumberInput] = useState('');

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

  const openTrackingModal = (order: Order) => {
    setTrackingModalOrder(order);
    setTrackingCarrierInput(order.shippingCarrier || 'Yurtiçi Kargo');
    setTrackingNumberInput(order.trackingNumber || '');
  };

  const handleSaveTracking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingModalOrder || !trackingNumberInput.trim()) return;

    updateLocalOrderStatus(
      trackingModalOrder.id,
      'shipped',
      trackingNumberInput.trim(),
      trackingCarrierInput.trim()
    );
    setOrders(getLocalOrders());
    setTrackingModalOrder(null);
  };

  const filteredOrders = orders.filter((o) => {
    const matchesFilter = statusFilter === 'all' || o.status === statusFilter;
    const matchesQuery =
      o.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerEmail.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesQuery;
  });

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'paid':
        return <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-800">Ödeme Alındı</span>;
      case 'preparing_print':
        return <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900">Baskı Hazırlığı</span>;
      case 'in_production':
        return <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-900">Baskıda / Üretimde</span>;
      case 'shipped':
        return <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">Kargolandı</span>;
      case 'delivered':
        return <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-bold text-stone-800">Teslim Edildi</span>;
      default:
        return <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-bold text-stone-600">{status}</span>;
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-stone-200/80 pb-6">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-stone-900 text-white shadow-sm">
              <Wrench className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-stone-900 font-serif">
                Atölye & Üretim Operatör Paneli
              </h1>
              <p className="text-xs text-stone-500">
                Gelen siparişlerin orijinal baskı dosyalarını indirin, süblimasyon ve dijital tekstil baskı durumunu yönetin.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="rounded-2xl border border-stone-200 bg-white px-4 py-2 text-xs font-semibold text-stone-700 shadow-xs">
            Toplam Sipariş: <strong>{orders.length}</strong>
          </span>
          <span className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-900 shadow-xs">
            Baskı Bekleyen: <strong>{orders.filter((o) => o.status === 'preparing_print' || o.status === 'in_production').length}</strong>
          </span>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: 'Tüm Siparişler' },
            { id: 'preparing_print', label: 'Baskı Hazırlığı' },
            { id: 'in_production', label: 'Baskıda' },
            { id: 'shipped', label: 'Kargolandı' },
            { id: 'delivered', label: 'Teslim Edildi' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setStatusFilter(f.id)}
              className={`rounded-2xl px-4 py-2 text-xs font-bold transition-all ${
                statusFilter === f.id
                  ? 'bg-stone-900 text-white shadow-md'
                  : 'border border-stone-200 bg-white text-stone-600 hover:bg-stone-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
          <input
            type="text"
            placeholder="Sipariş no veya müşteri ara..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-2xl border border-stone-300 py-2.5 pl-10 pr-4 text-xs font-medium focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800"
          />
        </div>
      </div>

      {/* Orders List */}
      <div className="mt-8 space-y-6">
        {mounted && filteredOrders.length > 0 ? (
          filteredOrders.map((order) => (
            <div
              key={order.id}
              className="rounded-3xl border border-stone-200/90 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="flex flex-col gap-4 border-b border-stone-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-base font-extrabold text-stone-900">
                      {order.orderNumber}
                    </span>
                    {getStatusBadge(order.status)}
                    <span className="text-xs text-stone-400">
                      • {new Date(order.createdAt).toLocaleString('tr-TR')}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-stone-700">
                    Müşteri: <strong>{order.customerName}</strong> ({order.customerEmail} • {order.customerPhone})
                  </p>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    Adres: {order.shippingAddress.addressLine1}, {order.shippingAddress.district}/{order.shippingAddress.city}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                    className="rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2 text-xs font-bold text-stone-800 focus:border-amber-800 focus:outline-none"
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
                    type="button"
                    onClick={() => openTrackingModal(order)}
                    className="flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 shadow-xs"
                  >
                    <Truck className="h-3.5 w-3.5 text-amber-700" />
                    <span>{order.trackingNumber ? 'Takip No Düzenle' : 'Kargo No Gir'}</span>
                  </button>
                </div>
              </div>

              {/* Order Items & High-Res Download Buttons */}
              <div className="mt-5 space-y-3.5">
                <div className="text-xs font-bold uppercase tracking-wider text-stone-600">
                  Baskı Kalıpları & İndirme Dosyaları:
                </div>

                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-4 rounded-2xl border border-stone-200 bg-stone-50/60 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative h-20 w-20 overflow-hidden rounded-xl border border-stone-300 bg-white shadow-xs">
                        <img
                          src={item.design.imageUrl}
                          alt={item.productName}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="text-xs space-y-1">
                        <h4 className="font-bold text-stone-900 font-serif">{item.productName}</h4>
                        <p className="text-stone-600">
                          Ebat: <strong>{item.selectedDimension.label}</strong>
                        </p>
                        <p className="text-amber-900 font-medium">
                          Malzeme: {item.selectedMaterial.name}
                          {item.selectedEdgeFinish && ` • ${item.selectedEdgeFinish.name}`}
                        </p>
                        {item.design.customText && (
                          <p className="text-[11px] italic text-stone-700">
                            Basılacak Metin: &quot;{item.design.customText}&quot; ({item.design.textColor || 'Beyaz'})
                          </p>
                        )}
                        <p className="text-[10px] text-stone-400">
                          Zoom: %{Math.round(item.design.transform.zoom * 100)} | Açı: {item.design.transform.rotate}° | Filtre: {item.design.filterPreset || 'Doğal'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={item.design.imageUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 rounded-2xl bg-stone-900 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-stone-800 transition"
                      >
                        <Download className="h-4 w-4 text-amber-400" />
                        <span>Baskı Dosyasını İndir (300 DPI)</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-3xl border border-stone-200 bg-white p-16 text-center text-stone-500">
            Kriterlere uygun sipariş bulunamadı.
          </div>
        )}
      </div>

      {/* Clean In-App Modal for Entering Shipping Tracking (replaces ugly browser prompt) */}
      {trackingModalOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <div className="flex items-center gap-2">
                <Truck className="h-5 w-5 text-amber-800" />
                <h3 className="text-base font-bold text-stone-900 font-serif">
                  Kargo Takip Bilgisi Gir
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setTrackingModalOrder(null)}
                className="rounded-lg p-1.5 text-stone-400 hover:bg-stone-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveTracking} className="mt-4 space-y-4">
              <div className="text-xs text-stone-600">
                Sipariş: <strong className="font-mono text-stone-900">{trackingModalOrder.orderNumber}</strong> ({trackingModalOrder.customerName})
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700">Kargo Firması</label>
                <select
                  value={trackingCarrierInput}
                  onChange={(e) => setTrackingCarrierInput(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-xs font-semibold text-stone-800 focus:border-amber-800 focus:outline-none"
                >
                  <option value="Yurtiçi Kargo">Yurtiçi Kargo</option>
                  <option value="MNG Kargo">MNG Kargo</option>
                  <option value="Aras Kargo">Aras Kargo</option>
                  <option value="Sürat Kargo">Sürat Kargo</option>
                  <option value="PTT Kargo">PTT Kargo</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700">Kargo Takip Numarası</label>
                <input
                  type="text"
                  required
                  placeholder="Örn: YRT-94182941"
                  value={trackingNumberInput}
                  onChange={(e) => setTrackingNumberInput(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-xs font-mono focus:border-amber-800 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setTrackingModalOrder(null)}
                  className="rounded-xl border border-stone-300 px-4 py-2 text-xs font-medium text-stone-600 hover:bg-stone-50"
                >
                  Vazgeç
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-stone-900 px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-stone-800"
                >
                  Kaydet ve Kargolandı Yap
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
