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
  Palette,
  MessageCircle,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { useProducts } from '@/lib/productStore';
import type { ProductCategory } from '@/types';

export default function ProductsPage() {
  const { products } = useProducts();
  const [selectedCat, setSelectedCat] = useState<ProductCategory | 'all'>('all');

  const filteredProducts =
    selectedCat === 'all'
      ? products
      : products.filter((p) => p.category === selectedCat);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="inline-block rounded-full bg-amber-100/70 border border-amber-300/80 px-3.5 py-1 text-xs font-semibold text-amber-900 mb-3">
          ASANAT Özel Baskı & Dokuma Koleksiyonu
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl font-serif">
          Ürün Gruplarımız ve Modellerimiz
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
          İstediğiniz ham ürünü seçin; canlı 3D stüdyomuzda veya kendi odanızın fotoğrafı üzerinde tasarlayın, WhatsApp ile anında sipariş verin.
        </p>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {[
            { id: 'all', label: 'Tüm Koleksiyon', icon: '✨' },
            { id: 'carpet_art', label: 'Halı Tablolar', icon: '🖼️' },
            { id: 'rug', label: 'Halı & Kilim', icon: '🛋️' },
            { id: 'car_mat', label: 'Araç Paspası', icon: '🚗' },
            { id: 'mug', label: 'Seramik Kupa', icon: '☕' },
            { id: 'doormat', label: 'Kapı Paspası', icon: '🚪' },
            { id: 'canvas', label: 'Kanvas Tablo', icon: '🎨' },
            { id: 'pillow', label: 'Kırlent', icon: '🛏️' },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.id as ProductCategory | 'all')}
              className={`flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-bold transition-all ${
                selectedCat === cat.id
                  ? 'bg-[#001138] text-white shadow-md'
                  : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-50'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((prod) => (
          <div
            key={prod.id}
            className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-stone-200/90 bg-white shadow-sm transition-all duration-300 hover:border-amber-700/40 hover:shadow-xl"
          >
            <div>
              {/* Product Lifestyle Image */}
              <div className="relative h-64 w-full overflow-hidden bg-stone-100">
                <img
                  src={prod.lifestyleImageUrl || prod.thumbnailUrl}
                  alt={prod.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />

                <span className="absolute right-3.5 top-3.5 rounded-full bg-[#001138]/90 px-3 py-1 text-[10px] font-bold text-white backdrop-blur-md uppercase tracking-wide">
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
                    {prod.minDpi} DPI Ultra HD Baskı
                  </span>
                  <span>{prod.dimensions.length} Farklı Ebat</span>
                </div>

                <h3 className="mt-2 text-base font-bold text-stone-900 group-hover:text-amber-900 transition">
                  {prod.name}
                </h3>
                <p className="mt-2 text-xs text-stone-600 leading-relaxed line-clamp-3">
                  {prod.description}
                </p>

                {/* Materials badges */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {prod.materials.map((m) => (
                    <span
                      key={m.id}
                      className="rounded-lg bg-stone-100 px-2 py-0.5 text-[10px] font-medium text-stone-600"
                    >
                      {m.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Price & Action footer */}
            <div className="border-t border-stone-100 bg-stone-50/60 p-6 flex flex-col gap-3">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-[10px] text-stone-400 uppercase font-semibold">
                    Başlangıç Fiyatı
                  </span>
                  <div className="text-xl font-black text-stone-900 font-serif">
                    {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(
                      prod.basePrice
                    )}
                  </div>
                </div>

                <a
                  href={`https://api.whatsapp.com/send?phone=905323638001&text=${encodeURIComponent(
                    `Merhaba, ${prod.name} ürünü hakkında bilgi almak istiyorum.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Danış</span>
                </a>
              </div>

              <Link
                href={`/studio?id=${prod.id}&product=${prod.category}`}
                className="flex items-center justify-center gap-2 rounded-2xl bg-[#001138] py-3 text-xs font-bold text-white shadow-md transition hover:bg-[#091836] active:scale-95"
              >
                <Palette className="h-4 w-4 text-amber-300" />
                <span>Bu Ürünü Canlı Tasarla</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
