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
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Award,
  Factory,
  CheckCircle2,
  Users,
  Palette,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';

export default function AboutPage() {
  const galleryThumbnails = [
    '/images/asanat/gallery1.jpg',
    '/images/asanat/gallery2.jpg',
    '/images/asanat/gallery3.jpg',
    '/images/asanat/gallery4.jpg',
    '/images/asanat/gallery5.jpg',
    '/images/asanat/gallery6.jpg',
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
            <span className="text-stone-900 font-bold">Hakkımızda & Kurumsal</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-red-50 border border-red-200 px-3 py-1 text-[11px] font-bold text-[#d91015] mb-2 uppercase tracking-wide">
                Konya&apos;dan Dünyaya Halı ve Dokuma Sanatı
              </span>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-stone-900 font-serif">
                ASANAT Hakkında
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-stone-600 max-w-2xl leading-relaxed font-sans">
                Geleneksel Türk dokuma sanatını modern 300 DPI dijital baskı teknolojisiyle birleştirerek evleriniz, araçlarınız ve kurumlarınız için kalıcı değerler üretiyoruz.
              </p>
            </div>

            <Link
              href="/studio"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#d91015] px-5 py-3 text-xs font-bold text-white shadow-md hover:bg-[#b3120f] transition shrink-0"
            >
              <Palette className="h-4 w-4" />
              <span>Kendi Halını / Tablonu Tasarla</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
        {/* 2. CORPORATE STORY & VALUES */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-black uppercase tracking-wider text-[#d91015]">
              Üretici Gücü & Zanaat
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-stone-900 font-serif leading-snug">
              Halı Tablodan Kişiye Özel Halıya: Doğrudan Üretici Güvencesi
            </h2>
            <div className="space-y-4 text-xs sm:text-sm text-stone-600 leading-relaxed">
              <p>
                <strong>ASANAT (A Sanat Tablo)</strong>, Konya Selçuklu&apos;daki entegre tesislerinde halı tablolar, özel dokuma salon halıları, kişiye özel binek araç paspasları, eğitici okul oyun halıları, protokol ve fuar halıları, baskılı bez çantalar ve masaüstü sümen setleri üreten sektörünün öncü imalatçı kuruluşudur.
              </p>
              <p>
                Geleneksel Türk halı kültürünü hat sanatı, tezhip zarafeti ve modern mimari tasarımlarla harmanlıyoruz. İpek tuşeli jakarlı dokumalarımız ve solmayan tekstil boyalarımızla, her ürünü bir sanat eseri titizliğiyle işliyoruz.
              </p>
              <p>
                Aracı veya komisyoncu olmadan doğrudan kendi atölyemizden son kullanıcıya ve kurumsal müşterilere ulaşıyoruz. Bu sayede en yüksek malzeme kalitesini en uygun üretici fiyatlarıyla sunabiliyoruz.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              <div className="rounded-2xl border border-stone-200 bg-white p-4 text-center">
                <div className="text-2xl font-black text-[#d91015] font-serif">10+</div>
                <div className="text-[11px] font-medium text-stone-500 mt-0.5">Yıllık Tecrübe</div>
              </div>
              <div className="rounded-2xl border border-stone-200 bg-white p-4 text-center">
                <div className="text-2xl font-black text-[#d91015] font-serif">50.000+</div>
                <div className="text-[11px] font-medium text-stone-500 mt-0.5">Mutlu Müşteri</div>
              </div>
              <div className="rounded-2xl border border-stone-200 bg-white p-4 text-center col-span-2 sm:col-span-1">
                <div className="text-2xl font-black text-[#d91015] font-serif">%100</div>
                <div className="text-[11px] font-medium text-stone-500 mt-0.5">Yerli İmalat</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-stone-200 bg-stone-100 aspect-4/3 sm:aspect-square">
              <img
                src="/images/asanat/slider1.png"
                alt="ASANAT Üretim Tesisleri"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300">
                  Konya Üretim Tesisi
                </span>
                <p className="text-sm font-bold mt-1">
                  Son Teknoloji Jakar & Dijital Süblime Baskı Hatları
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3. MISSION & VISION SECTION */}
        <div id="misyon" className="scroll-mt-24 rounded-3xl border border-stone-200 bg-white p-8 sm:p-12 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-black uppercase tracking-wider text-[#d91015]">
              Kurumsal Değerlerimiz
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-stone-900 font-serif mt-1">
              Misyonumuz ve Vizyonumuz
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl bg-stone-50 p-6 sm:p-8 border border-stone-200/80 space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-[#d91015]">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-stone-900 font-serif">Misyonumuz</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                Kişiye özel tasarım ve geleneksel motifleri yüksek teknolojiyle buluşturarak her mekana estetik, sıcaklık ve manevi derinlik katan dayanıklı tekstil ürünleri sunmak; kaliteden ödün vermeden müşteri memnuniyetini en üst düzeyde tutmaktır.
              </p>
            </div>

            <div className="rounded-2xl bg-stone-50 p-6 sm:p-8 border border-stone-200/80 space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-[#d91015]">
                <Factory className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-stone-900 font-serif">Vizyonumuz</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                Türkiye&apos;de ve dünyada halı tablo, kişiselleştirilmiş dokuma ve mimari zemin tekstili denildiğinde ilk akla gelen, inovatif baskı ve dokuma teknolojilerini zanaatle buluşturan küresel bir marka olmaktır.
              </p>
            </div>
          </div>
        </div>

        {/* 4. WORKSHOP PHOTO GALLERY */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-[#d91015]">
                Atölyemizden Kareler
              </span>
              <h2 className="text-2xl font-black text-stone-900 font-serif">
                Üretim ve Tasarım Aşamalarımız
              </h2>
            </div>
            <Link
              href="/production"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#d91015] hover:text-[#b3120f] transition"
            >
              <span>Tüm Üretim Sürecini İncele</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {galleryThumbnails.map((imgUrl, i) => (
              <div
                key={i}
                className="group relative aspect-square overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 shadow-xs hover:border-[#d91015] transition"
              >
                <img
                  src={imgUrl}
                  alt={`ASANAT Atölye Görseli ${i + 1}`}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>

        {/* 5. CALL TO ACTION BAR */}
        <div className="rounded-3xl bg-[#1e293b] p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border-l-4 border-[#d91015]">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-black font-serif">
              Aklınızdaki Deseni veya Fotoğrafı Halıya Dönüştürelim
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 max-w-xl">
              Canlı 3D stüdyomuzda kendi görselinizi yükleyin veya doğrudan WhatsApp hattımızdan Konya atölyemizdeki ustalarımızla görüşün.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <Link
              href="/studio"
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-[#d91015] px-6 py-3 text-xs font-bold text-white shadow-md hover:bg-[#b3120f] transition"
            >
              <Palette className="h-4 w-4" />
              <span>Stüdyoda Tasarla</span>
            </Link>
            <a
              href="https://api.whatsapp.com/send?phone=905323638001"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-[#4dc247] px-5 py-3 text-xs font-bold text-white shadow-md hover:bg-[#3cb036] transition"
            >
              <MessageCircle className="h-4 w-4 fill-white" />
              <span>WhatsApp Bilgi Hattı</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
