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
import { ArrowLeft, FileText } from 'lucide-react';

export default function SalesContractPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-stone-900 mb-6">
        <ArrowLeft className="h-4 w-4" /> Ana Sayfaya Dön
      </Link>

      <div className="rounded-3xl border border-stone-200 bg-white p-8 sm:p-12 shadow-sm space-y-6">
        <div className="flex items-center gap-3 border-b border-stone-100 pb-4">
          <div className="rounded-xl bg-stone-100 p-2.5 text-stone-900">
            <FileText className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-stone-900 font-serif">
              Mesafeli Satış Sözleşmesi & Ön Bilgilendirme Formu
            </h1>
            <p className="text-xs text-stone-500">6502 Sayılı Tüketicinin Korunması Hakkında Kanun Uyarınca</p>
          </div>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-stone-700 leading-relaxed">
          <section>
            <h2 className="font-bold text-stone-900 text-sm">Madde 1 - Taraflar</h2>
            <p className="mt-1">
              <strong>Satıcı:</strong> 11 Hopem Software Ltd. Şti. (&quot;11hopem&quot;)<br />
              <strong>E-Posta:</strong> umutocgdr@gmail.com<br />
              <strong>Alıcı:</strong> Platform üzerinden kişiye özel baskılı ürün siparişi veren tüketici.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-stone-900 text-sm">Madde 2 - Sözleşmenin Konusu</h2>
            <p className="mt-1">
              İşbu sözleşmenin konusu, Alıcı&apos;nın Satıcı&apos;ya ait web sitesinden elektronik ortamda siparişini verdiği; nitelikleri, ebatları ve satış fiyatı belirtilen kişiye özel baskılı ürünlerin (halı, kupa, paspas, kanvas vb.) satışı ve teslimi ile ilgili hak ve yükümlülüklerin belirlenmesidir.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-stone-900 text-sm">Madde 3 - Kişiye Özel Ürünlerde Cayma Hakkı İstisnası (Önemli)</h2>
            <p className="mt-1">
              Mesafeli Sözleşmeler Yönetmeliği&apos;nin 15. maddesinin (b) bendi uyarınca; <em>&quot;Tüketicinin istekleri veya kişisel ihtiyaçları doğrultusunda hazırlanan mallara ilişkin sözleşmelerde&quot;</em> <strong>cayma hakkı kullanılamaz</strong>.
            </p>
            <p className="mt-1">
              Müşterinin kendi yüklediği fotoğraf, özel ölçü ve metinler doğrultusunda basılan ürünler kişiye özel nitelikte olduğundan keyfi iade kabul edilmemektedir. Ancak baskı hatası, solukluk veya üretim kaynaklı kusurlarda firmamız ürünü <strong>ücretsiz olarak yeniden basıp kargolamayı</strong> taahhüt eder.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-stone-900 text-sm">Madde 4 - Teslimat ve İfa</h2>
            <p className="mt-1">
              Özel baskılı ürünler sipariş onayından itibaren ortalama 2-4 iş günü içinde baskı ve dikim aşamasından geçerek kargo firmasına teslim edilir. Kargo takip numarası Alıcı&apos;ya e-posta ve canlı takip ekranı üzerinden bildirilir.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
