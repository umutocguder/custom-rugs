/**
 * Created by 11Hopem
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import React from 'react';
import Link from 'next/link';
import {
  PhoneCall,
  MapPin,
  Mail,
  Sparkles,
  ShieldCheck,
  Truck,
  RotateCcw,
  MessageCircle,
} from 'lucide-react';

export default function Footer() {
  const galleryThumbnails = [
    '/images/asanat/gallery1.jpg',
    '/images/asanat/gallery2.jpg',
    '/images/asanat/gallery3.jpg',
    '/images/asanat/gallery4.jpg',
    '/images/asanat/gallery5.jpg',
    '/images/asanat/gallery6.jpg',
  ];

  return (
    <footer
      className="border-t border-stone-200 text-stone-700 bg-cover bg-center relative"
      style={{ backgroundImage: "url('/images/asanat/footer-bg.png')" }}
    >
      {/* Top 3 Trust Pillars */}
      <div className="border-b border-stone-200/80 bg-white/85 backdrop-blur-xs py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-50 border border-red-100 text-[#d91015]">
                <Truck className="h-6 w-6 text-[#d91015]" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-stone-900 tracking-tight">Hızlı & Sigortalı Teslimat</h4>
                <p className="text-xs text-stone-600">Özel koruyucu rulo ambalajında kapınıza teslim</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-50 border border-red-100 text-[#d91015]">
                <Sparkles className="h-6 w-6 text-[#d91015]" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-stone-900 tracking-tight">300 DPI Ultra Net Baskı</h4>
                <p className="text-xs text-stone-600">Solmayan tekstil pigmentleri & jakarlı dokuma</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-50 border border-red-100 text-[#d91015]">
                <ShieldCheck className="h-6 w-6 text-[#d91015]" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-stone-900 tracking-tight">Üretici Garantisi</h4>
                <p className="text-xs text-stone-600">Konya tesislerimizde doğrudan imalat</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Widgets */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 bg-white/75 sm:bg-transparent">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: ASANAT Brand & Contacts (4 cols) */}
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center">
              <div className="rounded-xl bg-white p-2 shadow-sm border border-stone-200 inline-block">
                <img
                  src="/images/asanat/logo.png"
                  alt="A SANAT TABLO"
                  className="h-10 w-auto object-contain"
                />
              </div>
            </div>

            <p className="text-xs leading-relaxed text-stone-600">
              ASANAT; halı tablolar, özel tasarım halılar, dijital baskılı ürünler, araç paspasları, okul panoları, fuar halıları, bez çantalar ve kurumsal tekstil çözümlerinde kaliteli üretim sunan Konya merkezli profesyonel üretici firmadır.
            </p>

            <div className="space-y-2 pt-2 text-xs text-stone-700">
              <div className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 text-[#d91015] shrink-0" />
                <span className="font-semibold">0332 352 90 01 • 0532 363 80 01</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 text-[#4dc247] shrink-0" />
                <span className="font-semibold">WhatsApp: 0533 305 80 01</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#d91015] shrink-0" />
                <span>bilgi@asanat.net</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#d91015] shrink-0" />
                <span>Akşemsettin Mah. Saray Cad. No:40/B Selçuklu / Konya</span>
              </div>
            </div>
          </div>

          {/* Column 2: Kurumsal Links (3 cols) */}
          <div className="space-y-3 lg:col-span-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-[#d91015]">
              Kurumsal
            </h3>
            <ul className="space-y-2 text-xs text-stone-600 font-medium">
              <li>
                <Link href="/about" className="hover:text-[#d91015] transition">
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link href="/about#misyon" className="hover:text-[#d91015] transition">
                  Misyon & Vizyon
                </Link>
              </li>
              <li>
                <Link href="/production" className="hover:text-[#d91015] transition">
                  Üretim ve Kalite Standartları
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#d91015] transition">
                  İletişim & Atölye
                </Link>
              </li>
              <li>
                <Link href="/tracking" className="hover:text-[#d91015] transition">
                  Sipariş ve Kargo Takibi
                </Link>
              </li>
              <li>
                <Link href="/bayi" className="text-[#d91015] font-bold hover:underline transition">
                  Bayi Girişi & B2B Başvuru
                </Link>
              </li>
              <li>
                <Link href="/legal/kvkk" className="hover:text-[#d91015] transition">
                  Kişisel Verilerin Korunması (KVKK)
                </Link>
              </li>
              <li>
                <Link href="/legal/privacy" className="hover:text-[#d91015] transition">
                  Gizlilik ve Çerez Politikası
                </Link>
              </li>
              <li>
                <Link href="/legal/sales-contract" className="hover:text-[#d91015] transition">
                  Mesafeli Satış Sözleşmesi
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Ürün Grupları (2 cols) */}
          <div className="space-y-3 lg:col-span-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-[#d91015]">
              Ürün Grupları
            </h3>
            <ul className="space-y-2 text-xs text-stone-600 font-medium">
              <li>
                <Link href="/studio?product=carpet_art" className="hover:text-[#d91015] transition">
                  Halı Tablo Modelleri
                </Link>
              </li>
              <li>
                <Link href="/studio?product=rug" className="hover:text-[#d91015] transition">
                  Özel Tasarım Halılar
                </Link>
              </li>
              <li>
                <Link href="/studio?product=car_mat" className="hover:text-[#d91015] transition">
                  Araç Paspası Modelleri
                </Link>
              </li>
              <li>
                <Link href="/studio?product=doormat" className="hover:text-[#d91015] transition">
                  Kapı Giriş Paspasları
                </Link>
              </li>
              <li>
                <Link href="/studio?product=canvas" className="hover:text-[#d91015] transition">
                  Kanvas Tablolar
                </Link>
              </li>
              <li>
                <Link href="/studio?product=mug" className="hover:text-[#d91015] transition">
                  Seramik Kupa Baskı
                </Link>
              </li>
              <li>
                <Link href="/studio?product=pillow" className="hover:text-[#d91015] transition">
                  Dekoratif Kırlentler
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Resimler / Üretim Galerisi (3 cols) */}
          <div className="space-y-3 lg:col-span-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-[#d91015]">
              Üretim Galerisi
            </h3>
            <p className="text-[11px] text-stone-600">
              Atölyemizden son çıkan özel tasarım ve dokuma örnekleri:
            </p>
            <div className="grid grid-cols-3 gap-2 pt-1">
              {galleryThumbnails.map((imgUrl, i) => (
                <div
                  key={i}
                  className="aspect-square overflow-hidden rounded-xl border border-stone-300 bg-cover bg-center transition hover:scale-105 hover:border-[#d91015] cursor-pointer shadow-xs"
                  style={{ backgroundImage: `url(${imgUrl})` }}
                />
              ))}
            </div>

            <div className="pt-2">
              <a
                href="https://api.whatsapp.com/send?phone=905323638001"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#4dc247] px-3.5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#3cb036] transition"
              >
                <MessageCircle className="h-4 w-4 fill-white" />
                <span>WhatsApp Sipariş Hattı</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar (Authentic Deep Maroon #b3120f) */}
      <div className="bg-[#b3120f] py-4 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs sm:flex-row sm:px-6 lg:px-8">
          <div className="font-medium">
            © 2026 - ASANAT - Her Hakkı Saklıdır
          </div>
          <div className="flex items-center gap-3 text-white/80">
            <span>
              Created by{" "}
              <a
                href="https://11hopem.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white transition-colors"
              >
                11Hopem
              </a>
            </span>
            <span className="text-white/40">•</span>
            <Link
              href="/admin"
              className="text-white/50 hover:text-white transition text-[11px]"
              title="ASANAT Yönetici Girişi"
            >
              Yönetici Girişi
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
