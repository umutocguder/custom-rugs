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
import { Layers, Scissors, Maximize2, Check, Sparkles } from 'lucide-react';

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
    <div className="space-y-5">
      {/* 1. DIMENSIONS */}
      <div className="rounded-3xl border border-stone-200/90 bg-white p-6 shadow-sm">
        <h3 className="text-xs font-bold uppercase tracking-widest text-stone-900 flex items-center gap-2">
          <Maximize2 className="h-4 w-4 text-amber-700" />
          <span>Ebat ve Ölçü Seçimi</span>
        </h3>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {product.dimensions.map((dim) => {
            const isSelected = selectedDimension.label === dim.label;
            const price = Math.round(product.basePrice * dim.priceMultiplier);
            return (
              <button
                key={dim.label}
                type="button"
                onClick={() => onSelectDimension(dim)}
                className={`relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                  isSelected
                    ? 'border-amber-800 bg-amber-50/70 shadow-sm ring-1 ring-amber-800 scale-101'
                    : 'border-stone-200 hover:border-stone-300 bg-stone-50/40 hover:bg-stone-50'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="text-xs font-bold text-stone-900">{dim.label}</span>
                  {isSelected && (
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-800 text-white">
                      <Check className="h-3 w-3" />
                    </div>
                  )}
                </div>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-sm font-extrabold text-stone-900">{price} TL</span>
                  <span className="text-[10px] text-stone-500">taban fiyat</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. MATERIAL SPECIFICATION */}
      <div className="rounded-3xl border border-stone-200/90 bg-white p-6 shadow-sm">
        <h3 className="text-xs font-bold uppercase tracking-widest text-stone-900 flex items-center gap-2">
          <Layers className="h-4 w-4 text-amber-700" />
          <span>Kumaş Dokusu & Malzeme Tercihi</span>
        </h3>

        <div className="mt-4 space-y-2.5">
          {product.materials.map((mat) => {
            const isSelected = selectedMaterial.id === mat.id;
            return (
              <button
                key={mat.id}
                type="button"
                onClick={() => onSelectMaterial(mat)}
                className={`relative flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all ${
                  isSelected
                    ? 'border-amber-800 bg-amber-50/70 shadow-sm ring-1 ring-amber-800'
                    : 'border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                }`}
              >
                <div className="pr-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-stone-900">{mat.name}</span>
                    {mat.extraCost > 0 ? (
                      <span className="rounded-full bg-stone-100 px-2 py-0.5 text-[10px] font-bold text-stone-800">
                        +{mat.extraCost} TL
                      </span>
                    ) : (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                        Standart
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[11px] text-stone-500 leading-relaxed">{mat.description}</p>
                </div>
                {isSelected && (
                  <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-amber-800 text-white">
                    <Check className="h-3 w-3" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. EDGE FINISH */}
      {product.edgeFinishes && product.edgeFinishes.length > 0 && onSelectEdgeFinish && (
        <div className="rounded-3xl border border-stone-200/90 bg-white p-6 shadow-sm">
          <h3 className="text-xs font-bold uppercase tracking-widest text-stone-900 flex items-center gap-2">
            <Scissors className="h-4 w-4 text-amber-700" />
            <span>Kenar Dikişi & Saçak Tercihi</span>
          </h3>

          <div className="mt-4 space-y-2.5">
            {product.edgeFinishes.map((edge) => {
              const isSelected = selectedEdgeFinish?.id === edge.id;
              return (
                <button
                  key={edge.id}
                  type="button"
                  onClick={() => onSelectEdgeFinish(edge)}
                  className={`relative flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all ${
                    isSelected
                      ? 'border-amber-800 bg-amber-50/70 shadow-sm ring-1 ring-amber-800'
                      : 'border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                  }`}
                >
                  <span className="text-xs font-bold text-stone-900">{edge.name}</span>
                  <div className="flex items-center gap-2.5">
                    {edge.extraCost > 0 ? (
                      <span className="rounded-full bg-stone-100 px-2 py-0.5 text-[10px] font-bold text-stone-800">
                        +{edge.extraCost} TL
                      </span>
                    ) : (
                      <span className="text-[11px] font-bold text-emerald-700">Dahil</span>
                    )}
                    {isSelected && (
                      <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-amber-800 text-white">
                        <Check className="h-3 w-3" />
                      </div>
                    )}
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
