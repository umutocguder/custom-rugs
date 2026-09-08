/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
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
    'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=300&q=80',
  ];

  return (
    <footer className="border-t border-stone-300 bg-[#001138] text-white">
      {/* Top 3 Trust Pillars */}
      <div className="border-b border-white/10 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-amber-300">
                <Truck className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-tight">Hızlı & Sigortalı Teslimat</h4>
                <p className="text-xs text-stone-300">Özel koruyucu rulo ambalajında kapınıza teslim</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-amber-300">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-tight">300 DPI Ultra Net Baskı</h4>
                <p className="text-xs text-stone-300">Solmayan tekstil pigmentleri & jakarlı dokuma</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-amber-300">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-tight">Üretici Garantisi</h4>
                <p className="text-xs text-stone-300">Konya tesislerimizde doğrudan imalat</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Widgets */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: ASANAT Brand & Contacts (4 cols) */}
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500 text-stone-950 font-black shadow-md">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-2xl font-black tracking-tight text-white font-serif">
                  ASANAT
                </span>
                <span className="block text-[9px] font-bold tracking-[0.2em] text-amber-300 uppercase">
                  A SANAT TABLO & HALI
                </span>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-stone-300">
              ASANAT; halı tablolar, özel tasarım halılar, dijital baskılı ürünler, araç paspasları, okul panoları, fuar halıları, bez çantalar ve kurumsal tekstil çözümlerinde kaliteli üretim sunan Konya merkezli profesyonel üretici firmadır.
            </p>

            <div className="space-y-2 pt-2 text-xs text-stone-300">
              <div className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 text-amber-400 shrink-0" />
                <span>0332 352 90 01 • 0532 363 80 01</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-amber-400 shrink-0" />
                <span>info@asanat.net</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-amber-400 shrink-0" />
                <span>Karatay / Konya, Türkiye</span>
              </div>
            </div>
          </div>

          {/* Column 2: Kurumsal Links (3 cols) */}
          <div className="space-y-3 lg:col-span-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-amber-400">
              Kurumsal
            </h3>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <Link href="/legal/terms" className="hover:text-amber-300 transition">
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link href="/legal/terms" className="hover:text-amber-300 transition">
                  Misyon & Vizyon
                </Link>
              </li>
              <li>
                <Link href="/legal/sales-contract" className="hover:text-amber-300 transition">
                  Üretim ve Kalite Standartları
                </Link>
              </li>
              <li>
                <Link href="/tracking" className="hover:text-amber-300 transition">
                  Sipariş ve Kargo Takibi
                </Link>
              </li>
              <li>
                <Link href="/legal/kvkk" className="hover:text-amber-300 transition">
                  Kişisel Verilerin Korunması (KVKK)
                </Link>
              </li>
              <li>
                <Link href="/legal/privacy" className="hover:text-amber-300 transition">
                  Gizlilik ve Çerez Politikası
                </Link>
              </li>
              <li>
                <Link href="/legal/sales-contract" className="hover:text-amber-300 transition">
                  Mesafeli Satış Sözleşmesi
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Ürün Grupları (2 cols) */}
          <div className="space-y-3 lg:col-span-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-amber-400">
              Ürün Grupları
            </h3>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <Link href="/studio?product=carpet_art" className="hover:text-amber-300 transition">
                  Halı Tablo Modelleri
                </Link>
              </li>
              <li>
                <Link href="/studio?product=rug" className="hover:text-amber-300 transition">
                  Özel Tasarım Halılar
                </Link>
              </li>
              <li>
                <Link href="/studio?product=car_mat" className="hover:text-amber-300 transition">
                  Araç Paspası Modelleri
                </Link>
              </li>
              <li>
                <Link href="/studio?product=doormat" className="hover:text-amber-300 transition">
                  Kapı Giriş Paspasları
                </Link>
              </li>
              <li>
                <Link href="/studio?product=canvas" className="hover:text-amber-300 transition">
                  Kanvas Tablolar
                </Link>
              </li>
              <li>
                <Link href="/studio?product=mug" className="hover:text-amber-300 transition">
                  Seramik Kupa Baskı
                </Link>
              </li>
              <li>
                <Link href="/studio?product=pillow" className="hover:text-amber-300 transition">
                  Dekoratif Kırlentler
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Resimler / Üretim Galerisi (3 cols) */}
          <div className="space-y-3 lg:col-span-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-amber-400">
              Üretim Galerisi
            </h3>
            <p className="text-[11px] text-stone-300">
              Atölyemizden son çıkan özel tasarım ve dokuma örnekleri:
            </p>
            <div className="grid grid-cols-3 gap-2 pt-1">
              {galleryThumbnails.map((imgUrl, i) => (
                <div
                  key={i}
                  className="aspect-square overflow-hidden rounded-xl border border-white/10 bg-cover bg-center transition hover:scale-105 hover:border-amber-400 cursor-pointer"
                  style={{ backgroundImage: `url(${imgUrl})` }}
                />
              ))}
            </div>

            <div className="pt-2">
              <a
                href="https://api.whatsapp.com/send?phone=905323638001"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white shadow hover:bg-emerald-700 transition"
              >
                <MessageCircle className="h-4 w-4 fill-white" />
                <span>WhatsApp Sipariş Hattı</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-stone-400 sm:flex-row sm:px-6 lg:px-8">
          <div>
            © 2026 - ASANAT - Her Hakkı Saklıdır
          </div>
          <div className="text-stone-400">
            Created by 11hopem (11 Hopem Software Ltd. Şti.)
          </div>
        </div>
      </div>
    </footer>
  );
}
