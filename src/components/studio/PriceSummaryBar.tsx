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
import { ShoppingBag, Sparkles, Check, ArrowRight } from 'lucide-react';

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
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div className="sticky bottom-0 z-30 -mx-4 -mb-8 border-t border-stone-200 bg-white/95 px-6 py-4 shadow-2xl backdrop-blur-md sm:mx-0 sm:mb-0 sm:rounded-2xl sm:border">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-stone-900">{unitPrice} TL</span>
            <span className="text-xs text-stone-500">(KDV Dahil)</span>
          </div>
          <p className="text-xs text-stone-600">
            {selectedDimensionLabel} • {selectedMaterialName}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleAdd}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3 text-xs font-bold transition shadow-sm sm:flex-none ${
              justAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-stone-900 text-white hover:bg-stone-800'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" />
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
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-amber-700 px-6 py-3 text-xs font-bold text-white shadow-md transition hover:bg-amber-800 sm:flex-none"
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
