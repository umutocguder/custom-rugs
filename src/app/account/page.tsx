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
import { Package, Truck, MessageCircle, Palette } from 'lucide-react';

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8 text-center">
      <div className="rounded-3xl border border-stone-200 bg-white p-8 sm:p-12 shadow-sm space-y-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#d91015] text-white shadow-md">
          <Package className="h-7 w-7" />
        </div>

        <div>
          <h2 className="text-2xl font-black text-stone-900 font-serif">
            Sipariş ve İletişim Bilgileriniz
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
            ASANAT&apos;ta üyelik veya şifre gerekmemektedir. Verdiğiniz siparişin durumunu takip numarası ile anında sorgulayabilir veya doğrudan WhatsApp hattımızdan bilgi alabilirsiniz.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/tracking"
            className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-[#d91015] px-5 py-3 text-xs font-bold text-white shadow hover:bg-[#b3120f] transition"
          >
            <Truck className="h-4 w-4 text-white" />
            <span>Sipariş Durumu Sorgula</span>
          </Link>

          <a
            href="https://api.whatsapp.com/send?phone=905323638001"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 text-xs font-bold text-white shadow hover:bg-emerald-700 transition"
          >
            <MessageCircle className="h-4 w-4 fill-white" />
            <span>WhatsApp Sipariş Hattı</span>
          </a>
        </div>
      </div>
    </div>
  );
}
