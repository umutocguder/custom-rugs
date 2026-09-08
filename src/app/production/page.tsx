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
import {
  ChevronRight,
  Layers,
  Printer,
  Sparkles,
  Scissors,
  PackageCheck,
  ShieldCheck,
  CheckCircle2,
  Palette,
  MessageCircle,
} from 'lucide-react';

export default function ProductionPage() {
  const steps = [
    {
      step: '01',
      title: 'İplik & Doku Seçimi (Hammadde Hazırlığı)',
      desc: 'Halı tablo ve özel dokuma salon halılarımız için ipek tuşeli parlak lifler, yüksek gramajlı şönil kadife ve kaymaz tabanlı zemin kumaşları seçilir. Dokuma sıkılığı en ince detayları yansıtacak şekilde ayarlanır.',
      badge: 'Birinci Sınıf İplik',
      icon: Layers,
    },
    {
      step: '02',
      title: '300 DPI Dijital Renk Ayrımı & Süblime Baskı',
      desc: 'Müşterilerimizin yüklediği veya seçtiği görseller, yüksek çözünürlüklü renk profillerine ayrılarak solmayan, çevre dostu OEKO-TEX sertifikalı tekstil pigmentleriyle kumaşın derinliklerine işlenir.',
      badge: 'Solmayan Pigmentler',
      icon: Printer,
    },
    {
      step: '03',
      title: 'Usta El İşçiliği: Saçak, Overlok & Çerçeve Montajı',
      desc: 'Baskısı ve dokuması tamamlanan ürünler, atölyemizdeki zanaatkarlarımız tarafından el örmesi ekru saçaklarla süslenir, kenar overlokları çekilir veya masif altın varaklı ahşap çerçeveye gerilir.',
      badge: 'Geleneksel El İşçiliği',
      icon: Scissors,
    },
    {
      step: '04',
      title: 'Kalite Kontrol & Özel Koruyucu Rulo Paketleme',
      desc: 'Her ürün ışık altında son kontrolden geçirilir; kırışma ve ezilmeyi önleyen kalın silindirik rulo ambalajına sarılarak anlaşmalı kargomuzla sigortalı biçimde Türkiye ve yurt dışına sevk edilir.',
      badge: 'Hasarsız Teslimat Garantisi',
      icon: PackageCheck,
    },
  ];

  return (
    <div className="min-h-screen bg-stone-50/60 pb-16">
      {/* 1. HERO & BREADCRUMB */}
      <div className="border-b border-stone-200 bg-white py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs font-semibold text-stone-500 mb-3">
            <Link href="/" className="hover:text-[#d91015] transition">
              Ana Sayfa
            </Link>
            <ChevronRight className="h-3 w-3 text-stone-400" />
            <span className="text-stone-900 font-bold">Üretim ve Kalite Standartları</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-red-50 border border-red-200 px-3 py-1 text-[11px] font-bold text-[#d91015] mb-2 uppercase tracking-wide">
                Konya İmalat Atölyesi
              </span>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-stone-900 font-serif">
                Üretim ve Kalite Standartlarımız
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-stone-600 max-w-2xl leading-relaxed font-sans">
                Konya Selçuklu&apos;daki üretim tesislerimizde tasarımdan dokumaya, 300 DPI dijital baskıdan el işçiliği çerçeveleme ve rulo paketlemeye kadar 4 aşamalı titiz imalat standardı uyguluyoruz.
              </p>
            </div>

            <Link
              href="/studio"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#d91015] px-5 py-3 text-xs font-bold text-white shadow-md hover:bg-[#b3120f] transition shrink-0"
            >
              <Palette className="h-4 w-4" />
              <span>Canlı Stüdyoda Tasarla</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
        {/* 2. 4-STEP PRODUCTION WORKFLOW */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-black uppercase tracking-wider text-[#d91015]">
              Aşama Aşama İmalat
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-stone-900 font-serif mt-1">
              Halı ve Tablolarımız Nasıl Üretiliyor?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.step}
                  className="rounded-3xl border border-stone-200 bg-white p-8 shadow-xs hover:border-[#d91015]/40 transition space-y-4 relative overflow-hidden"
                >
                  <div className="absolute top-6 right-6 text-4xl font-black text-stone-100 select-none font-serif">
                    {step.step}
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-[#d91015] shadow-xs">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="inline-block rounded-md bg-stone-100 px-2 py-0.5 text-[10px] font-bold text-stone-700">
                        {step.badge}
                      </span>
                      <h3 className="text-base font-bold text-stone-900 font-serif mt-0.5">
                        {step.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. TECHNICAL SPECIFICATIONS TABLE */}
        <div className="rounded-3xl border border-stone-200 bg-white p-8 sm:p-10 shadow-sm space-y-6">
          <div className="border-b border-stone-100 pb-4">
            <h3 className="text-xl font-black text-stone-900 font-serif">
              Teknik Özellikler & Kalite Matrisi
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              Ürünlerimizin üretiminde kullanılan sertifikalı hammadde ve teknoloji parametreleri
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-stone-200 bg-stone-50/70 text-xs font-bold text-stone-700">
                <tr>
                  <th className="py-3 px-4">Parametre</th>
                  <th className="py-3 px-4">Halı Tablo Modelleri</th>
                  <th className="py-3 px-4">Özel Dokuma Halı & Kilim</th>
                  <th className="py-3 px-4">Araç Paspasları</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-xs text-stone-600">
                <tr>
                  <td className="py-3 px-4 font-bold text-stone-900">Baskı Çözünürlüğü</td>
                  <td className="py-3 px-4">300 DPI Ultra HD</td>
                  <td className="py-3 px-4">150-200 DPI Yüksek Çözünürlük</td>
                  <td className="py-3 px-4">Lazer Nakış / HD Baskı</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-stone-900">Yüzey Dokusu</td>
                  <td className="py-3 px-4">İpek Tuşeli Jakarlı / Kadife</td>
                  <td className="py-3 px-4">Şönil Kadife / Pamuk Dokuma</td>
                  <td className="py-3 px-4">800g/m² Kalın Otomotiv Halısı</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-stone-900">Alt Taban Teknolojisi</td>
                  <td className="py-3 px-4">Masif Ahşap Şasi Gergi</td>
                  <td className="py-3 px-4">Kaymaz Silikon Dot Taban</td>
                  <td className="py-3 px-4">Su Geçirmez Tırtıklı Kauçuk</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-stone-900">Temizlik & Bakım</td>
                  <td className="py-3 px-4">Hafif nemli bezle silinebilir</td>
                  <td className="py-3 px-4">Çamaşır makinesinde 30°C yıkanabilir</td>
                  <td className="py-3 px-4">Basınçlı suyla yıkanabilir</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-stone-900">Solmazlık Garantisi</td>
                  <td className="py-3 px-4">50+ Yıl İç Mekan UV Korumalı</td>
                  <td className="py-3 px-4">Solmayan Tekstil Pigmenti</td>
                  <td className="py-3 px-4">Aşınmaya Dayanıklı</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 4. CALL TO ACTION */}
        <div className="rounded-3xl bg-[#1e293b] p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border-l-4 border-[#d91015]">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-black font-serif">
              Toptan veya Özel Kurumsal Projeniz mi Var?
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 max-w-xl">
              Fuar halıları, okul panoları, promosyon bez çantalar ve toptan halı tablo siparişleriniz için özel imalat teklifi hazırlayalım.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-[#d91015] px-6 py-3 text-xs font-bold text-white shadow-md hover:bg-[#b3120f] transition"
            >
              <span>Teklif İste</span>
            </Link>
            <a
              href="https://api.whatsapp.com/send?phone=905323638001"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-[#4dc247] px-5 py-3 text-xs font-bold text-white shadow-md hover:bg-[#3cb036] transition"
            >
              <MessageCircle className="h-4 w-4 fill-white" />
              <span>WhatsApp Danışmanı</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
