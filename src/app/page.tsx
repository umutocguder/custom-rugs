/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Palette,
  Camera,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  PhoneCall,
  Clock,
  Layers,
  Award,
  CheckCircle2,
} from 'lucide-react';
import { useProducts } from '@/lib/productStore';
import type { Product, ProductCategory } from '@/types';

const HERO_SLIDES = [
  {
    title: 'Özel Tasarım Halı ve Halı Tablolar',
    subtitle: 'ASANAT Konya tesislerimizde üstün jakarlı dokuma ve süblimasyon teknolojisiyle üretilen eşsiz parçalar.',
    category: 'carpet_art',
    buttonText: 'Hemen Kendin Tasarla',
    link: '/studio?product=carpet_art',
    bgImage: '/images/asanat/slider1.png',
  },
  {
    title: 'Kişiye ve Araca Özel Lüks Paspas Çözümleri',
    subtitle: 'Lüks kadife otomotiv halısı ve elmas dikişli deri seçenekleriyle aracınıza birebir uyumlu kalıp.',
    category: 'car_mat',
    buttonText: 'Paspasını Özelleştir',
    link: '/studio?product=car_mat',
    bgImage: '/images/asanat/slider2.png',
  },
  {
    title: 'Geleneksel Sanat ile Modern Dokuma Halı Tablo',
    subtitle: 'Altın yaldızlı tezhip paspartu, hat sanatı ve solmayan çevre dostu pigmentler ile makam ve salon zarafeti.',
    category: 'carpet_art',
    buttonText: 'Koleksiyonu İncele',
    link: '/studio?product=carpet_art',
    bgImage: '/images/asanat/slider3.jpg',
  },
  {
    title: 'Kurumsal Baskı ve Özel Proje Üretimi',
    subtitle: 'Okul panoları, kurumsal fuar halıları, seccade ve protokol yürüyüş yolluklarında toptan ve perakende çözümler.',
    category: 'rug',
    buttonText: 'Stüdyoyu Başlat',
    link: '/studio',
    bgImage: '/images/asanat/slider4.png',
  },
];

const NEWS_ARTICLES = [
  {
    id: 1,
    title: 'İletişim ve WhatsApp Sipariş Kanallarımız Yenilendi!',
    date: '25/07/2026',
    desc: 'Artık web sitemiz üzerinden tasarladığınız tüm halı, kupa ve tabloları tek tıkla doğrudan WhatsApp temsilcimize ileterek anında sipariş verebilirsiniz.',
    image: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    title: 'Yeni Nesil Jakarlı Dokuma Tezgahlarımız Devrede',
    date: '27/11/2025',
    desc: 'Konya üretim tesislerimizde devreye aldığımız son teknoloji jakarlı makinelerle halı tablolarda ipek tuşe ve altın yaldızlı tezhip netliği iki katına çıktı.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    title: 'Mekânda Gör (AR) Özelliğimiz Hizmete Açıldı!',
    date: '08/09/2026',
    desc: 'Tasarladığınız kupayı masanızın, halıyı ise salonunuzun fotoğrafını yükleyerek mekânınızda canlı test edebileceğiniz yeni özelliğimiz yayında.',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=600&q=80',
  },
];

