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
  HelpCircle,
  RotateCcw,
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
    imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=900&q=80',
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
      {/* 1. PRODUCT CATEGORY SELECTOR TABS */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-stone-900 font-serif">
            Canlı Baskı & Tasarım Stüdyosu
          </h1>
          <p className="text-xs text-stone-500">
            Fotoğrafını yükle; ürünün dokusunu, ışığını ve basılmış halini canlı olarak incele.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-stone-200 bg-white p-1.5 shadow-sm">
          {[
            { id: 'rug', label: '🛋️ Halı & Kilim' },
            { id: 'mug', label: '☕ Kupa' },
            { id: 'doormat', label: '🚪 Paspas' },
            { id: 'canvas', label: '🖼️ Kanvas' },
            { id: 'pillow', label: '🛏️ Kırlent' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => handleSwitchCategory(item.id as ProductCategory)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                currentProduct.category === item.id
                  ? 'bg-stone-900 text-white shadow'
                  : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2. STUDIO WORKSPACE GRID */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left Column: Interactive Visual Canvas */}
        <div className="lg:col-span-7">
          <ProductPreviewCanvas
            product={currentProduct}
            design={design}
            selectedEdgeFinish={selectedEdgeFinish}
          />
        </div>

        {/* Right Column: Customizer Controls & Material Selection */}
        <div className="space-y-6 lg:col-span-5">
          {/* Sub-tab navigation */}
          <div className="flex rounded-xl border border-stone-200 bg-stone-100 p-1">
            <button
              onClick={() => setActiveTab('design')}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
                activeTab === 'design'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Sliders className="h-3.5 w-3.5" />
              <span>Görsel & Efektler</span>
            </button>
            <button
              onClick={() => setActiveTab('material')}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
                activeTab === 'material'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Ebat & Malzeme</span>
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

          {/* Bottom Price and Add-to-Cart Bar */}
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
        <div className="flex min-h-[50vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-amber-800 border-t-transparent" />
        </div>
      }
    >
      <StudioContent />
    </Suspense>
  );
}
