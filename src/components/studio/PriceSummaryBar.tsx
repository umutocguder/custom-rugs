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
import { MessageCircle, Camera, Truck, Sparkles, ShieldCheck } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD } from '@/lib/pricing';

interface PriceSummaryBarProps {
  unitPrice: number;
  selectedDimensionLabel: string;
  selectedMaterialName: string;
  onOpenWhatsAppOrder: () => void;
  onToggleRoomView?: () => void;
  isRoomViewActive?: boolean;
}

export default function PriceSummaryBar({
  unitPrice,
  selectedDimensionLabel,
  selectedMaterialName,
  onOpenWhatsAppOrder,
  onToggleRoomView,
  isRoomViewActive = false,
}: PriceSummaryBarProps) {
  const isFreeShipping = unitPrice >= FREE_SHIPPING_THRESHOLD;

  return (
    <div className="sticky bottom-4 z-30 mt-6 rounded-3xl border border-stone-300/80 bg-white/95 p-4 sm:p-5 shadow-[0_15px_35px_-5px_rgba(0,0,0,0.15)] backdrop-blur-md transition-all">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between min-w-0">
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black tracking-tight text-stone-900 font-serif">
              {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(unitPrice)}
            </span>
            <span className="text-xs text-stone-500 font-medium">KDV Dahil</span>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs text-stone-600 min-w-0">
            <span className="font-semibold text-stone-800 truncate max-w-[160px] sm:max-w-[220px]">
              {selectedDimensionLabel}
            </span>
            <span>•</span>
            <span className="text-amber-800 font-medium truncate max-w-[120px] sm:max-w-none">{selectedMaterialName}</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-emerald-700 font-semibold shrink-0">
              <Truck className="h-3 w-3" />
              {isFreeShipping ? 'Ücretsiz Kargo' : 'Hızlı Kargo'}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-2.5 shrink-0">
          {onToggleRoomView && (
            <button
              type="button"
              onClick={onToggleRoomView}
              className={`flex items-center justify-center gap-1.5 rounded-2xl px-3.5 sm:px-4 py-3 text-xs font-bold transition shadow-xs active:scale-95 ${
                isRoomViewActive
                  ? 'bg-red-50 text-[#d91015] border border-red-300'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              <Camera className="h-4 w-4 text-[#d91015]" />
              <span>{isRoomViewActive ? 'Stüdyoya Dön' : '📸 Mekânda Gör'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenWhatsAppOrder}
            className="flex items-center justify-center gap-2 rounded-2xl bg-[#4dc247] px-4 sm:px-6 py-3 sm:py-3.5 text-xs font-bold text-white shadow-md transition-all hover:bg-[#3cb036] hover:shadow-lg active:scale-95 whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4 fill-white shrink-0" />
            <span>WhatsApp ile Sipariş Ver</span>
          </button>
        </div>
      </div>
    </div>
  );
}
