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
import { ShoppingBag, Sparkles, User, Search, PackageCheck, Wrench, Menu, X, ShieldAlert } from 'lucide-react';
import { getLocalCart, getLocalUser, saveLocalUser, type LocalUser } from '@/lib/supabase/mockStore';

interface NavbarProps {
  onOpenCart: () => void;
  onOpenAuth: () => void;
  cartCount?: number;
}

export default function Navbar({ onOpenCart, onOpenAuth, cartCount = 0 }: NavbarProps) {
  const [user, setUser] = useState<LocalUser | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setUser(getLocalUser());

    const handleStorage = () => {
      setUser(getLocalUser());
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const handleLogout = () => {
    saveLocalUser(null);
    setUser(null);
    window.location.reload();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur-md">
      <div className="bg-stone-900 px-4 py-1.5 text-center text-xs font-medium tracking-wide text-stone-200">
        ✨ 1.000 TL Üzeri Siparişlerde Kargo Ücretsiz • Yüksek Çözünürlüklü Kişiye Özel Baskı Garantisi
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-700 to-stone-900 text-white shadow-md">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-stone-900">ARTISAN</span>
              <span className="ml-1 text-xs font-semibold tracking-widest text-amber-800 uppercase">CRAFT & RUG</span>
              <div className="text-[9px] font-medium text-stone-400 leading-none">by 11hopem</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <Link
              href="/products"
              className="text-sm font-medium text-stone-700 transition hover:text-stone-900"
            >
              Koleksiyon
            </Link>
            <Link
              href="/studio"
              className="flex items-center gap-1.5 rounded-full bg-amber-50 px-3.5 py-1 text-sm font-semibold text-amber-900 transition hover:bg-amber-100"
            >
              <Sparkles className="h-4 w-4 text-amber-700" />
              Canlı Tasarım Stüdyosu
            </Link>
            <Link
              href="/tracking"
              className="flex items-center gap-1 text-sm font-medium text-stone-700 transition hover:text-stone-900"
            >
              <PackageCheck className="h-4 w-4 text-stone-500" />
              Sipariş Takibi
            </Link>
            <Link
              href="/admin"
              className="flex items-center gap-1 text-xs font-medium text-stone-500 transition hover:text-stone-900"
            >
              <Wrench className="h-3.5 w-3.5" />
              Atölye Paneli
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {mounted && user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href="/account"
                className="flex items-center gap-2 rounded-xl bg-stone-100 px-3 py-1.5 text-xs font-medium text-stone-800 transition hover:bg-stone-200"
              >
                <User className="h-3.5 w-3.5 text-stone-600" />
                <span>{user.name.split(' ')[0]}</span>
                {user.role !== 'customer' && (
                  <span className="rounded bg-amber-200 px-1 py-0.2 text-[10px] font-bold text-amber-900 uppercase">
                    {user.role}
                  </span>
                )}
              </Link>
              <button
                onClick={handleLogout}
                className="text-xs text-stone-500 hover:text-rose-600"
              >
                Çıkış
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="hidden items-center gap-1.5 rounded-xl border border-stone-300 px-3.5 py-1.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-50 sm:flex"
            >
              <User className="h-4 w-4" />
              Giriş Yap
            </button>
          )}

          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 rounded-xl bg-stone-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-stone-800"
            aria-label="Sepeti Aç"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Sepetim</span>
            {cartCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-[11px] font-bold text-stone-950">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-stone-600 hover:bg-stone-100 md:hidden"
            aria-label="Menü"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-stone-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            <Link
              href="/products"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-stone-800 hover:bg-stone-100"
            >
              Ürün Koleksiyonu
            </Link>
            <Link
              href="/studio"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-950"
            >
              <Sparkles className="h-4 w-4 text-amber-700" />
              Canlı Tasarım Stüdyosu
            </Link>
            <Link
              href="/tracking"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-stone-800 hover:bg-stone-100"
            >
              <PackageCheck className="h-4 w-4 text-stone-500" />
              Sipariş Takibi
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-stone-800 hover:bg-stone-100"
            >
              <Wrench className="h-4 w-4 text-stone-500" />
              Atölye / Sipariş Paneli
            </Link>
            {user ? (
              <div className="flex items-center justify-between border-t border-stone-200 pt-3">
                <span className="text-xs font-medium text-stone-600">{user.name}</span>
                <button
                  onClick={handleLogout}
                  className="text-xs font-semibold text-rose-600"
                >
                  Çıkış Yap
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth();
                }}
                className="mt-2 w-full rounded-xl bg-stone-900 py-2.5 text-center text-xs font-semibold text-white"
              >
                Giriş Yap / Kayıt Ol
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
