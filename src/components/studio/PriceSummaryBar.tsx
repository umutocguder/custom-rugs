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
import { ShoppingBag, Sparkles, Check, ArrowRight, ShieldCheck, Truck } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD } from '@/lib/pricing';

interface PriceSummaryBarProps {
  unitPrice: number;
  selectedDimensionLabel: string;
  selectedMaterialName: string;
  onAddToCart: () => void;
  onBuyNow?: () => void;
  hasCustomImage: boolean;
}

export default function PriceSummaryBar({
  unitPrice,
  selectedDimensionLabel,
  selectedMaterialName,
  onAddToCart,
  onBuyNow,
  hasCustomImage,
}: PriceSummaryBarProps) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart();
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  const isFreeShipping = unitPrice >= FREE_SHIPPING_THRESHOLD;

  return (
    <div className="sticky bottom-4 z-30 mt-6 rounded-3xl border border-stone-300/80 bg-white/95 p-4 sm:p-5 shadow-[0_15px_35px_-5px_rgba(0,0,0,0.15)] backdrop-blur-md transition-all">
      <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black tracking-tight text-stone-900 font-serif">
              {unitPrice} TL
            </span>
            <span className="text-xs text-stone-500 font-medium">KDV Dahil</span>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-stone-600">
            <span className="font-semibold text-stone-800 truncate max-w-[200px]">
              {selectedDimensionLabel}
            </span>
            <span>•</span>
            <span className="text-amber-800 font-medium">{selectedMaterialName}</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-emerald-700 font-semibold">
              <Truck className="h-3 w-3" />
              {isFreeShipping ? 'Ücretsiz Kargo' : 'Standart Kargo'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleAdd}
            className={`flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-xs font-bold transition-all shadow-md ${
              justAdded
                ? 'bg-emerald-600 text-white shadow-emerald-600/30'
                : 'bg-stone-900 text-white hover:bg-stone-800 hover:shadow-lg'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4 stroke-[3]" />
                <span>Sepete Eklendi!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                <span>Sepete Ekle</span>
              </>
            )}
          </button>

          {onBuyNow && (
            <button
              type="button"
              onClick={onBuyNow}
              className="flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-2xl bg-amber-700 px-6 py-3.5 text-xs font-bold text-white shadow-md transition-all hover:bg-amber-800 hover:shadow-amber-800/30"
            >
              <span>Hemen Al</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
