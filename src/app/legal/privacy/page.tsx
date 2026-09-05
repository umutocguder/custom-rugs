/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Lock } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-stone-900 mb-6">
        <ArrowLeft className="h-4 w-4" /> Ana Sayfaya Dön
      </Link>

      <div className="rounded-3xl border border-stone-200 bg-white p-8 sm:p-12 shadow-sm space-y-6">
        <div className="flex items-center gap-3 border-b border-stone-100 pb-4">
          <div className="rounded-xl bg-stone-100 p-2.5 text-stone-900">
            <Lock className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-stone-900 font-serif">
              Gizlilik ve Güvenlik Politikası
            </h1>
            <p className="text-xs text-stone-500">11 Hopem Software Ltd. Şti.</p>
          </div>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-stone-700 leading-relaxed">
          <p>
            Artisan Rugs & Custom Merch olarak müşteri gizliliğini en yüksek standartta tutmaktayız.
          </p>

          <h3 className="font-bold text-stone-900">Kredi Kartı Güvenliği</h3>
          <p>
            Sitemiz üzerinden yapılan ödemelerde kredi kartı bilgileriniz sunucularımızda ASLA saklanmaz. Tüm işlemler 256-bit SSL sertifikası üzerinden doğrudan banka ve ödeme aracı kurum sistemlerine şifrelenmiş olarak iletilir.
          </p>

          <h3 className="font-bold text-stone-900">Fotoğraf ve Tasarım Dosyaları Güvenliği</h3>
          <p>
            Özel baskı için yüklediğiniz yüksek çözünürlüklü dijital varlıklar, Supabase Cloud ve şifrelenmiş nesne depolama (storage) havuzunda güvenle barındırılır. Atölye personelimiz yalnızca baskı sürecinde bu dosyalara erişim yetkisine sahiptir.
          </p>
        </div>
      </div>
    </div>
  );
}
