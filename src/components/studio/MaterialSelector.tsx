/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

'use client';

import React from 'react';
import type { EdgeFinishOption, MaterialOption, Product, ProductDimensionOption } from '@/types';
import { Layers, Scissors, Maximize2, Check } from 'lucide-react';

interface MaterialSelectorProps {
  product: Product;
  selectedDimension: ProductDimensionOption;
  selectedMaterial: MaterialOption;
  selectedEdgeFinish?: EdgeFinishOption;
  onSelectDimension: (dim: ProductDimensionOption) => void;
  onSelectMaterial: (mat: MaterialOption) => void;
  onSelectEdgeFinish?: (edge: EdgeFinishOption) => void;
}

export default function MaterialSelector({
  product,
  selectedDimension,
  selectedMaterial,
  selectedEdgeFinish,
  onSelectDimension,
  onSelectMaterial,
  onSelectEdgeFinish,
}: MaterialSelectorProps) {
  return (
    <div className="space-y-6">
      {/* 1. DIMENSIONS */}
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 flex items-center gap-1.5">
          <Maximize2 className="h-4 w-4 text-stone-600" />
          Ebat ve Boyut Seçimi
        </h3>

        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {product.dimensions.map((dim) => {
            const isSelected = selectedDimension.label === dim.label;
            const price = Math.round(product.basePrice * dim.priceMultiplier);
            return (
              <button
                key={dim.label}
                type="button"
                onClick={() => onSelectDimension(dim)}
                className={`relative flex flex-col items-start rounded-xl border p-3 text-left transition ${
                  isSelected
                    ? 'border-amber-800 bg-amber-50/50 ring-1 ring-amber-800'
                    : 'border-stone-200 hover:border-stone-300 bg-stone-50/30'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="text-xs font-bold text-stone-900">{dim.label}</span>
                  {isSelected && <Check className="h-3.5 w-3.5 text-amber-800" />}
                </div>
                <span className="mt-1 text-[11px] font-semibold text-stone-600">
                  {price} TL
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. MATERIAL SPECIFICATION */}
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 flex items-center gap-1.5">
          <Layers className="h-4 w-4 text-stone-600" />
          Doku ve Malzeme Tipi
        </h3>

        <div className="mt-3 space-y-2">
          {product.materials.map((mat) => {
            const isSelected = selectedMaterial.id === mat.id;
            return (
              <button
                key={mat.id}
                type="button"
                onClick={() => onSelectMaterial(mat)}
                className={`relative flex w-full items-center justify-between rounded-xl border p-3 text-left transition ${
                  isSelected
                    ? 'border-amber-800 bg-amber-50/50 ring-1 ring-amber-800'
                    : 'border-stone-200 hover:border-stone-300'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-stone-900">{mat.name}</span>
                    {mat.extraCost > 0 && (
                      <span className="rounded bg-stone-100 px-1.5 py-0.5 text-[10px] font-semibold text-stone-700">
                        +{mat.extraCost} TL
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[11px] text-stone-500">{mat.description}</p>
                </div>
                {isSelected && <Check className="h-4 w-4 text-amber-800 flex-shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. EDGE FINISH (IF APPLICABLE) */}
      {product.edgeFinishes && product.edgeFinishes.length > 0 && onSelectEdgeFinish && (
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 flex items-center gap-1.5">
            <Scissors className="h-4 w-4 text-stone-600" />
            Kenar ve Saçak Tercihi
          </h3>

          <div className="mt-3 space-y-2">
            {product.edgeFinishes.map((edge) => {
              const isSelected = selectedEdgeFinish?.id === edge.id;
              return (
                <button
                  key={edge.id}
                  type="button"
                  onClick={() => onSelectEdgeFinish(edge)}
                  className={`relative flex w-full items-center justify-between rounded-xl border p-3 text-left transition ${
                    isSelected
                      ? 'border-amber-800 bg-amber-50/50 ring-1 ring-amber-800'
                      : 'border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <span className="text-xs font-bold text-stone-900">{edge.name}</span>
                  <div className="flex items-center gap-2">
                    {edge.extraCost > 0 ? (
                      <span className="rounded bg-stone-100 px-1.5 py-0.5 text-[10px] font-semibold text-stone-700">
                        +{edge.extraCost} TL
                      </span>
                    ) : (
                      <span className="text-[10px] font-medium text-emerald-700">Ücretsiz</span>
                    )}
                    {isSelected && <Check className="h-4 w-4 text-amber-800" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
