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
import { Sparkles, ArrowRight, Check } from 'lucide-react';
import { PRODUCTS } from '@/lib/mockData';
import type { ProductCategory } from '@/types';

export default function ProductsPage() {
  const [selectedCat, setSelectedCat] = useState<ProductCategory | 'all'>('all');

  const filteredProducts =
    selectedCat === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCat);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl font-serif">
          Kişiselleştirilebilir Ürün Koleksiyonu
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-xs sm:text-sm text-stone-500">
          İstediğiniz ham ürünü seçin, tasarım stüdyomuzda kendi görselinizle dakikalar içinde canlı olarak özelleştirin.
        </p>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {[
            { id: 'all', label: 'Tüm Koleksiyon' },
            { id: 'rug', label: 'Halı & Kilim' },
            { id: 'mug', label: 'Seramik Kupa' },
            { id: 'doormat', label: 'Kapı Paspası' },
            { id: 'canvas', label: 'Kanvas Tablo' },
            { id: 'pillow', label: 'Kırlent' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCat(cat.id as ProductCategory | 'all')}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                selectedCat === cat.id
                  ? 'bg-stone-900 text-white shadow-md'
                  : 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((prod) => (
          <div
            key={prod.id}
            className="flex flex-col justify-between overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition hover:border-amber-800/40 hover:shadow-xl"
          >
            <div className="p-6">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-900 uppercase">
                  {prod.category}
                </span>
                <span className="text-[11px] font-semibold text-emerald-700">
                  {prod.minDpi} DPI Çözünürlük
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold text-stone-900 font-serif">
                {prod.name}
              </h3>
              <p className="mt-1 text-xs text-stone-500 leading-relaxed">
                {prod.description}
              </p>

              <div className="mt-6 space-y-2 border-t border-stone-100 pt-4 text-xs text-stone-600">
                <div className="font-semibold text-stone-800">Seçenekler:</div>
                <div className="flex flex-wrap gap-1.5">
                  {prod.dimensions.map((d) => (
                    <span
                      key={d.label}
                      className="rounded-lg bg-stone-100 px-2 py-1 text-[11px] text-stone-700"
                    >
                      {d.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-stone-100 bg-stone-50/60 p-6">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-[11px] text-stone-500">Başlangıç:</span>
                  <div className="text-xl font-black text-stone-900">{prod.basePrice} TL</div>
                </div>
                <Link
                  href={`/studio?product=${prod.category}`}
                  className="flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-xs font-bold text-white shadow transition hover:bg-stone-800"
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
