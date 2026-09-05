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
import { ShieldCheck, ArrowLeft } from 'lucide-react';

export default function KvkkPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-stone-900 mb-6">
        <ArrowLeft className="h-4 w-4" /> Ana Sayfaya Dön
      </Link>

      <div className="rounded-3xl border border-stone-200 bg-white p-8 sm:p-12 shadow-sm space-y-6">
        <div className="flex items-center gap-3 border-b border-stone-100 pb-4">
          <div className="rounded-xl bg-amber-100 p-2.5 text-amber-900">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-stone-900 font-serif">
              6698 Sayılı KVKK Aydınlatma Metni
            </h1>
            <p className="text-xs text-stone-500">Son Güncelleme: 05 Eylül 2026</p>
          </div>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-stone-700 leading-relaxed">
          <section>
            <h2 className="font-bold text-stone-900 text-sm">1. Veri Sorumlusunun Kimliği</h2>
            <p className="mt-1">
              İşbu Aydınlatma Metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) uyarınca, veri sorumlusu sıfatıyla hareket eden <strong>11 Hopem Software Ltd. Şti.</strong> (&quot;Şirket&quot;) tarafından işletilen <strong>Artisan Rugs & Custom Merch</strong> platformu için hazırlanmıştır.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-stone-900 text-sm">2. Kişisel Verilerin İşlenme Amacı ve Özel Baskı Görselleri</h2>
            <p className="mt-1">
              Platformumuzda toplanan ad-soyad, teslimat adresi, telefon numarası ve e-posta verileri; sipariş oluşturma, kargo sevkiyatı ve faturalama amaçlarıyla işlenir.
            </p>
            <p className="mt-2 bg-amber-50/70 p-3 rounded-xl border border-amber-200 text-amber-950 font-medium">
              <strong>Önemli Güvence:</strong> Kullanıcılarımızın kupa, halı, paspas vb. ürünlere basılmak üzere yükledikleri fotoğraflar, tasarımlar ve şahsi görseller, yalnızca siparişin 300 DPI yüksek çözünürlüklü dijital baskı sürecinde kullanılır. Görselleriniz üçüncü taraflarla paylaşılmaz, pazarlama amacıyla kullanılmaz ve basım tamamlandıktan sonra yasal saklama süreleri haricinde silinir.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-stone-900 text-sm">3. Verilerin Aktarıldığı Taraflar</h2>
            <p className="mt-1">
              Kişisel verileriniz, yalnızca siparişin fiziksel teslimatının gerçekleşmesi amacıyla anlaşmalı kargo firmalarına (Yurtiçi Kargo, MNG vb.) ve ödeme tahsilatının 256-bit SSL şifrelemeyle güvenle tamamlanması amacıyla lisanslı ödeme kuruluşlarına aktarılmaktadır.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-stone-900 text-sm">4. İlgili Kişinin Hakları (KVKK Madde 11)</h2>
            <p className="mt-1">
              Kanun uyarınca kişisel verilerinizin işlenip işlenmediğini öğrenme, silinmesini veya düzeltilmesini talep etme hakkına sahipsiniz. Başvurularınızı <strong>umutocgdr@gmail.com</strong> adresine iletebilirsiniz.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
