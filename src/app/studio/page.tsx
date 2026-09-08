/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Sparkles,
  Sliders,
  Layers,
  Camera,
  MessageCircle,
  Eye,
  Check,
} from 'lucide-react';
import { useProducts } from '@/lib/productStore';
import type {
  CustomDesign,
  EdgeFinishOption,
  MaterialOption,
  Product,
  ProductCategory,
  ProductDimensionOption,
} from '@/types';
import ProductPreviewCanvas from '@/components/studio/ProductPreviewCanvas';
import RoomCompositor from '@/components/studio/RoomCompositor';
import CustomizerControls from '@/components/studio/CustomizerControls';
import MaterialSelector from '@/components/studio/MaterialSelector';
import PriceSummaryBar from '@/components/studio/PriceSummaryBar';
import WhatsAppOrderModal from '@/components/studio/WhatsAppOrderModal';
import { calculateItemUnitPrice } from '@/lib/pricing';
import { logger } from '@/lib/logger';

function StudioContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { products } = useProducts();

  const productCategoryParam = searchParams.get('product') as ProductCategory;
  const productIdParam = searchParams.get('id');

  const currentProduct = useMemo(() => {
    if (productIdParam) {
      const match = products.find((p) => p.id === productIdParam);
      if (match) return match;
    }
    if (productCategoryParam) {
      const match = products.find((p) => p.category === productCategoryParam);
      if (match) return match;
    }
    const signatureArt = products.find((p) => p.category === 'carpet_art');
    return signatureArt || products[0] || null;
  }, [products, productIdParam, productCategoryParam]);

  const [viewMode, setViewMode] = useState<'3d' | 'room'>('3d');
  const [activeTab, setActiveTab] = useState<'design' | 'material'>('design');
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);

  const [selectedDimension, setSelectedDimension] = useState<ProductDimensionOption | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialOption | null>(null);
  const [selectedEdgeFinish, setSelectedEdgeFinish] = useState<EdgeFinishOption | undefined>(undefined);

  const [design, setDesign] = useState<CustomDesign>({
    id: 'dsg-' + Math.random().toString(36).substring(2, 9),
    productId: currentProduct?.id || 'prod-01',
    imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=85',
    transform: { zoom: 1, rotate: 0, x: 0, y: 0 },
    filterPreset: 'normal',
    createdAt: new Date().toISOString(),
  });

  useEffect(() => {
    if (currentProduct) {
      setSelectedDimension(currentProduct.dimensions[0] || null);
      setSelectedMaterial(currentProduct.materials[0] || null);
      setSelectedEdgeFinish(currentProduct.edgeFinishes?.[0] || undefined);
    }
  }, [currentProduct]);

  const unitPrice = useMemo(() => {
    if (!currentProduct || !selectedDimension || !selectedMaterial) return 0;
    return calculateItemUnitPrice(
      currentProduct.basePrice,
      selectedDimension,
      selectedMaterial,
      selectedEdgeFinish
    );
  }, [currentProduct, selectedDimension, selectedMaterial, selectedEdgeFinish]);

  const handleUpdateDesign = (updated: Partial<CustomDesign>) => {
    setDesign((prev) => ({ ...prev, ...updated }));
  };

  const handleSwitchCategory = (cat: ProductCategory) => {
    router.push(`/studio?product=${cat}`);
    logger.info('STUDIO_CATEGORY_SWITCH', `User switched to category ${cat}`);
  };

  if (!currentProduct || !selectedDimension || !selectedMaterial) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#d91015] border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* 1. BREADCRUMB */}
      <nav className="flex items-center gap-2 text-xs font-semibold text-stone-500 mb-4">
        <Link href="/" className="hover:text-[#d91015] transition">
          Ana Sayfa
        </Link>
        <span className="text-stone-300">/</span>
        <Link href="/products" className="hover:text-[#d91015] transition">
          Ürünler
        </Link>
        <span className="text-stone-300">/</span>
        <span className="text-stone-900 font-bold">Özel Tasarım Stüdyosu</span>
      </nav>

      {/* 2. PRODUCT CATEGORY SELECTOR HEADER */}
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d91015]/30 bg-red-50 px-3 py-1 text-xs font-semibold text-[#d91015] mb-2">
            <Sparkles className="h-3.5 w-3.5 text-[#d91015]" />
            <span>ASANAT Canlı Kişiselleştirme & Mekânda Gör Stüdyosu</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 font-serif sm:text-4xl">
            {currentProduct.name}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-stone-500 max-w-xl">
            {currentProduct.description}
          </p>
        </div>

        {/* Product Switcher Pills */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-stone-200 bg-white p-1.5 shadow-sm">
          {[
            { id: 'carpet_art', label: 'Halı Tablo', icon: '🖼️' },
            { id: 'rug', label: 'Salon Halısı & Kilim', icon: '🛋️' },
            { id: 'car_mat', label: 'Araç Paspası', icon: '🚗' },
            { id: 'mug', label: 'Seramik Kupa', icon: '☕' },
            { id: 'doormat', label: 'Kapı Paspası', icon: '🚪' },
            { id: 'canvas', label: 'Kanvas Tablo', icon: '🎨' },
            { id: 'pillow', label: 'Kırlent', icon: '🛏️' },
          ].map((item) => {
            const isActive = currentProduct.category === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSwitchCategory(item.id as ProductCategory)}
                className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-[#d91015] text-white shadow-md'
                    : 'text-stone-600 hover:bg-red-50 hover:text-[#d91015]'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. MODE SWITCH TABS (3D CANVAS vs. ROOM COMPOSITOR) */}
      <div className="mb-6 flex items-center justify-between rounded-2xl border border-stone-200 bg-white p-2 shadow-sm">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode('3d')}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
              viewMode === '3d'
                ? 'bg-[#d91015] text-white shadow-sm'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            <Eye className="h-4 w-4" />
            <span>1. Ürün Tasarımı & 3D Doku</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('room')}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
              viewMode === 'room'
                ? 'bg-[#d91015] text-white shadow-sm'
                : 'bg-red-50 text-[#d91015] hover:bg-red-100 border border-red-200'
            }`}
          >
            <Camera className="h-4 w-4" />
            <span>2. 📸 Odanızda / Masanızda Gör (Fotoğrafa Yerleştir)</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsWhatsAppModalOpen(true)}
          className="hidden sm:flex items-center gap-2 rounded-xl bg-[#4dc247] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#3cb036] transition"
        >
          <MessageCircle className="h-3.5 w-3.5 fill-white" />
          <span>WhatsApp Siparişi</span>
        </button>
      </div>

      {/* 3. STUDIO WORKSPACE GRID */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left Column: Interactive Canvas or Room Compositor */}
        <div className="lg:col-span-7 lg:sticky lg:top-24">
          {viewMode === '3d' ? (
            <ProductPreviewCanvas
              product={currentProduct}
              design={design}
              selectedEdgeFinish={selectedEdgeFinish}
              onUpdateTransform={(newTransform) => handleUpdateDesign({ transform: newTransform })}
            />
          ) : (
            <RoomCompositor
              product={currentProduct}
              design={design}
              selectedEdgeFinish={selectedEdgeFinish}
              onOpenWhatsAppOrder={() => setIsWhatsAppModalOpen(true)}
            />
          )}
        </div>

        {/* Right Column: Customizer Controls & Material Selection */}
        <div className="space-y-6 lg:col-span-5">
          {/* Sub-tab navigation */}
          <div className="flex rounded-2xl border border-stone-200/90 bg-stone-100 p-1.5 shadow-xs">
            <button
              type="button"
              onClick={() => setActiveTab('design')}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition-all ${
                activeTab === 'design'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Sliders className="h-4 w-4 text-amber-700" />
              <span>Görsel & Tasarım Düzenle</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('material')}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition-all ${
                activeTab === 'material'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Layers className="h-4 w-4 text-amber-700" />
              <span>Ebat, Kumaş & Kenar</span>
            </button>
          </div>

          {activeTab === 'design' ? (
            <CustomizerControls
              design={design}
              onChange={handleUpdateDesign}
            />
          ) : (
            <MaterialSelector
              product={currentProduct}
              selectedDimension={selectedDimension}
              selectedMaterial={selectedMaterial}
              selectedEdgeFinish={selectedEdgeFinish}
              onSelectDimension={setSelectedDimension}
              onSelectMaterial={setSelectedMaterial}
              onSelectEdgeFinish={setSelectedEdgeFinish}
            />
          )}

          {/* Bottom Floating Price and WhatsApp Order Bar */}
          <PriceSummaryBar
            unitPrice={unitPrice}
            selectedDimensionLabel={selectedDimension.label}
            selectedMaterialName={selectedMaterial.name}
            onOpenWhatsAppOrder={() => setIsWhatsAppModalOpen(true)}
            onToggleRoomView={() => setViewMode((m) => (m === '3d' ? 'room' : '3d'))}
            isRoomViewActive={viewMode === 'room'}
          />
        </div>
      </div>

      {/* 4. WHATSAPP ORDER MODAL */}
      <WhatsAppOrderModal
        isOpen={isWhatsAppModalOpen}
        onClose={() => setIsWhatsAppModalOpen(false)}
        product={currentProduct}
        design={design}
        selectedDimension={selectedDimension}
        selectedMaterial={selectedMaterial}
        selectedEdgeFinish={selectedEdgeFinish}
        totalPrice={unitPrice}
      />
    </div>
  );
}

export default function StudioPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#d91015] border-t-transparent" />
            <span className="text-xs font-semibold text-stone-500 font-sans">ASANAT Stüdyosu Yükleniyor...</span>
          </div>
        </div>
      }
    >
      <StudioContent />
    </Suspense>
  );
}
