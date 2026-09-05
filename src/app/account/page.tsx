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
import Link from 'next/link';
import { User, Package, LogOut, Sparkles, Truck } from 'lucide-react';
import { getLocalUser, getLocalOrders, saveLocalUser, type LocalUser } from '@/lib/supabase/mockStore';
import type { Order } from '@/types';
import { useCart } from '@/context/CartContext';

export default function AccountPage() {
  const { setIsAuthOpen } = useCart();
  const [user, setUser] = useState<LocalUser | null>(null);
  const [userOrders, setUserOrders] = useState<Order[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const curr = getLocalUser();
    setUser(curr);
    if (curr) {
      const orders = getLocalOrders();
      const matched = orders.filter(
        (o) => o.userId === curr.id || o.customerEmail === curr.email
      );
      setUserOrders(matched);
    }
  }, []);

  const handleLogout = () => {
    saveLocalUser(null);
    setUser(null);
    window.location.reload();
  };

  if (mounted && !user) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-stone-100 text-stone-700">
          <User className="h-7 w-7" />
        </div>
        <h2 className="mt-4 text-2xl font-bold text-stone-900 font-serif">
          Giriş Yapmanız Gerekiyor
        </h2>
        <p className="mt-2 text-xs text-stone-500">
          Kayıtlı tasarımlarınızı ve geçmiş siparişlerinizi görüntülemek için lütfen hesabınıza giriş yapın.
        </p>
        <button
          onClick={() => setIsAuthOpen(true)}
          className="mt-6 inline-flex rounded-xl bg-stone-900 px-6 py-2.5 text-xs font-bold text-white hover:bg-stone-800"
        >
          Giriş Yap / Kayıt Ol
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      {/* User Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-900 text-xl font-bold">
            {user?.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-stone-900">{user?.name}</h1>
              <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[10px] font-bold text-stone-700 uppercase">
                {user?.role}
              </span>
            </div>
            <p className="text-xs text-stone-500">{user?.email}</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 rounded-xl border border-stone-200 px-4 py-2 text-xs font-semibold text-stone-600 hover:bg-stone-50 hover:text-rose-600"
        >
          <LogOut className="h-4 w-4" />
          <span>Çıkış Yap</span>
        </button>
      </div>

      {/* Orders */}
      <div className="mt-10">
        <h2 className="text-base font-bold text-stone-900 flex items-center gap-2">
          <Package className="h-5 w-5 text-amber-800" />
          <span>Sipariş Geçmişim ({userOrders.length})</span>
        </h2>

        <div className="mt-4 space-y-4">
          {userOrders.length > 0 ? (
            userOrders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                  <div>
                    <span className="font-mono text-xs font-bold text-stone-900">
                      {order.orderNumber}
                    </span>
                    <span className="ml-2 text-xs text-stone-500">
                      {new Date(order.createdAt).toLocaleDateString('tr-TR')}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-stone-900">{order.totalAmount} TL</span>
                    <Link
                      href={`/tracking?orderNumber=${order.orderNumber}`}
                      className="flex items-center gap-1 text-xs font-semibold text-amber-800 hover:underline"
                    >
                      <Truck className="h-3.5 w-3.5" />
                      <span>Takip</span>
                    </Link>
                  </div>
                </div>

                <div className="mt-3 divide-y divide-stone-100">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 py-2">
                      <img
                        src={item.design.imageUrl}
                        alt={item.productName}
                        className="h-10 w-10 rounded-lg object-cover border border-stone-200"
                      />
                      <div className="text-xs flex-1">
                        <span className="font-bold text-stone-900">{item.productName}</span>
                        <p className="text-[11px] text-stone-500">
                          {item.selectedDimension.label} • {item.selectedMaterial.name}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-stone-700">
                        {item.quantity} Adet
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center text-xs text-stone-500">
              Henüz verilmiş bir siparişiniz bulunmuyor.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
