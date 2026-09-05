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
  Sparkles,
  ArrowRight,
  UploadCloud,
  Eye,
  Truck,
  ShieldCheck,
  CheckCircle,
  Star,
} from 'lucide-react';
import { PRODUCTS } from '@/lib/mockData';

export default function HomePage() {
  return (
    <div className="space-y-16 pb-20">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-stone-200 bg-gradient-to-b from-stone-100/70 via-[#FAF8F5] to-[#FAF8F5] pt-12 pb-20 sm:pt-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1.5 text-xs font-semibold text-amber-900 shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-amber-700" />
                <span>Yeni Nesil Print-on-Demand (İsteğe Bağlı Baskı) Platformu</span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl lg:text-6xl font-serif">
                Kendi Fotoğrafını <br />
                <span className="text-amber-800 underline decoration-amber-300/60 decoration-wavy">
                  Halıya, Kupaya, Tabloya
                </span>{' '}
                Dönüştür.
              </h1>

              <p className="max-w-xl text-base text-stone-600 sm:text-lg leading-relaxed">
                İster sevdiklerinizin bir anısı, ister evcil hayvanınızın fotoğrafı, ister kendi çiziminiz... Fotoğrafınızı yükleyin, anında 3D dokulu canlı önizleyin, 300 DPI baskı kalitesiyle kapınıza getirelim.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center pt-2">
                <Link
                  href="/studio"
                  className="flex items-center justify-center gap-2.5 rounded-2xl bg-stone-900 px-8 py-4 text-sm font-bold text-white shadow-xl transition hover:bg-stone-800 hover:shadow-stone-900/20"
                >
                  <Sparkles className="h-4 w-4 text-amber-400" />
                  <span>Hemen Tasarlamaya Başla</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/products"
                  className="flex items-center justify-center rounded-2xl border border-stone-300 bg-white px-7 py-4 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
                >
                  Ürün Koleksiyonunu İncele
                </Link>
              </div>

              <div className="flex items-center gap-6 pt-4 text-xs font-medium text-stone-500">
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                  <span>300 DPI Kayıpsız Baskı</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                  <span>Çamaşır Makinesinde Yıkanabilir Halılar</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                  <span>Solmayan Pigment Renkler</span>
                </div>
              </div>
            </div>

            {/* Hero Visual Mockup Teaser */}
            <div className="relative lg:col-span-5">
              <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-stone-200 bg-white p-4 shadow-2xl">
                <div className="relative h-80 w-full overflow-hidden rounded-2xl bg-stone-100">
                  <img
                    src="https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=1000&q=80"
                    alt="Custom printed living room rug"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-bold uppercase text-stone-950">
                      Canlı Dokuma Halı
                    </span>
                    <h3 className="mt-1 text-base font-bold">120 x 180 cm Özel Chenille Baskı</h3>
                    <p className="text-xs text-stone-200">Kişiye özel saçak ve taban seçeneğiyle</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-1.5">
                      <div className="h-6 w-6 rounded-full bg-amber-600 text-[10px] font-bold text-white flex items-center justify-center">A</div>
                      <div className="h-6 w-6 rounded-full bg-stone-800 text-[10px] font-bold text-white flex items-center justify-center">E</div>
                      <div className="h-6 w-6 rounded-full bg-emerald-600 text-[10px] font-bold text-white flex items-center justify-center">M</div>
                    </div>
                    <span className="text-xs font-semibold text-stone-700">1.400+ Memnun Sipariş</span>
                  </div>
                  <div className="flex items-center text-amber-500 text-xs">
                    <Star className="h-3.5 w-3.5 fill-amber-500" />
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
            Dünyaca ünlü print-on-demand mantığıyla çalışıyoruz: Sıfır stok israfı, %100 sana özel üretim.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="relative rounded-2xl border border-stone-200 bg-white p-7 shadow-sm transition hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-900">
              <UploadCloud className="h-6 w-6" />
            </div>
            <span className="mt-4 block text-xs font-bold uppercase tracking-wider text-amber-800">1. Adım</span>
            <h4 className="mt-1 text-base font-bold text-stone-900">Fotoğrafını / Tasarımını Yükle</h4>
            <p className="mt-2 text-xs text-stone-600 leading-relaxed">
              Telefonundaki galeriden veya bilgisayarından yüksek çözünürlüklü görselini seç. İster aile fotoğrafı, ister evcil hayvanın, ister dijital sanat eserin.
            </p>
          </div>

          <div className="relative rounded-2xl border border-stone-200 bg-white p-7 shadow-sm transition hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-900">
              <Eye className="h-6 w-6" />
            </div>
            <span className="mt-4 block text-xs font-bold uppercase tracking-wider text-amber-800">2. Adım</span>
            <h4 className="mt-1 text-base font-bold text-stone-900">Canlı 3D & Doku Stüdyosunda Gör</h4>
            <p className="mt-2 text-xs text-stone-600 leading-relaxed">
              Fotoğrafını ürünün üstünde ölçekle, döndür, isim veya mesaj ekle. Kupanın silindirik eğriliğini, halının dokuma kumaşını ekranda birebir gör.
            </p>
          </div>

          <div className="relative rounded-2xl border border-stone-200 bg-white p-7 shadow-sm transition hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-900">
              <Truck className="h-6 w-6" />
            </div>
            <span className="mt-4 block text-xs font-bold uppercase tracking-wider text-amber-800">3. Adım</span>
            <h4 className="mt-1 text-base font-bold text-stone-900">300 DPI Kaliteyle Kapına Gelsin</h4>
            <p className="mt-2 text-xs text-stone-600 leading-relaxed">
              Siparişin atölyemize düştüğünde kayıpsız dosyan dijital tekstil veya UV baskı makinesine iletilir, özenle dikilip paketlenerek kapına teslim edilir.
            </p>
          </div>
        </div>
      </section>

      {/* 3. PRODUCT CATALOG SHOWCASE */}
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

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((prod) => (
            <div
              key={prod.id}
              className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:border-amber-700/40 hover:shadow-lg"
            >
              <div>
                <div className="relative h-48 w-full overflow-hidden rounded-xl bg-stone-100">
                  <div className="flex h-full w-full items-center justify-center p-6 text-center text-stone-400">
                    <span className="text-xs font-semibold text-stone-600">
                      {prod.category === 'rug' && '🛋️ Halı & Kilim Şablonu'}
                      {prod.category === 'mug' && '☕ Seramik Kupa Şablonu'}
                      {prod.category === 'doormat' && '🚪 Kapı Paspası Şablonu'}
                      {prod.category === 'canvas' && '🖼️ Kanvas Tablo Şablonu'}
                      {prod.category === 'pillow' && '🛏️ Kırlent Şablonu'}
                    </span>
                  </div>
                  <span className="absolute right-3 top-3 rounded-full bg-stone-900/80 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm uppercase">
                    {prod.category}
                  </span>
                </div>

                <div className="mt-4">
                  <h4 className="text-base font-bold text-stone-900">{prod.name}</h4>
                  <p className="mt-1 text-xs text-stone-500 line-clamp-2">
                    {prod.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-stone-100 pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-stone-500">Başlangıç Fiyatı:</span>
                  <span className="text-lg font-black text-stone-900">
                    {prod.basePrice} TL
                  </span>
                </div>

                <Link
                  href={`/studio?product=${prod.category}`}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-stone-900 py-2.5 text-xs font-bold text-white transition hover:bg-stone-800"
                >
                  <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                  <span>Kişiselleştir & Tasarla</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. CALL TO ACTION BANNER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-stone-900 px-6 py-12 text-center text-white shadow-2xl sm:px-12 sm:py-16">
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <span className="rounded-full bg-amber-500/20 px-3.5 py-1 text-xs font-semibold text-amber-300">
              Hemen Başla • Kurulum Gerektirmez
            </span>
            <h2 className="text-2xl font-bold tracking-tight sm:text-4xl font-serif">
              Hayalindeki Tasarımı Gerçeğe Dönüştür
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              Özel baskı stüdyomuz tamamen ücretsizdir. Fotoğrafını yükle, ürünün üzerinde nasıl durduğunu anında canlı gör ve siparişini kolayca oluştur.
            </p>
            <div className="pt-4">
              <Link
                href="/studio"
                className="inline-flex items-center gap-2 rounded-2xl bg-amber-600 px-8 py-3.5 text-xs font-bold text-white shadow-lg transition hover:bg-amber-500"
              >
                <Sparkles className="h-4 w-4" />
                <span>Canlı Stüdyoyu Aç</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