export default function HomePage() {
  const { products } = useProducts();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedFilter, setSelectedFilter] = useState<'all' | ProductCategory>('all');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const filteredProducts = products.filter((p) => {
    if (selectedFilter === 'all') return true;
    return p.category === selectedFilter;
  });

  return (
    <div className="space-y-16 pb-16">
      {/* 1. ASANAT HERO SLIDER */}
      <section className="relative h-[520px] sm:h-[600px] w-full overflow-hidden bg-stone-950">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.bgImage})` }}
            />
            {/* Gradient Overlay for Readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-900/75 to-black/60" />

            {/* Slide Content */}
            <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-6 sm:px-12 text-white">
              <div className="max-w-2xl space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/60 bg-amber-500/20 px-4 py-1.5 text-xs font-bold text-amber-300 backdrop-blur-md">
                  <Sparkles className="h-4 w-4" />
                  <span>ASANAT Üretici Güvencesiyle</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-serif leading-tight">
                  {slide.title}
                </h1>

                <p className="text-sm sm:text-base text-stone-200 leading-relaxed font-sans">
                  {slide.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-4">
                  <Link
                    href={slide.link}
                    className="flex items-center gap-2 rounded-2xl bg-[#d91015] hover:bg-[#b3120f] px-6 py-3.5 text-xs font-black uppercase tracking-wider text-white shadow-xl transition hover:scale-105 active:scale-95"
                  >
                    <Palette className="h-4 w-4" />
                    <span>{slide.buttonText}</span>
                  </Link>

                  <a
                    href="https://api.whatsapp.com/send?phone=905323638001"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-2xl bg-[#4dc247] hover:bg-[#3cb036] px-5 py-3.5 text-xs font-bold text-white shadow-md transition"
                  >
                    <MessageCircle className="h-4 w-4 fill-white" />
                    <span>WhatsApp Bilgi Al</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel Navigation Arrows */}
        <button
          type="button"
          onClick={() =>
            setCurrentSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1))
          }
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/70 transition"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          type="button"
          onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/70 transition"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrentSlide(i)}
              className={`h-2 rounded-full transition-all ${
                i === currentSlide ? 'w-8 bg-[#d91015]' : 'w-2 bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. ASANAT 3-STEP SERVICE PROCESS CARDS ("Süreç") */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1: Sipariş Süreci */}
          <div className="group rounded-3xl border border-stone-200 bg-white p-7 shadow-lg transition hover:-translate-y-1 hover:shadow-xl text-center flex flex-col items-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-red-50/80 border border-red-100 shadow-xs transition group-hover:scale-105 group-hover:border-[#d91015] group-hover:bg-red-50 p-2.5">
              <img
                src="/images/asanat/process1.svg"
                alt="Sipariş Süreci"
                className="h-14 w-14 object-contain transition drop-shadow-xs"
              />
            </div>
            <h3 className="text-lg font-black text-stone-900 font-serif">Sipariş Süreci</h3>
            <p className="mt-2 text-xs leading-relaxed text-stone-600">
              ASANAT olarak sipariş sürecinin her aşamasında müşteri memnuniyetini ön planda tutuyoruz. Ürün seçiminizden teslimata kadar tüm süreç ekibimiz tarafından titizlikle takip edilir.
            </p>
          </div>

          {/* Card 2: Üretim Süreci */}
          <div className="group rounded-3xl border border-stone-200 bg-white p-7 shadow-lg transition hover:-translate-y-1 hover:shadow-xl text-center flex flex-col items-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-red-50/80 border border-red-100 shadow-xs transition group-hover:scale-105 group-hover:border-[#d91015] group-hover:bg-red-50 p-2.5">
              <img
                src="/images/asanat/process2.svg"
                alt="Üretim Süreci"
                className="h-14 w-14 object-contain transition drop-shadow-xs"
              />
            </div>
            <h3 className="text-lg font-black text-stone-900 font-serif">Üretim Süreci</h3>
            <p className="mt-2 text-xs leading-relaxed text-stone-600">
              Konya tesislerimizde son teknoloji dijital süblimasyon ve jakarlı dokuma makineleri ile 300 DPI ultra netlikte, solmayan çevre dostu pigmentlerle üretim gerçekleştirilir.
            </p>
          </div>

          {/* Card 3: Teslimat Süreci */}
          <div className="group rounded-3xl border border-stone-200 bg-white p-7 shadow-lg transition hover:-translate-y-1 hover:shadow-xl text-center flex flex-col items-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-red-50/80 border border-red-100 shadow-xs transition group-hover:scale-105 group-hover:border-[#d91015] group-hover:bg-red-50 p-2.5">
              <img
                src="/images/asanat/process3.svg"
                alt="Teslimat Süreci"
                className="h-14 w-14 object-contain transition drop-shadow-xs"
              />
            </div>
            <h3 className="text-lg font-black text-stone-900 font-serif">Teslimat Süreci</h3>
            <p className="mt-2 text-xs leading-relaxed text-stone-600">
              Ürünleriniz özel silindirik koruyucu rulo veya dayanıklı çift kat mukavva ambalajlarında sigortalı kargo ile Türkiye&apos;nin her yerine hasarsız şekilde ulaştırılır.
            </p>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE STUDIO TEASER / MEKÂNDA GÖR CALLOUT */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-stone-900 via-stone-950 to-stone-900 border border-stone-800 p-8 sm:p-12 text-white shadow-2xl">
          {/* Background Decorative Rings */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full bg-red-600/15 blur-3xl" />
          <div className="pointer-events-none absolute -left-20 -bottom-20 h-96 w-96 rounded-full bg-amber-600/10 blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#d91015]/20 px-3.5 py-1 text-xs font-bold text-red-300 border border-[#d91015]/40">
                <Camera className="h-3.5 w-3.5" />
                <span>YENİ: Telefon Fotoğrafınızla Mekânda Gör</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black font-serif tracking-tight leading-tight">
                Kendi Halınızı, Kupasını veya Tablonuzu Canlı Tasarlayın!
              </h2>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed max-w-xl">
                Fotoğrafınızı yükleyin, ürünün üzerinde istediğiniz gibi kaydırıp büyütün. Dilerseniz odanızın veya masanızın fotoğrafını ekleyerek eşyanın evinizde nasıl duracağını canlı görün, tek tıkla WhatsApp üzerinden sipariş verin!
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/studio"
                  className="flex items-center gap-2 rounded-2xl bg-[#d91015] hover:bg-[#b3120f] px-6 py-3.5 text-xs font-black uppercase tracking-wider text-white shadow-xl transition hover:scale-105 active:scale-95"
                >
                  <Palette className="h-4 w-4" />
                  <span>Stüdyoyu Başlat (Kendin Tasarla)</span>
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Link>

                <Link
                  href="/studio?product=mug"
                  className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3.5 text-xs font-bold text-white hover:bg-white/20 transition"
                >
                  <span>☕ Kupa Tasarla</span>
                </Link>
                <Link
                  href="/studio?product=carpet_art"
                  className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3.5 text-xs font-bold text-white hover:bg-white/20 transition"
                >
                  <span>🖼️ Halı Tablo Tasarla</span>
                </Link>
              </div>
            </div>

            {/* Right Teaser Mockup Display */}
            <div className="relative flex items-center justify-center lg:col-span-5">
              <div className="relative aspect-video w-full max-w-md overflow-hidden rounded-2xl border-4 border-white/20 shadow-2xl bg-stone-900">
                <img
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80"
                  alt="Mekânda Gör Önizleme"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <div className="rounded-2xl bg-white/95 p-4 text-center text-stone-900 shadow-xl backdrop-blur-md max-w-[260px]">
                    <Sparkles className="mx-auto h-6 w-6 text-[#d91015] mb-1" />
                    <span className="block text-xs font-black">Odanıza Yerleştirin</span>
                    <span className="block text-[11px] text-stone-600">
                      Sürükleyin, döndürün ve mekân uyumunu onaylayın.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ASANAT FEATURED PRODUCT SHOWCASE */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#d91015]">
              Ürün Gruplarımız
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-stone-900 font-serif">
              Halı Tablo & Tasarım Modelleri
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-stone-200 bg-white p-1.5 shadow-xs">
            {[
              { id: 'all', label: 'Tümü' },
              { id: 'carpet_art', label: 'Halı Tablo' },
              { id: 'rug', label: 'Salon Halısı' },
              { id: 'car_mat', label: 'Araç Paspası' },
              { id: 'mug', label: 'Kupa' },
              { id: 'canvas', label: 'Kanvas' },
              { id: 'doormat', label: 'Kapı Paspası' },
              { id: 'pillow', label: 'Kırlent' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedFilter(tab.id as 'all' | ProductCategory)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  selectedFilter === tab.id
                    ? 'bg-[#d91015] text-white shadow-xs'
                    : 'text-stone-600 hover:bg-red-50 hover:text-[#d91015]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Product Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                <img
                  src={product.thumbnailUrl || product.lifestyleImageUrl}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                {product.isFeatured && (
                  <span className="absolute left-3 top-3 rounded-full bg-[#d91015] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white shadow-md">
                    Öne Çıkan
                  </span>
                )}
              </div>

              {/* Product Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                    {product.category}
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-stone-900 line-clamp-1 group-hover:text-[#d91015] transition">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-xs text-stone-500 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between gap-2 min-w-0">
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] text-stone-400 block font-medium">Başlangıç</span>
                    <span className="text-sm sm:text-base font-black text-stone-900 font-serif truncate block">
                      {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(
                        product.basePrice
                      )}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <Link
                      href={`/studio?id=${product.id}&product=${product.category}`}
                      className="flex items-center gap-1 rounded-xl bg-[#d91015] px-3 sm:px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#b3120f] transition shrink-0 whitespace-nowrap"
                    >
                      <Palette className="h-3.5 w-3.5 text-white shrink-0" />
                      <span>Tasarla</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. ASANAT TESTIMONIALS ("Müşterilerimiz Ne Diyor?") */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4">
        <div className="text-center pb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#d91015]">
            Yorumlar
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-900 font-serif">
            Müşterilerimiz Ne Diyor?
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Review 1 */}
          <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 shadow-sm transition hover:shadow-md">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-red-50 text-[#d91015] font-black text-base border-2 border-[#d91015] shadow-xs">
                HY
              </div>
              <div className="space-y-1 flex-1">
                <h4 className="text-base font-bold text-stone-900">Hilal Yılmaz</h4>
                <p className="text-xs font-bold text-[#d91015]">İç Mimar | AK Design Studio</p>
                <p className="pt-2 text-xs sm:text-sm text-stone-600 leading-relaxed italic">
                  &ldquo;Özel ölçülerde hazırlanan dekoratif halı tablo çalışması projelerimize çok şık bir görünüm kazandırdı. Tasarım ekibinin ilgisi ve çözüm odaklı yaklaşımı bizi fazlasıyla memnun etti.&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Review 2 */}
          <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 shadow-sm transition hover:shadow-md">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-red-50 text-[#d91015] font-black text-base border-2 border-[#d91015] shadow-xs">
                TK
              </div>
              <div className="space-y-1 flex-1">
                <h4 className="text-base font-bold text-stone-900">Talha Korkmaz</h4>
                <p className="text-xs font-bold text-[#d91015]">Satın Alma Müdürü | ABC Mobilya Sanayi A.Ş.</p>
                <p className="pt-2 text-xs sm:text-sm text-stone-600 leading-relaxed italic">
                  &ldquo;Kurumsal fuar halısı siparişimiz tam istediğimiz kalite ve sürede teslim edildi. Baskı kalitesi oldukça başarılıydı. Sürecin her aşamasında profesyonel destek aldık. ASANAT ekibine teşekkür ederiz.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ASANAT NEWS & UPDATES ("Haberler") */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6">
        <div className="text-center pb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#d91015]">
            Bizden Haberler
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-900 font-serif">
            ASANAT Güncel Duyurular
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {NEWS_ARTICLES.map((news) => (
            <div
              key={news.id}
              className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition hover:shadow-lg"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-stone-100">
                <img
                  src={news.image}
                  alt={news.title}
                  className="h-full w-full object-cover transition duration-300 hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 rounded-lg bg-black/75 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                  {news.date}
                </span>
              </div>
              <div className="p-5 space-y-2">
                <h3 className="text-sm font-bold text-stone-900 line-clamp-1">{news.title}</h3>
                <p className="text-xs text-stone-500 leading-relaxed line-clamp-3">{news.desc}</p>
                <div className="pt-2">
                  <a
                    href="https://api.whatsapp.com/send?phone=905323638001"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#d91015] hover:text-[#b3120f]"
                  >
                    <span>Bilgi Al</span>
                    <ArrowRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. WHATSAPP INSTANT CONSULTATION BANNER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-stone-900 to-stone-950 p-8 text-white shadow-xl border-2 border-[#d91015]">
          <div className="space-y-1 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#d91015] px-3 py-0.5 text-[10px] font-black uppercase tracking-wider text-white mb-1">
              Özel Üretim Hattı
            </div>
            <h3 className="text-xl sm:text-2xl font-black font-serif">
              Özel Ölçü veya Toplu Sipariş Talebiniz mi Var?
            </h3>
            <p className="text-xs sm:text-sm text-stone-300">
              Müşteri temsilcimiz WhatsApp üzerinden anında özel ölçü, kumaş numunesi ve toptan fiyat teklifi sunmaktadır.
            </p>
          </div>

          <a
            href="https://api.whatsapp.com/send?phone=905323638001"
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center gap-2 rounded-2xl bg-[#4dc247] px-6 py-3.5 text-xs font-black uppercase tracking-wider text-white shadow-lg transition hover:bg-[#3cb036] active:scale-95"
          >
            <MessageCircle className="h-4 w-4 fill-white" />
            <span>WhatsApp ile İletişime Geç</span>
          </a>
        </div>
      </section>
    </div>
  );
}
