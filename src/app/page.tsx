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
import {
  Sparkles,
  ArrowRight,
  UploadCloud,
  Eye,
  Truck,
  ShieldCheck,
  CheckCircle,
  Star,
  Layers,
  Palette,
  Maximize2,
} from 'lucide-react';
import { PRODUCTS } from '@/lib/mockData';

export default function HomePage() {
  const [activeHeroCategory, setActiveHeroCategory] = useState<'rug' | 'mug' | 'doormat'>('rug');

  return (
    <div className="space-y-20 pb-24">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-stone-200/80 bg-gradient-to-b from-[#F5EFEB] via-[#FAF7F2] to-[#FAF7F2] pt-12 pb-20 sm:pt-20 sm:pb-32">
        <div className="pointer-events-none absolute -top-40 right-0 -z-10 h-[600px] w-[600px] rounded-full bg-amber-200/30 blur-3xl" />
        <div className="pointer-events-none absolute top-40 -left-40 -z-10 h-[500px] w-[500px] rounded-full bg-stone-300/30 blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-amber-100/60 px-4 py-1.5 text-xs font-semibold text-amber-950 shadow-xs backdrop-blur-md">
                <Sparkles className="h-4 w-4 text-amber-800" />
                <span>Yeni Nesil Print-on-Demand (İsteğe Bağlı Baskı) Platformu</span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl lg:text-6xl font-serif leading-[1.15]">
                Kendi Fotoğrafını <br />
                <span className="text-amber-900 underline decoration-amber-400/60 decoration-wavy">
                  Halıya, Kupaya, Tabloya
                </span>{' '}
                Dönüştür.
              </h1>

              <p className="max-w-xl text-base text-stone-600 sm:text-lg leading-relaxed font-sans">
                İster ailenizin bir anısı, ister evcil hayvanınız, ister kendi çiziminiz... Görselinizi yükleyin; halının kumaş örgüsünden kupanın porselen parıltısına kadar canlı 3D simülasyonda inceleyin, 300 DPI baskı kalitesiyle kapınıza getirelim.
              </p>

              <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center pt-2">
                <Link
                  href="/studio"
                  className="flex items-center justify-center gap-3 rounded-2xl bg-stone-900 px-8 py-4 text-sm font-bold text-white shadow-xl transition-all hover:bg-stone-800 hover:shadow-stone-900/25 hover:scale-102"
                >
                  <Sparkles className="h-4 w-4 text-amber-400" />
                  <span>Hemen Tasarlamaya Başla</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/products"
                  className="flex items-center justify-center rounded-2xl border border-stone-300 bg-white/80 px-7 py-4 text-sm font-semibold text-stone-700 transition hover:bg-white hover:shadow-sm"
                >
                  Ürün Koleksiyonunu Keşfet
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-stone-200/80 pt-6 text-xs text-stone-600">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-700 flex-shrink-0" />
                  <span className="font-medium">300 DPI Kayıpsız Baskı</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-700 flex-shrink-0" />
                  <span className="font-medium">Yıkanabilir Şönil Doku</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-700 flex-shrink-0" />
                  <span className="font-medium">Solmayan UV Pigment</span>
                </div>
              </div>
            </div>

            {/* Hero Visual Mockup Card */}
            <div className="relative lg:col-span-5">
              <div className="relative mx-auto max-w-md overflow-hidden rounded-[32px] border border-stone-200/90 bg-white p-4 shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
                {/* Visual Category Switcher Buttons */}
                <div className="mb-3 flex items-center justify-between rounded-xl bg-stone-100 p-1">
                  {[
                    { id: 'rug', label: 'Salon Halısı' },
                    { id: 'mug', label: 'Seramik Kupa' },
                    { id: 'doormat', label: 'Kapı Paspası' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveHeroCategory(tab.id as 'rug' | 'mug' | 'doormat')}
                      className={`flex-1 rounded-lg py-1.5 text-center text-xs font-bold transition ${
                        activeHeroCategory === tab.id
                          ? 'bg-white text-stone-900 shadow-xs'
                          : 'text-stone-500 hover:text-stone-800'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="relative h-88 w-full overflow-hidden rounded-2xl bg-stone-100">
                  <img
                    src={
                      activeHeroCategory === 'rug'
                        ? 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1200&q=85'
                        : activeHeroCategory === 'mug'
                        ? 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=85'
                        : 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=1200&q=85'
                    }
                    alt="Custom printed product lifestyle"
                    className="h-full w-full object-cover transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-bold uppercase text-stone-950">
                      CANLI DOKU & 3D BASKI
                    </span>
                    <h3 className="mt-1 text-base font-bold font-serif">
                      {activeHeroCategory === 'rug' && '120 x 180 cm Özel Şönil Salon Halısı'}
                      {activeHeroCategory === 'mug' && '330 ml Parlak Seramik Kupa Baskısı'}
                      {activeHeroCategory === 'doormat' && '40 x 60 cm Doğal Lifli Kapı Paspası'}
                    </h3>
                    <p className="text-xs text-stone-200 mt-0.5">
                      Özel görselinizi yükleyin, ürün üzerinde anında canlı önizleyin.
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      <div className="h-7 w-7 rounded-full bg-amber-700 text-[10px] font-bold text-white flex items-center justify-center ring-2 ring-white">U</div>
                      <div className="h-7 w-7 rounded-full bg-stone-800 text-[10px] font-bold text-white flex items-center justify-center ring-2 ring-white">E</div>
                      <div className="h-7 w-7 rounded-full bg-emerald-700 text-[10px] font-bold text-white flex items-center justify-center ring-2 ring-white">A</div>
                    </div>
                    <span className="text-xs font-semibold text-stone-700">1.400+ Mutlu Müşteri</span>
                  </div>
                  <div className="flex items-center text-amber-500 text-xs">
                    <Star className="h-4 w-4 fill-amber-500" />
                    <span className="ml-1 font-bold text-stone-900">4.9 / 5.0</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HOW PRINT-ON-DEMAND WORKS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-xs font-bold uppercase tracking-widest text-amber-800">
            Kusursuz Kişiselleştirme Akışı
          </h2>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl font-serif">
            3 Basit Adımda Fotoğrafın Ürüne Dönüşsün
          </h3>
          <p className="mx-auto mt-2 max-w-2xl text-xs sm:text-sm text-stone-500">
            Sıfır stok israfı, %100 sana özel üretim. Dünyaca ünlü Print-on-Demand iş modeli ile çalışıyoruz.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="group relative rounded-3xl border border-stone-200/90 bg-white p-8 shadow-sm transition hover:shadow-xl hover:border-amber-700/30">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-900 shadow-sm transition group-hover:scale-105">
              <UploadCloud className="h-7 w-7" />
            </div>
            <span className="mt-5 block text-xs font-bold uppercase tracking-wider text-amber-800">1. Adım</span>
            <h4 className="mt-1 text-base font-bold text-stone-900">Fotoğrafını veya Tasarımını Yükle</h4>
            <p className="mt-2 text-xs text-stone-600 leading-relaxed">
              Telefonunun galerisinden veya bilgisayarından yüksek çözünürlüklü görselini seç. Aile fotoğrafları, evcil hayvanın, manzara veya dijital illüstrasyonların.
            </p>
          </div>

          <div className="group relative rounded-3xl border border-stone-200/90 bg-white p-8 shadow-sm transition hover:shadow-xl hover:border-amber-700/30">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-900 shadow-sm transition group-hover:scale-105">
              <Eye className="h-7 w-7" />
            </div>
            <span className="mt-5 block text-xs font-bold uppercase tracking-wider text-amber-800">2. Adım</span>
            <h4 className="mt-1 text-base font-bold text-stone-900">Canlı 3D & Doku Stüdyosunda Gör</h4>
            <p className="mt-2 text-xs text-stone-600 leading-relaxed">
              Fotoğrafını ürünün üstünde serbestçe sürükle, ölçekle, 360° döndür ve isim ekle. Kupanın parlak bombesini ve halının püsküllü dokumasını birebir incele.
            </p>
          </div>

          <div className="group relative rounded-3xl border border-stone-200/90 bg-white p-8 shadow-sm transition hover:shadow-xl hover:border-amber-700/30">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-900 shadow-sm transition group-hover:scale-105">
              <Truck className="h-7 w-7" />
            </div>
            <span className="mt-5 block text-xs font-bold uppercase tracking-wider text-amber-800">3. Adım</span>
            <h4 className="mt-1 text-base font-bold text-stone-900">300 DPI Kaliteyle Kapına Gelsin</h4>
            <p className="mt-2 text-xs text-stone-600 leading-relaxed">
              Siparişin atölyemize düştüğünde kayıpsız baskı dosyan dijital tekstil veya UV süblimasyon makinesine aktarılır, özenle dikilip paketlenerek kapına teslim edilir.
            </p>
          </div>
        </div>
      </section>

      {/* 3. PRODUCT CATALOG SHOWCASE (NOW WITH REAL LIFESTYLE PHOTOGRAPHY!) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-amber-800">
              Kişiselleştirilebilir Ham Ürünler
            </h2>
            <h3 className="mt-1 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl font-serif">
              Hangi Ürüne Basmak İstersin?
            </h3>
          </div>
          <Link
            href="/products"
            className="flex items-center gap-1.5 text-xs font-bold text-amber-900 hover:text-amber-800"
          >
            <span>Tüm Ürünleri Gör ({PRODUCTS.length})</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((prod) => (
            <div
              key={prod.id}
              className="group flex flex-col justify-between overflow-hidden rounded-[28px] border border-stone-200/90 bg-white shadow-sm transition-all duration-300 hover:border-amber-700/40 hover:shadow-2xl"
            >
              <div>
                {/* Real Lifestyle Product Photo */}
                <div className="relative h-60 w-full overflow-hidden bg-stone-100">
                  <img
                    src={prod.lifestyleImageUrl}
                    alt={prod.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />

                  <span className="absolute right-3.5 top-3.5 rounded-full bg-stone-900/80 px-3 py-1 text-[10px] font-bold text-white backdrop-blur-md uppercase tracking-wide">
                    {prod.category}
                  </span>

                  <div className="absolute bottom-3.5 left-4 right-4 text-white">
                    <p className="text-[11px] font-medium text-amber-200 truncate">
                      {prod.tagline}
                    </p>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between text-[11px] text-stone-500">
                    <span className="font-semibold text-emerald-700">
                      {prod.minDpi} DPI Çözünürlük
                    </span>
                    <span>{prod.dimensions.length} Farklı Ebat</span>
                  </div>

                  <h4 className="mt-2 text-lg font-bold text-stone-900 font-serif group-hover:text-amber-900 transition-colors">
                    {prod.name}
                  </h4>
                  <p className="mt-1.5 text-xs text-stone-500 line-clamp-2 leading-relaxed">
                    {prod.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {prod.materials.map((m) => (
                      <span
                        key={m.id}
                        className="rounded-lg bg-stone-100 px-2 py-0.5 text-[10px] font-medium text-stone-700"
                      >
                        {m.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-stone-100 bg-stone-50/70 p-6">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-[10px] font-medium uppercase tracking-wider text-stone-500">
                      Başlangıç:
                    </span>
                    <div className="text-xl font-black text-stone-900 font-serif">
                      {prod.basePrice} TL
                    </div>
                  </div>

                  <Link
                    href={`/studio?product=${prod.category}`}
                    className="flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-xs font-bold text-white shadow-md transition-all hover:bg-amber-800"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                    <span>Özelleştir</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. CALL TO ACTION BANNER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[36px] bg-stone-900 px-8 py-14 text-center text-white shadow-2xl sm:px-16 sm:py-20">
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-amber-500/15 blur-3xl" />
          <div className="pointer-events-none absolute -left-20 -bottom-20 h-80 w-80 rounded-full bg-amber-700/20 blur-3xl" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <span className="inline-block rounded-full bg-amber-500/20 px-4 py-1 text-xs font-semibold text-amber-300">
              Ücretsiz Tasarla • Önizleme Anında Ekranında
            </span>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-serif">
              Eviniz veya Sevdikleriniz İçin Eşsiz Bir Hediye
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-sans">
              Fotoğrafınızı yükleyin, ürünün üzerinde nasıl durduğunu anında görün ve özel baskı atölyemizden kapınıza kadar takip edin.
            </p>
            <div className="pt-4">
              <Link
                href="/studio"
                className="inline-flex items-center gap-2.5 rounded-2xl bg-amber-600 px-8 py-4 text-xs font-bold text-white shadow-xl transition-all hover:bg-amber-500 hover:scale-102"
              >
                <Sparkles className="h-4 w-4" />
                <span>Canlı Tasarım Stüdyosunu Aç</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
