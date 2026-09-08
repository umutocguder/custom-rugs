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
import Link from 'next/link';
import { MessageCircle, Palette, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 text-center">
      <div className="rounded-3xl border border-stone-200 bg-white p-8 sm:p-12 shadow-xl space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 shadow-md">
          <MessageCircle className="h-8 w-8" />
        </div>

        <div>
          <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900 mb-3">
            Doğrudan Atölye İletişimi
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-stone-900 font-serif">
            Siparişler Artık WhatsApp ile Alınmaktadır
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-stone-600 max-w-lg mx-auto leading-relaxed">
            Kişiye özel baskı, kumaş seçimi ve ölçü hassasiyeti nedeniyle tüm siparişleriniz doğrudan Konya üretim atölyemizdeki müşteri temsilcimiz ile WhatsApp üzerinden koordine edilmektedir.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <Link
            href="/studio"
            className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-[#001138] px-6 py-3.5 text-xs font-bold text-white shadow-md hover:bg-[#091836] transition"
          >
            <Palette className="h-4 w-4 text-amber-300" />
            <span>Stüdyoda Ürün Tasarla</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <a
            href="https://api.whatsapp.com/send?phone=905323638001"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-6 py-3.5 text-xs font-bold text-white shadow-md hover:bg-emerald-700 transition"
          >
            <MessageCircle className="h-4 w-4 fill-white" />
            <span>WhatsApp ile İletişime Geç</span>
          </a>
        </div>
      </div>
    </div>
  );
}
