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
import { ArrowLeft, BookOpen } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-stone-900 mb-6">
        <ArrowLeft className="h-4 w-4" /> Ana Sayfaya Dön
      </Link>

      <div className="rounded-3xl border border-stone-200 bg-white p-8 sm:p-12 shadow-sm space-y-6">
        <div className="flex items-center gap-3 border-b border-stone-100 pb-4">
          <div className="rounded-xl bg-stone-100 p-2.5 text-stone-900">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-stone-900 font-serif">
              Kullanım Koşulları & Yasal Künye
            </h1>
            <p className="text-xs text-stone-500">11 Hopem Software Ltd. Şti.</p>
          </div>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-stone-700 leading-relaxed">
          <h3 className="font-bold text-stone-900">Telif Hakları ve Yüklenen İçerik Sorumluluğu</h3>
          <p>
            Kullanıcı, platforma yüklediği tüm görsel, logo, fotoğraf ve tasarımların telif hakkına sahip olduğunu veya kullanım izninin bulunduğunu beyan ve taahhüt eder. Üçüncü şahısların fikri mülkiyet haklarının ihlalinden doğabilecek her türlü hukuki sorumluluk kullanıcıya aittir.
          </p>

          <h3 className="font-bold text-stone-900">Şirket Künyesi</h3>
          <p>
            <strong>Ünvan:</strong> 11 Hopem Software Ltd. Şti.<br />
            <strong>Yetkili / İletişim:</strong> Umut Öçgüder &lt;umutocgdr@gmail.com&gt;<br />
            <strong>Hizmet:</strong> Web Yazılım, E-Ticaret ve Dijital Baskı Teknolojileri
          </p>
        </div>
      </div>
    </div>
  );
}
