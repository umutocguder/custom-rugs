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
import { Phone, MessageCircle, Instagram } from 'lucide-react';

export default function FloatingContact() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3 select-none">
      {/* Phone Floating Button */}
      <a
        href="tel:03323529001"
        title="Bizi Arayın: 0332 352 90 01"
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-[#d91015] hover:bg-[#b3120f] text-white shadow-xl transition-transform hover:scale-110 active:scale-95"
      >
        <Phone className="h-5 w-5" />
        <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-lg bg-stone-900 px-2.5 py-1 text-[11px] font-bold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
          0332 352 90 01
        </span>
      </a>

      {/* Instagram Floating Button */}
      <a
        href="https://www.instagram.com/asanatmarket/"
        target="_blank"
        rel="noopener noreferrer"
        title="Instagram: @asanatmarket"
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white shadow-xl transition-transform hover:scale-110 active:scale-95"
      >
        <Instagram className="h-5 w-5" />
        <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-lg bg-stone-900 px-2.5 py-1 text-[11px] font-bold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
          @asanatmarket
        </span>
      </a>

      {/* WhatsApp Floating Button */}
      <a
        href="https://api.whatsapp.com/send?phone=905323638001"
        target="_blank"
        rel="noopener noreferrer"
        title="WhatsApp Sipariş & Destek Hattı"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition-transform hover:scale-110 active:scale-95 animate-bounce-subtle"
      >
        <MessageCircle className="h-7 w-7 fill-white" />
        <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg bg-emerald-900 px-3 py-1.5 text-xs font-bold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
          WhatsApp Sipariş Hattı
        </span>
      </a>
    </div>
  );
}
