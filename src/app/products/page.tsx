/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Sparkles,
  ArrowRight,
  Palette,
  MessageCircle,
  ShieldCheck,
  Truck,
  Eye,
  X,
  ChevronRight,
  Layers,
  Scissors,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import { useProducts } from '@/lib/productStore';
import { useDealer } from '@/lib/dealerStore';
import type { Product, ProductCategory } from '@/types';

function ProductsContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category') as ProductCategory | null;
  const { products } = useProducts();
  const { dealer, isDealer } = useDealer();

  const [selectedCat, setSelectedCat] = useState<ProductCategory | 'all'>('all');
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (categoryParam) {
      setSelectedCat(categoryParam);
    }
  }, [categoryParam]);

  const availableProducts = isDealer
    ? products
    : products.filter((p) => !p.isDealerOnly);

  const filteredProducts =
    selectedCat === 'all'
      ? availableProducts
      : availableProducts.filter((p) => p.category === selectedCat);

  return (
    <div className="min-h-screen bg-stone-50/60 pb-16">
      {/* 1. HERO & BREADCRUMB */}
      <div className="border-b border-stone-200 bg-white py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {isDealer && dealer && (
            <div className="mb-4 inline-flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2 text-xs font-bold text-emerald-800">
              <Building2 className="h-4 w-4 text-emerald-700" />
              <span>
                Yetkili Bayi Girişi: <strong>{dealer.companyName}</strong> ({dealer.dealerCode}) — Toptan İskonto: %{dealer.discountRate * 100}
              </span>
              <Link href="/bayi" className="ml-2 text-[#d91015] underline hover:text-[#b3120f]">
                Bayi Portalı
              </Link>
            </div>
          )}

          <nav className="flex items-center gap-2 text-xs font-semibold text-stone-500 mb-3">
            <Link href="/" className="hover:text-[#d91015] transition">
              Ana Sayfa
            </Link>
            <ChevronRight className="h-3 w-3 text-stone-400" />
            <span className="text-stone-900 font-bold">Ürün Kataloğu</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-red-50 border border-red-200 px-3 py-1 text-[11px] font-bold text-[#d91015] mb-2 uppercase tracking-wide">
                ASANAT İmalat Koleksiyonu
              </span>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-stone-900 font-serif">
                Ürün Gruplarımız ve Modellerimiz
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-stone-600 max-w-2xl leading-relaxed font-sans">
                Halı tablolardan kişiye özel dokuma halılara, araç paspaslarından eğitici okul zeminlerine kadar tüm modellerimizi inceleyin; ister doğrudan sipariş verin, ister canlı 3D stüdyomuzda fotoğraflarınızla kişiselleştirin.
              </p>
            </div>

            <Link
              href="/studio"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#d91015] px-5 py-3 text-xs font-bold text-white shadow-md hover:bg-[#b3120f] transition shrink-0"
            >
              <Palette className="h-4 w-4" />
              <span>Özel Tasarım Stüdyosu</span>
            </Link>
          </div>

          {/* Category Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center gap-1.5 pt-2">
            {[
              { id: 'all', label: 'Tüm Koleksiyon', icon: '✨' },
              { id: 'carpet_art', label: 'Halı Tablolar', icon: '🖼️' },
              { id: 'rug', label: 'Salon Halıları & Kilim', icon: '🛋️' },
              { id: 'car_mat', label: 'Araç Paspasları', icon: '🚗' },
              { id: 'school_mat', label: 'Okul Oyun Halıları', icon: '🎒' },
              { id: 'protocol_rug', label: 'Protokol & Fuar', icon: '🏛️' },
              { id: 'promo', label: 'Bez Çanta & Sümen', icon: '🛍️' },
              { id: 'canvas', label: 'Kanvas Tablo', icon: '🎨' },
              { id: 'mug', label: 'Seramik Kupa', icon: '☕' },
              { id: 'doormat', label: 'Kapı Paspası', icon: '🚪' },
              { id: 'pillow', label: 'Kırlent', icon: '🛏️' },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id as ProductCategory | 'all')}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                  selectedCat === cat.id
                    ? 'bg-[#d91015] text-white shadow-md'
                    : 'border border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
        {/* 2. PRODUCT GRID */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((prod) => (
            <div
              key={prod.id}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xs transition-all duration-300 hover:border-[#d91015]/40 hover:shadow-xl"
            >
              <div>
                {/* Product Lifestyle Image */}
                <div className="relative h-64 w-full overflow-hidden bg-stone-100">
                  <img
                    src={prod.lifestyleImageUrl || prod.thumbnailUrl}
                    alt={prod.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                  <span className="absolute right-3.5 top-3.5 rounded-full bg-[#d91015]/90 px-3 py-1 text-[10px] font-bold text-white backdrop-blur-md uppercase tracking-wide">
                    {prod.category}
                  </span>

                  <button
                    type="button"
                    onClick={() => setDetailProduct(prod)}
                    className="absolute left-3.5 top-3.5 flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-[10px] font-bold text-stone-800 shadow-xs hover:bg-white transition"
                  >
                    <Eye className="h-3 w-3 text-[#d91015]" />
                    <span>Özellikleri İncele</span>
                  </button>

                  <div className="absolute bottom-3.5 left-4 right-4 text-white">
                    <p className="text-[11px] font-semibold text-amber-300 truncate">
                      {prod.tagline}
                    </p>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between text-[11px] text-stone-500">
                    <span className="font-semibold text-emerald-700">
                      {prod.minDpi} DPI Ultra HD İmalat
                    </span>
                    <span>{prod.dimensions.length} Farklı Ölçü</span>
                  </div>

                  <h3 className="mt-2 text-base font-bold text-stone-900 group-hover:text-[#d91015] transition line-clamp-2">
                    {prod.name}
                  </h3>
                  <p className="mt-2 text-xs text-stone-600 leading-relaxed line-clamp-2 font-sans">
                    {prod.description}
                  </p>

                  {/* Materials badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {prod.materials.map((m) => (
                      <span
                        key={m.id}
                        className="rounded-lg bg-stone-100 px-2.5 py-1 text-[10px] font-medium text-stone-700"
                      >
                        {m.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Price & Action footer */}
              <div className="border-t border-stone-100 bg-stone-50/70 p-5 sm:p-6 flex flex-col gap-3 min-w-0">
                <div className="flex items-baseline justify-between gap-2 min-w-0">
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] text-stone-400 uppercase font-bold tracking-wider block">
                      {isDealer ? 'Bayi Toptan Fiyatı' : 'Başlangıç Fiyatı'}
                    </span>
                    <div className="flex items-baseline gap-2">
                      <div className="text-lg sm:text-xl font-black text-stone-900 font-serif truncate">
                        {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(
                          isDealer
                            ? prod.dealerPrice || Math.round(prod.basePrice * (1 - (dealer?.discountRate || 0.3)))
                            : prod.basePrice
                        )}
                      </div>
                      {isDealer && (
                        <div className="text-xs text-stone-400 line-through font-serif">
                          {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(
                            prod.basePrice
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <a
                    href={`https://api.whatsapp.com/send?phone=905323638001&text=${encodeURIComponent(
                      `Merhaba ASANAT, "${prod.name}" ürünü hakkında bilgi ve fiyat teklifi almak istiyorum.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 shrink-0"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>WhatsApp Sor</span>
                  </a>
                </div>

                <div className="grid grid-cols-2 gap-2 min-w-0">
                  <button
                    type="button"
                    onClick={() => setDetailProduct(prod)}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white py-2.5 text-xs font-bold text-stone-700 hover:bg-stone-100 transition whitespace-nowrap min-w-0 truncate"
                  >
                    <Eye className="h-3.5 w-3.5 text-stone-500 shrink-0" />
                    <span className="truncate">Detay Gör</span>
                  </button>

                  <Link
                    href={`/studio?id=${prod.id}&product=${prod.category}`}
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-[#d91015] py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-[#b3120f] active:scale-95 whitespace-nowrap min-w-0 truncate"
                  >
                    <Palette className="h-3.5 w-3.5 text-white shrink-0" />
                    <span className="truncate">Canlı Tasarla</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 3. CONSULTATION / CUSTOM PROJECT BANNER */}
        <div className="rounded-3xl bg-[#1e293b] p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border-l-4 border-[#d91015]">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Özel Ölçü & Kurumsal İmalat
            </span>
            <h3 className="text-xl sm:text-2xl font-black font-serif">
              Aradığınız Ölçü veya Özel Tasarım Listede Yok mu?
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 max-w-xl">
              Fuar halıları, otel koridorları, cami ve mescit seccadeleri veya logonuzla özel araç paspası için Konya atölyemizden özel metraj fiyatı alın.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-[#d91015] px-6 py-3 text-xs font-bold text-white shadow-md hover:bg-[#b3120f] transition"
            >
              <span>İletişim & Teklif Formu</span>
            </Link>
            <a
              href="https://api.whatsapp.com/send?phone=905323638001&text=Merhaba,%20özel%20ölçü%20imalat%20için%20fiyat%20almak%20istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-[#4dc247] px-5 py-3 text-xs font-bold text-white shadow-md hover:bg-[#3cb036] transition"
            >
              <MessageCircle className="h-4 w-4 fill-white" />
              <span>WhatsApp (0532 363 80 01)</span>
            </a>
          </div>
        </div>
      </div>

      {/* 4. PRODUCT QUICK-VIEW MODAL */}
      {detailProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl">
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-stone-200 bg-white/95 backdrop-blur-xs px-6 py-4">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-red-50 border border-red-200 px-2.5 py-0.5 text-[10px] font-bold text-[#d91015] uppercase">
                  {detailProduct.category}
                </span>
                <span className="text-xs font-semibold text-stone-500">
                  Ürün Teknik Özellikleri
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDetailProduct(null)}
                className="rounded-full p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Product Visual */}
              <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-2xl bg-stone-100 border border-stone-200">
                <img
                  src={detailProduct.lifestyleImageUrl || detailProduct.thumbnailUrl}
                  alt={detailProduct.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <h3 className="text-xl font-black text-stone-900 font-serif">
                  {detailProduct.name}
                </h3>
                <p className="text-xs text-amber-800 font-medium mt-1">
                  {detailProduct.tagline}
                </p>
                <p className="mt-3 text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                  {detailProduct.description}
                </p>
              </div>

              {/* Dimensions matrix */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider">
                  Mevcut Ebat ve Ölçü Seçenekleri
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {detailProduct.dimensions.map((dim, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between rounded-xl bg-stone-50 border border-stone-200/80 px-3.5 py-2.5 text-xs text-stone-700"
                    >
                      <span className="font-medium">{dim.label}</span>
                      <span className="font-bold text-[#d91015]">
                        {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(
                          detailProduct.basePrice * dim.priceMultiplier
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Materials */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider">
                  Kumaş ve Doku Özellikleri
                </h4>
                <div className="space-y-2">
                  {detailProduct.materials.map((mat) => (
                    <div
                      key={mat.id}
                      className="rounded-xl border border-stone-200 bg-stone-50/50 p-3 text-xs"
                    >
                      <div className="font-bold text-stone-900">{mat.name}</div>
                      <div className="text-[11px] text-stone-600 mt-0.5">{mat.description}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quality Badges */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200/70 p-3 text-xs text-emerald-800">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Solmayan Orijinal Pigment</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-blue-50 border border-blue-200/70 p-3 text-xs text-blue-900">
                  <Truck className="h-4 w-4 shrink-0 text-blue-600" />
                  <span>Sigortalı Rulo Paketleme</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="border-t border-stone-200 pt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 min-w-0">
                <Link
                  href={`/studio?id=${detailProduct.id}&product=${detailProduct.category}`}
                  onClick={() => setDetailProduct(null)}
                  className="w-full sm:w-1/2 flex items-center justify-center gap-2 rounded-xl bg-[#d91015] py-3 text-xs font-bold text-white shadow-md hover:bg-[#b3120f] transition text-center"
                >
                  <Palette className="h-4 w-4 shrink-0" />
                  <span>Stüdyoda Canlı Tasarla</span>
                </Link>

                <a
                  href={`https://api.whatsapp.com/send?phone=905323638001&text=${encodeURIComponent(
                    `Merhaba ASANAT, "${detailProduct.name}" ürünü hakkında bilgi ve sipariş detaylarını öğrenmek istiyorum.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-1/2 flex items-center justify-center gap-2 rounded-xl bg-[#4dc247] py-3 text-xs font-bold text-white shadow-md hover:bg-[#3cb036] transition text-center"
                >
                  <MessageCircle className="h-4 w-4 fill-white shrink-0" />
                  <span>WhatsApp ile Sipariş Ver</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#d91015] border-t-transparent" />
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
