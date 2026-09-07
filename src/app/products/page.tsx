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
import { Sparkles, ArrowRight, Check, Maximize2, Layers } from 'lucide-react';
import { PRODUCTS } from '@/lib/mockData';
import type { ProductCategory } from '@/types';

export default function ProductsPage() {
  const [selectedCat, setSelectedCat] = useState<ProductCategory | 'all'>('all');

  const filteredProducts =
    selectedCat === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCat);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="inline-block rounded-full bg-amber-100/70 border border-amber-300/80 px-3.5 py-1 text-xs font-semibold text-amber-900 mb-3">
          Özel Baskı Ürün Kataloğu
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl font-serif">
          Kişiselleştirilebilir Ürün Koleksiyonu
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
          İstediğiniz ham ürünü seçin, tasarım stüdyomuzda kendi görselinizle canlı 3D simülasyonda dakikalar içinde özelleştirin.
        </p>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {[
            { id: 'all', label: 'Tüm Koleksiyon', icon: '✨' },
            { id: 'rug', label: 'Halı & Kilim', icon: '🛋️' },
            { id: 'mug', label: 'Seramik Kupa', icon: '☕' },
            { id: 'doormat', label: 'Kapı Paspası', icon: '🚪' },
            { id: 'canvas', label: 'Kanvas Tablo', icon: '🖼️' },
            { id: 'pillow', label: 'Kırlent', icon: '🛏️' },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.id as ProductCategory | 'all')}
              className={`flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-bold transition-all ${
                selectedCat === cat.id
                  ? 'bg-stone-900 text-white shadow-md scale-102'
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
            className="group flex flex-col justify-between overflow-hidden rounded-[28px] border border-stone-200/90 bg-white shadow-sm transition-all duration-300 hover:border-amber-700/40 hover:shadow-2xl"
          >
            <div>
              {/* Product Lifestyle Image */}
              <div className="relative h-64 w-full overflow-hidden bg-stone-100">
                <img
                  src={prod.lifestyleImageUrl}
                  alt={prod.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />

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
                    {prod.minDpi} DPI Baskı
                  </span>
                  <span>{prod.dimensions.length} Farklı Ebat</span>
                </div>

                <h3 className="mt-2 text-lg font-bold text-stone-900 font-serif group-hover:text-amber-900 transition-colors">
                  {prod.name}
                </h3>
                <p className="mt-1.5 text-xs text-stone-500 line-clamp-2 leading-relaxed">
                  {prod.description}
                </p>

                <div className="mt-5 space-y-2 border-t border-stone-100 pt-4 text-xs text-stone-600">
                  <div className="flex items-center gap-1.5 font-semibold text-stone-800">
                    <Maximize2 className="h-3.5 w-3.5 text-amber-700" />
                    <span>Mevcut Ölçüler:</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {prod.dimensions.map((d) => (
                      <span
                        key={d.label}
                        className="rounded-lg bg-stone-100 px-2.5 py-1 text-[11px] font-medium text-stone-700"
                      >
                        {d.label.split(' ')[0]} {d.label.split(' ')[1]} {d.label.split(' ')[2]}
                      </span>
                    ))}
                  </div>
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
                  <span>Kişiselleştir</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
