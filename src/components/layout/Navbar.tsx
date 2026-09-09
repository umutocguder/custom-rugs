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
  Building2,
} from 'lucide-react';
import { useDealer } from '@/lib/dealerStore';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const { dealer, isDealer } = useDealer();

  const kurumsalSubmenu = [
    { href: '/bayi', label: 'Bayi Girişi & B2B Portalı' },
    { href: '/about', label: 'Hakkımızda' },
    { href: '/about#misyon', label: 'Misyon & Vizyon' },
    { href: '/production', label: 'Üretim ve Kalite Standartları' },
    { href: '/contact', label: 'İletişim & Atölye' },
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
      {/* 1. ASANAT MIDDLE HEADER (Left Phone, Center Exact Logo, Right Social Links) */}
      <div className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
          {/* Left: Authentic Phone Badge */}
          <div className="flex items-center">
            <a
              href="tel:03323529001"
              className="flex items-center gap-3 transition-opacity hover:opacity-85 group"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d91015] text-white shadow-sm transition group-hover:bg-[#b3120f]">
                <PhoneCall className="h-5 w-5" />
              </div>
              <div className="hidden sm:block text-left">
                <span className="block text-[11px] font-semibold text-stone-500">
                  Bize Ulaşın
                </span>
                <span className="block text-xs font-bold text-stone-900 group-hover:text-[#d91015] transition">
                  0332 352 90 01 • 0532 363 80 01
                </span>
              </div>
            </a>
          </div>

          {/* Center: Exact ASANAT Brand Logo */}
          <Link href="/" className="flex items-center justify-center transition hover:opacity-90">
            <img
              src="/images/asanat/logo.png"
              alt="A SANAT TABLO"
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </Link>

          {/* Right: Social Media Badges & Mobile Trigger */}
          <div className="flex items-center gap-2">
            {/* Facebook */}
            <a
              href="https://www.facebook.com/AsanatMarket/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full bg-stone-100 text-stone-700 hover:bg-[#3b5998] hover:text-white transition shadow-xs"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/asanatmarket/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full bg-stone-100 text-stone-700 hover:bg-[#e1306c] hover:text-white transition shadow-xs"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>

            {/* YouTube */}
            <a
              href="https://www.youtube.com/@asanatastem668"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full bg-stone-100 text-stone-700 hover:bg-[#cc181e] hover:text-white transition shadow-xs"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>

            {/* WhatsApp Contact Button */}
            <a
              href="https://api.whatsapp.com/send?phone=905323638001"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-[#4dc247] px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#3cb036] transition"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              <span className="hidden md:inline">WhatsApp</span>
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

      {/* 2. ASANAT MAIN NAVIGATION BAR (Authentic Asanat Red #d91015) */}
      <div className="hidden bg-[#d91015] md:block shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1 py-1">
            <Link
              href="/"
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition uppercase tracking-wider ${
                pathname === '/'
                  ? 'bg-black/20 text-white shadow-inner'
                  : 'text-white/95 hover:bg-black/15 hover:text-white'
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
                className="flex items-center gap-1 rounded-lg px-3.5 py-2 text-xs font-bold text-white/95 uppercase tracking-wider transition hover:bg-black/15 hover:text-white"
              >
                <span>Kurumsal</span>
                <ChevronDown className="h-3.5 w-3.5 text-stone-200" />
              </button>

              {activeDropdown === 'kurumsal' && (
                <div className="absolute left-0 top-full z-50 w-64 rounded-xl bg-white p-2 shadow-2xl ring-1 ring-black/5 animate-in fade-in slide-in-from-top-1">
                  {kurumsalSubmenu.map((item, idx) => (
                    <Link
                      key={idx}
                      href={item.href}
                      className="block rounded-lg px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-red-50 hover:text-[#d91015] transition"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Ürünler Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('urunler')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                className="flex items-center gap-1 rounded-lg px-3.5 py-2 text-xs font-bold text-white/95 uppercase tracking-wider transition hover:bg-black/15 hover:text-white"
              >
                <span>Ürünler</span>
                <ChevronDown className="h-3.5 w-3.5 text-stone-200" />
              </button>

              {activeDropdown === 'urunler' && (
                <div className="absolute left-0 top-full z-50 w-72 rounded-xl bg-white p-2 shadow-2xl ring-1 ring-black/5 animate-in fade-in slide-in-from-top-1">
                  {urunGruplariSubmenu.map((item, idx) => (
                    <Link
                      key={idx}
                      href={item.href}
                      className="block rounded-lg px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-red-50 hover:text-[#d91015] transition"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/products"
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition uppercase tracking-wider ${
                pathname === '/products'
                  ? 'bg-black/20 text-white shadow-inner'
                  : 'text-white/95 hover:bg-black/15 hover:text-white'
              }`}
            >
              Katalog
            </Link>

            <Link
              href="/tracking"
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition uppercase tracking-wider ${
                pathname === '/tracking'
                  ? 'bg-black/20 text-white shadow-inner'
                  : 'text-white/95 hover:bg-black/15 hover:text-white'
              }`}
            >
              Sipariş Takibi
            </Link>

            <Link
              href="/contact"
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition uppercase tracking-wider ${
                pathname === '/contact'
                  ? 'bg-black/20 text-white shadow-inner'
                  : 'text-white/95 hover:bg-black/15 hover:text-white'
              }`}
            >
              İletişim
            </Link>
          </nav>

          {/* Right Action Button: White button with Asanat Red text */}
          <div className="flex items-center gap-3">
            <Link
              href="/studio"
              className="flex items-center gap-2 rounded-lg bg-white hover:bg-stone-100 px-4 py-2 text-xs font-black uppercase tracking-wider text-[#d91015] shadow-md transition active:scale-95"
            >
              <Palette className="h-3.5 w-3.5 text-[#d91015]" />
              <span>Özel Tasarım Stüdyosu</span>
            </Link>

            {/* B2B Dealer Portal Link */}
            <Link
              href="/bayi"
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition shadow-xs ${
                isDealer
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-black/15 hover:bg-black/25 text-white'
              }`}
            >
              <Building2 className="h-3.5 w-3.5" />
              <span>{isDealer && dealer ? `${dealer.dealerCode}` : 'Bayi Girişi'}</span>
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
              className="flex items-center justify-between rounded-xl bg-[#d91015] px-4 py-3 text-sm font-black text-white shadow-sm hover:bg-[#b3120f]"
            >
              <div className="flex items-center gap-2">
                <Palette className="h-4 w-4" />
                <span>Özel Tasarım Stüdyosu (Kendin Tasarla)</span>
              </div>
              <span className="text-xs bg-white/20 px-2 py-0.5 rounded">Yeni</span>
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
                    className="rounded-lg px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-red-50 hover:text-[#d91015]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-bold text-stone-900 hover:bg-stone-100"
            >
              Hakkımızda
            </Link>

            <Link
              href="/production"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-bold text-stone-900 hover:bg-stone-100"
            >
              Üretim Standartları
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-bold text-[#d91015] bg-red-50 hover:bg-red-100"
            >
              İletişim & Atölye
            </Link>

            <Link
              href="/tracking"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-bold text-stone-900 hover:bg-stone-100"
            >
              Sipariş Takibi
            </Link>

            <Link
              href="/bayi"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-xl bg-stone-100 px-3 py-2 text-sm font-bold text-stone-800"
            >
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-[#d91015]" />
                <span>{isDealer && dealer ? `Bayi Portalı (${dealer.dealerCode})` : 'Bayi Girişi & B2B Sipariş'}</span>
              </div>
              {isDealer && (
                <span className="rounded bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800">
                  Giriş Yapıldı
                </span>
              )}
            </Link>

            <a
              href="https://api.whatsapp.com/send?phone=905323638001"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#4dc247] py-3 text-sm font-bold text-white shadow-md hover:bg-[#3cb036]"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              <span>WhatsApp ile Bize Yazın</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
