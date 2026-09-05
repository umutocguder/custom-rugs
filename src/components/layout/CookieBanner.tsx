/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('custom_rugs_cookie_consent');
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('custom_rugs_cookie_consent', 'accepted');
    setShowBanner(false);
  };

  const handleDecline = () => {
    localStorage.setItem('custom_rugs_cookie_consent', 'declined');
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <aside aria-label="Çerez İzni Bildirimi" className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-4xl rounded-2xl border border-stone-200 bg-white/95 p-4 shadow-2xl backdrop-blur-md md:p-5">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 rounded-lg bg-stone-100 p-2 text-stone-800">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="text-sm text-stone-600">
            <p className="font-semibold text-stone-900">Çerez ve Gizlilik Bildirimi (KVKK Uyumu)</p>
            <p className="mt-0.5">
              Sitemizde alışveriş deneyiminizi optimize etmek, sepetinizi korumak ve güvenliği sağlamak için yasal mevzuata uygun çerezler kullanılmaktadır. Detaylar için{' '}
              <Link href="/legal/kvkk" className="font-medium text-amber-800 underline hover:text-amber-900">
                KVKK Aydınlatma Metni
              </Link>{' '}
              ve{' '}
              <Link href="/legal/privacy" className="font-medium text-amber-800 underline hover:text-amber-900">
                Gizlilik Politikası
              </Link>
              &apos;nı inceleyebilirsiniz.
            </p>
          </div>
        </div>
        <div className="flex w-full items-center justify-end gap-2.5 sm:w-auto">
          <button
            onClick={handleDecline}
            className="rounded-xl border border-stone-300 px-4 py-2 text-xs font-medium text-stone-700 transition hover:bg-stone-50"
          >
            Reddet
          </button>
          <button
            onClick={handleAccept}
            className="rounded-xl bg-stone-900 px-5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-stone-800"
          >
            Kabul Et
          </button>
        </div>
      </div>
    </aside>
  );
}
