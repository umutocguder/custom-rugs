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
import { usePathname } from 'next/navigation';
import {
  ShoppingBag,
  Sparkles,
  User,
  PackageCheck,
  Wrench,
  Menu,
  X,
  Truck,
} from 'lucide-react';
import { getLocalUser, saveLocalUser, type LocalUser } from '@/lib/supabase/mockStore';

interface NavbarProps {
  onOpenCart: () => void;
  onOpenAuth: () => void;
  cartCount?: number;
}

export default function Navbar({ onOpenCart, onOpenAuth, cartCount = 0 }: NavbarProps) {
  const [user, setUser] = useState<LocalUser | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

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
  };

  const navLinks = [
    { href: '/products', label: 'Ürün Kataloğu' },
    { href: '/studio', label: 'Canlı Tasarım Stüdyosu', highlight: true },
    { href: '/tracking', label: 'Sipariş Takibi' },
    { href: '/admin', label: 'Atölye Paneli' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-white/90 backdrop-blur-md">
      {/* Top Announcement Bar */}
      <div className="bg-[#EFE7DE] px-4 py-2 text-center text-xs font-medium tracking-wide text-[#5C4029] border-b border-[#E5DCD2]">
        <div className="mx-auto flex items-center justify-center gap-2">
          <Truck className="h-3.5 w-3.5 text-amber-800" />
          <span>
            <strong>1.000 TL üzeri tüm siparişlerde kargo ücretsiz</strong> • 300 DPI Ultra HD Baskı Garantisi
          </span>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          {/* Luxury Brand Logo */}
          <Link href="/" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-800 via-stone-900 to-stone-950 text-amber-300 shadow-md transition group-hover:scale-105">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-stone-900 font-serif">ARTISAN</span>
              <span className="ml-1.5 text-[10px] font-bold tracking-[0.25em] text-amber-900 uppercase">
                STUDIO & RUG
              </span>
              <div className="text-[9px] font-medium text-stone-400 leading-none tracking-wider">
                BY 11HOPEM
              </div>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden items-center gap-1.5 md:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              if (link.highlight) {
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-1.5 rounded-full bg-amber-100/70 border border-amber-300/70 px-4 py-1.5 text-xs font-bold text-amber-950 shadow-xs transition hover:bg-amber-100"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-amber-700" />
                    <span>{link.label}</span>
                  </Link>
                );
              }
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                    isActive
                      ? 'bg-stone-100 text-stone-900'
                      : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {/* User Auth or Profile Button */}
          {mounted && user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href="/account"
                className="flex items-center gap-2 rounded-2xl border border-stone-200 bg-stone-50 px-3.5 py-2 text-xs font-semibold text-stone-800 transition hover:bg-stone-100"
              >
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-800 text-[10px] text-white font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span>{user.name.split(' ')[0]}</span>
                {user.role !== 'customer' && (
                  <span className="rounded bg-amber-200 px-1.5 py-0.5 text-[9px] font-bold text-amber-950 uppercase">
                    {user.role}
                  </span>
                )}
              </Link>
              <button
                onClick={handleLogout}
                className="text-xs font-medium text-stone-500 hover:text-rose-600 transition"
              >
                Çıkış
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="hidden items-center gap-1.5 rounded-2xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-700 transition hover:bg-stone-50 hover:border-stone-400 sm:flex"
            >
              <User className="h-4 w-4" />
              <span>Giriş Yap</span>
            </button>
          )}

          {/* Cart Trigger Button */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 rounded-2xl bg-stone-900 px-4 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-stone-800 hover:shadow-lg"
            aria-label="Sepeti Aç"
          >
            <ShoppingBag className="h-4 w-4 text-amber-300" />
            <span className="hidden sm:inline">Sepetim</span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-black text-stone-950 shadow-sm">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-xl p-2 text-stone-700 hover:bg-stone-100 md:hidden"
            aria-label="Menü"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-stone-200 bg-white px-5 py-4 md:hidden shadow-lg animate-in slide-in-from-top-2">
          <nav className="flex flex-col gap-2">
            <Link
              href="/products"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-100"
            >
              Ürün Koleksiyonu
            </Link>
            <Link
              href="/studio"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 text-xs font-bold text-amber-950 border border-amber-200"
            >
              <Sparkles className="h-4 w-4 text-amber-700" />
              <span>Canlı Tasarım Stüdyosu</span>
            </Link>
            <Link
              href="/tracking"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-100"
            >
              <PackageCheck className="h-4 w-4 text-stone-500" />
              <span>Sipariş Takibi</span>
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-100"
            >
              <Wrench className="h-4 w-4 text-stone-500" />
              <span>Atölye / Sipariş Paneli</span>
            </Link>

            {user ? (
              <div className="flex items-center justify-between border-t border-stone-200 pt-3 mt-2">
                <span className="text-xs font-semibold text-stone-700">{user.name}</span>
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="text-xs font-bold text-rose-600"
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
                className="mt-3 w-full rounded-xl bg-stone-900 py-3 text-center text-xs font-bold text-white shadow-md"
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
