/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  PhoneCall,
  Sparkles,
  Menu,
  X,
  ChevronDown,
  Wrench,
  MessageCircle,
  Palette,
} from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  const kurumsalSubmenu = [
    { href: '/legal/terms', label: 'Hakkımızda' },
    { href: '/legal/terms', label: 'Misyon & Vizyon' },
    { href: '/legal/sales-contract', label: 'Üretim Süreci' },
    { href: '/tracking', label: 'Sipariş & Teslimat Süreci' },
    { href: '/legal/kvkk', label: 'Kişisel Verilerin Korunması (KVKK)' },
    { href: '/legal/privacy', label: 'Gizlilik ve Çerez Politikası' },
    { href: '/legal/sales-contract', label: 'Mesafeli Satış Sözleşmesi' },
  ];

  const urunGruplariSubmenu = [
    { href: '/studio?product=carpet_art', label: 'Halı Tablo Modelleri' },
    { href: '/studio?product=rug', label: 'Özel Tasarım Salon Halıları & Kilim' },
    { href: '/studio?product=car_mat', label: 'Kişiye Özel Araç Paspasları' },
    { href: '/studio?product=doormat', label: 'Kapı Giriş Paspasları' },
    { href: '/studio?product=mug', label: 'Baskılı Seramik Kupalar' },
    { href: '/studio?product=canvas', label: 'Müze Kalitesi Kanvas Tablolar' },
    { href: '/studio?product=pillow', label: 'Özel Tasarım Kırlentler' },
    { href: '/products', label: 'Tüm Ürün Kataloğu' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white shadow-xs">
      {/* 1. ASANAT MIDDLE HEADER (Contact Phone, Logo, Socials) */}
      <div className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Left: Contact Badge */}
          <div className="flex items-center">
            <a
              href="tel:03323529001"
              className="flex items-center gap-3 transition-opacity hover:opacity-85"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#001138] text-white shadow-sm">
                <PhoneCall className="h-5 w-5 text-amber-300" />
              </div>
              <div className="hidden sm:block text-left">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-stone-400">
                  Bize Ulaşın
                </span>
                <span className="block text-xs font-black tracking-tight text-stone-900">
                  0332 352 90 01 • 0532 363 80 01
                </span>
              </div>
            </a>
          </div>

          {/* Center: ASANAT Brand Logo */}
          <Link href="/" className="flex items-center gap-2 text-center group">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#001138] via-[#091836] to-stone-900 text-amber-300 shadow-md transition group-hover:scale-105">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="text-left">
              <span className="block text-2xl font-black tracking-tighter text-[#001138] font-serif leading-none">
                ASANAT
              </span>
              <span className="block text-[9px] font-extrabold tracking-[0.2em] text-amber-900 uppercase">
                A SANAT TABLO & HALI
              </span>
            </div>
          </Link>

          {/* Right: WhatsApp CTA & Social Links */}
          <div className="flex items-center gap-2">
            <a
              href="https://api.whatsapp.com/send?phone=905323638001"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 transition"
            >
              <MessageCircle className="h-4 w-4 fill-white" />
              <span>WhatsApp Destek</span>
            </a>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-xl border border-stone-200 p-2 text-stone-700 hover:bg-stone-100 md:hidden"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* 2. ASANAT MAIN NAVIGATION BAR (Deep Navy #001138) */}
      <div className="hidden bg-[#001138] md:block shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1 py-1">
            <Link
              href="/"
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition uppercase tracking-wider ${
                pathname === '/' ? 'bg-white/15 text-amber-300' : 'text-white/90 hover:bg-white/10 hover:text-white'
              }`}
            >
              Ana Sayfa
            </Link>

            {/* Kurumsal Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('kurumsal')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                className="flex items-center gap-1 rounded-lg px-3.5 py-2 text-xs font-bold text-white/90 uppercase tracking-wider transition hover:bg-white/10 hover:text-white"
              >
                <span>Kurumsal</span>
                <ChevronDown className="h-3.5 w-3.5 text-stone-400" />
              </button>

              {activeDropdown === 'kurumsal' && (
                <div className="absolute left-0 top-full z-50 w-64 rounded-2xl bg-white p-2 shadow-2xl ring-1 ring-black/5 animate-in fade-in slide-in-from-top-1">
                  {kurumsalSubmenu.map((item, idx) => (
                    <Link
                      key={idx}
                      href={item.href}
                      className="block rounded-xl px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-amber-50 hover:text-amber-900 transition"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Ürün Grupları Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('urunler')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                className="flex items-center gap-1 rounded-lg px-3.5 py-2 text-xs font-bold text-white/90 uppercase tracking-wider transition hover:bg-white/10 hover:text-white"
              >
                <span>Ürünler</span>
                <ChevronDown className="h-3.5 w-3.5 text-stone-400" />
              </button>

              {activeDropdown === 'urunler' && (
                <div className="absolute left-0 top-full z-50 w-72 rounded-2xl bg-white p-2 shadow-2xl ring-1 ring-black/5 animate-in fade-in slide-in-from-top-1">
                  {urunGruplariSubmenu.map((item, idx) => (
                    <Link
                      key={idx}
                      href={item.href}
                      className="block rounded-xl px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-amber-50 hover:text-amber-900 transition"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* KENDİN TASARLA / ÖZEL TASARIM STÜDYOSU (HIGHLIGHTED) */}
            <Link
              href="/studio"
              className="ml-2 flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-stone-950 shadow-md transition hover:from-amber-400 hover:to-amber-500 hover:shadow-lg active:scale-95"
            >
              <Palette className="h-3.5 w-3.5" />
              <span>Özel Tasarım Stüdyosu</span>
            </Link>

            <Link
              href="/products"
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition uppercase tracking-wider ${
                pathname === '/products'
                  ? 'bg-white/15 text-amber-300'
                  : 'text-white/90 hover:bg-white/10 hover:text-white'
              }`}
            >
              Katalog
            </Link>

            <Link
              href="/tracking"
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition uppercase tracking-wider ${
                pathname === '/tracking'
                  ? 'bg-white/15 text-amber-300'
                  : 'text-white/90 hover:bg-white/10 hover:text-white'
              }`}
            >
              Sipariş Takibi
            </Link>

            <Link
              href="/legal/terms"
              className="rounded-lg px-3.5 py-2 text-xs font-bold text-white/90 uppercase tracking-wider transition hover:bg-white/10 hover:text-white"
            >
              İletişim
            </Link>
          </nav>

          {/* Admin Management Panel Link */}
          <div>
            <Link
              href="/admin"
              className="flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-[11px] font-bold text-amber-300 hover:bg-white/20 transition"
            >
              <Wrench className="h-3.5 w-3.5" />
              <span>Yönetim Paneli</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 3. MOBILE COLLAPSIBLE DRAWER */}
      {mobileMenuOpen && (
        <div className="border-b border-stone-200 bg-white px-4 py-4 md:hidden shadow-lg">
          <nav className="flex flex-col gap-2">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-bold text-stone-900 hover:bg-stone-100"
            >
              Ana Sayfa
            </Link>

            <Link
              href="/studio"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-xl bg-amber-500 px-3 py-2.5 text-sm font-black text-stone-950 shadow-xs"
            >
              <div className="flex items-center gap-2">
                <Palette className="h-4 w-4" />
                <span>Özel Tasarım Stüdyosu (Kendin Tasarla)</span>
              </div>
              <span className="text-xs bg-black/10 px-2 py-0.5 rounded">Yeni</span>
            </Link>

            <Link
              href="/products"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-bold text-stone-900 hover:bg-stone-100"
            >
              Ürün Kataloğu
            </Link>

            <div className="border-t border-stone-100 pt-2 pb-1">
              <span className="px-3 text-[10px] font-bold uppercase tracking-wider text-stone-400">
                Ürün Grupları
              </span>
              <div className="mt-1 grid grid-cols-2 gap-1">
                {urunGruplariSubmenu.map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-amber-50 hover:text-amber-900"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/tracking"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-bold text-stone-900 hover:bg-stone-100"
            >
              Sipariş Takibi
            </Link>

            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 rounded-xl bg-stone-100 px-3 py-2 text-sm font-bold text-stone-800"
            >
              <Wrench className="h-4 w-4 text-amber-700" />
              <span>Yönetim Paneli</span>
            </Link>

            <a
              href="https://api.whatsapp.com/send?phone=905323638001"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white shadow-md"
            >
              <MessageCircle className="h-5 w-5 fill-white" />
              <span>WhatsApp ile Bize Yazın</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
