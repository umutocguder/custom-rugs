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
import {
  Sparkles,
  Sliders,
  Layers,
  ArrowRight,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { PRODUCTS } from '@/lib/mockData';
import type {
  CustomDesign,
  EdgeFinishOption,
  MaterialOption,
  Product,
  ProductCategory,
  ProductDimensionOption,
  CartItem,
} from '@/types';
import ProductPreviewCanvas from '@/components/studio/ProductPreviewCanvas';
import CustomizerControls from '@/components/studio/CustomizerControls';
import MaterialSelector from '@/components/studio/MaterialSelector';
import PriceSummaryBar from '@/components/studio/PriceSummaryBar';
import { calculateItemUnitPrice } from '@/lib/pricing';
import { useCart } from '@/context/CartContext';
import { logger } from '@/lib/logger';

function StudioContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { addToCart } = useCart();

  const productCategoryParam = (searchParams.get('product') as ProductCategory) || 'rug';

  const currentProduct = useMemo(() => {
    return (
      PRODUCTS.find((p) => p.category === productCategoryParam) ||
      PRODUCTS[0]
    );
  }, [productCategoryParam]);

  const [activeTab, setActiveTab] = useState<'design' | 'material'>('design');

  const [selectedDimension, setSelectedDimension] = useState<ProductDimensionOption>(
    currentProduct.dimensions[0]
  );
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialOption>(
    currentProduct.materials[0]
  );
  const [selectedEdgeFinish, setSelectedEdgeFinish] = useState<EdgeFinishOption | undefined>(
    currentProduct.edgeFinishes?.[0]
  );

  const [design, setDesign] = useState<CustomDesign>({
    id: 'dsg-' + Math.random().toString(36).substring(2, 9),
    productId: currentProduct.id,
    imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=85',
    transform: { zoom: 1, rotate: 0, x: 0, y: 0 },
    filterPreset: 'normal',
    createdAt: new Date().toISOString(),
  });

  useEffect(() => {
    setSelectedDimension(currentProduct.dimensions[0]);
    setSelectedMaterial(currentProduct.materials[0]);
    setSelectedEdgeFinish(currentProduct.edgeFinishes?.[0]);
  }, [currentProduct]);

  const unitPrice = useMemo(() => {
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
    logger.info('STUDIO_CATEGORY_SWITCH', `User switched to ${cat}`);
  };

  const handleAddToCart = () => {
    const cartItem: CartItem = {
      id: 'cart-' + Math.random().toString(36).substring(2, 9),
      productId: currentProduct.id,
      productName: currentProduct.name,
      productCategory: currentProduct.category,
      basePrice: currentProduct.basePrice,
      unitPrice,
      quantity: 1,
      totalPrice: unitPrice,
      selectedDimension,
      selectedMaterial,
      selectedEdgeFinish,
      design: {
        ...design,
        productId: currentProduct.id,
      },
    };

    addToCart(cartItem);
    logger.audit('CART_ADD_ITEM', `Added ${currentProduct.name} to cart`, {
      metadata: {
        productId: currentProduct.id,
        dimension: selectedDimension.label,
        material: selectedMaterial.name,
        price: unitPrice,
      },
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push('/checkout');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* 1. PRODUCT CATEGORY SELECTOR HEADER */}
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900 mb-2">
            <Sparkles className="h-3.5 w-3.5 text-amber-700" />
            <span>3D & Doku Kişiselleştirme Motoru</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 font-serif sm:text-4xl">
            Canlı Tasarım Stüdyosu
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-stone-500 max-w-xl">
            Fotoğrafınızı yükleyin, ürün üzerinde sürükleyip ayarlayın ve 300 DPI baskı kalitesiyle anında görün.
          </p>
        </div>

        {/* Product Pills */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-stone-200 bg-white p-1.5 shadow-sm">
          {[
            { id: 'rug', label: 'Salon Halısı & Kilim', icon: '🛋️' },
            { id: 'mug', label: 'Seramik Kupa', icon: '☕' },
            { id: 'doormat', label: 'Kapı Paspası', icon: '🚪' },
            { id: 'canvas', label: 'Kanvas Tablo', icon: '🖼️' },
            { id: 'pillow', label: 'Kırlent', icon: '🛏️' },
          ].map((item) => {
            const isActive = currentProduct.category === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSwitchCategory(item.id as ProductCategory)}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-stone-900 text-white shadow-md'
                    : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. STUDIO WORKSPACE GRID */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left Column: Interactive 3D Mockup Visual Canvas */}
        <div className="lg:col-span-7 lg:sticky lg:top-24">
          <ProductPreviewCanvas
            product={currentProduct}
            design={design}
            selectedEdgeFinish={selectedEdgeFinish}
            onUpdateTransform={(newTransform) => handleUpdateDesign({ transform: newTransform })}
          />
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
              <span>Ebat, Kumaş & Saçak</span>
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

          {/* Bottom Floating Price and Add-to-Cart Bar */}
          <PriceSummaryBar
            unitPrice={unitPrice}
            selectedDimensionLabel={selectedDimension.label}
            selectedMaterialName={selectedMaterial.name}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            hasCustomImage={Boolean(design.imageUrl)}
          />
        </div>
      </div>
    </div>
  );
}

export default function StudioPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-amber-800 border-t-transparent" />
            <span className="text-xs font-semibold text-stone-500 font-sans">Stüdyo Yükleniyor...</span>
          </div>
        </div>
      }
    >
      <StudioContent />
    </Suspense>
  );
}
