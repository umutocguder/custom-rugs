/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  PhoneCall,
  MapPin,
  Mail,
  MessageCircle,
  Send,
  CheckCircle2,
  Building2,
  CreditCard,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    productCategory: 'Halı Tablo Modelleri',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) return;
    setIsSubmitted(true);
  };

  const getWhatsAppMessageUrl = () => {
    const text = `Merhaba ASANAT, web sitenizden iletişime geçiyorum.\n\n*Ad Soyad:* ${formData.fullName}\n*Telefon:* ${formData.phone}\n*E-posta:* ${formData.email || 'Belirtilmedi'}\n*İlgilenilen Ürün:* ${formData.productCategory}\n*Mesaj / Talep:* ${formData.message || 'Ürünler hakkında detaylı bilgi ve fiyat teklifi almak istiyorum.'}`;
    return `https://api.whatsapp.com/send?phone=905323638001&text=${encodeURIComponent(text)}`;
  };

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
            <span className="text-stone-900 font-bold">İletişim & Atölye</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-red-50 border border-red-200 px-3 py-1 text-[11px] font-bold text-[#d91015] mb-2 uppercase tracking-wide">
                Doğrudan Üretici İletişim Hattı
              </span>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-stone-900 font-serif">
                İletişim & Atölye Ziyareti
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-stone-600 max-w-2xl leading-relaxed font-sans">
                ASANAT halı tablo, kişiye özel dokuma halılar, araç paspasları ve kurumsal promosyon çözümlerimiz hakkında bilgi almak, özel ölçü sipariş vermek veya Konya üretim atölyemizi ziyaret etmek için bize dilediğiniz kanaldan ulaşabilirsiniz.
              </p>
            </div>

            <a
              href="https://api.whatsapp.com/send?phone=905323638001"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#4dc247] px-5 py-3 text-xs font-bold text-white shadow-sm hover:bg-[#3cb036] transition shrink-0"
            >
              <MessageCircle className="h-4 w-4 fill-white" />
              <span>Canlı WhatsApp Hattı (0532 363 80 01)</span>
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
        {/* 2. 4 OFFICIAL CONTACT CARDS */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: Address */}
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs hover:border-[#d91015]/40 transition flex flex-col justify-between">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-[#d91015] mb-4">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-bold text-stone-900">Merkez & Atölye</h3>
              <p className="mt-2 text-xs text-stone-600 leading-relaxed font-medium">
                Akşemsettin Mahallesi, Saray Caddesi No:40/B
                <br />
                42060 Selçuklu / Konya, Türkiye
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-stone-100">
              <a
                href="https://maps.google.com/?q=Akşemsettin+Mahallesi+Saray+Caddesi+No:40/B+Selçuklu+Konya"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-[#d91015] hover:text-[#b3120f] transition inline-flex items-center gap-1"
              >
                <span>Haritada Yol Tarifi</span>
                <ChevronRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Card 2: Phone & Fax */}
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs hover:border-[#d91015]/40 transition flex flex-col justify-between">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-[#d91015] mb-4">
                <PhoneCall className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-bold text-stone-900">Telefon & Faks</h3>
              <div className="mt-2 space-y-1 text-xs text-stone-600">
                <p>
                  <span className="font-semibold text-stone-800">Sabit Santral:</span>{' '}
                  <a href="tel:03323529001" className="hover:text-[#d91015] transition">
                    0332 352 90 01
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-stone-800">GSM & Sipariş:</span>{' '}
                  <a href="tel:05323638001" className="hover:text-[#d91015] transition">
                    0532 363 80 01
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-stone-800">Faks:</span> 0332 352 90 01
                </p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-stone-100 text-[11px] text-stone-500">
              Müşteri Temsilcisi: 09:00 - 18:30
            </div>
          </div>

          {/* Card 3: WhatsApp Support */}
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs hover:border-[#4dc247]/50 transition flex flex-col justify-between">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-[#4dc247] mb-4">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-bold text-stone-900">WhatsApp Sipariş & Destek</h3>
              <div className="mt-2 space-y-1 text-xs text-stone-600">
                <p>
                  <span className="font-semibold text-stone-800">Ana Hat:</span>{' '}
                  <a
                    href="https://api.whatsapp.com/send?phone=905323638001"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#4dc247] transition font-bold"
                  >
                    0532 363 80 01
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-stone-800">Destek Hattı:</span>{' '}
                  <a
                    href="https://api.whatsapp.com/send?phone=905333058001"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#4dc247] transition font-bold"
                  >
                    0533 305 80 01
                  </a>
                </p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-stone-100">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Mesajlara Anında Yanıt</span>
              </span>
            </div>
          </div>

          {/* Card 4: Email & Hours */}
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs hover:border-[#d91015]/40 transition flex flex-col justify-between">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-[#d91015] mb-4">
                <Mail className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-bold text-stone-900">E-Posta & Mesai</h3>
              <div className="mt-2 space-y-1 text-xs text-stone-600">
                <p>
                  <a href="mailto:bilgi@asanat.net" className="hover:text-[#d91015] transition font-semibold text-stone-800">
                    bilgi@asanat.net
                  </a>
                </p>
                <p className="text-[11px] text-stone-500">asanatmarket@gmail.com</p>
                <p className="pt-1 text-[11px] text-stone-700">
                  <strong>Hafta İçi:</strong> 09:00 - 18:30
                </p>
                <p className="text-[11px] text-stone-700">
                  <strong>Cumartesi:</strong> 09:00 - 14:00
                </p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-stone-100 text-[11px] text-stone-500">
              Pazar: Kapalı (Atölye Bakımı)
            </div>
          </div>
        </div>

        {/* 3. MAIN SECTION: CONTACT / QUOTE FORM & GOOGLE MAPS + BANK INFO */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Interactive Form (7 Columns) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-stone-200 bg-white p-8 sm:p-10 shadow-sm">
              <div className="border-b border-stone-100 pb-5 mb-6">
                <h2 className="text-xl font-black text-stone-900 font-serif">
                  Bize Mesaj Yazın veya Fiyat Teklifi Alın
                </h2>
                <p className="mt-1 text-xs text-stone-500">
                  Özel ölçü, logo baskısı veya toplu sipariş taleplerinizi iletin, üretim ekibimiz hemen dönüş yapsın.
                </p>
              </div>

              {isSubmitted ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-6 text-center space-y-4">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-stone-900">Talebiniz Başarıyla Alındı</h3>
                    <p className="mt-1 text-xs text-stone-600 max-w-md mx-auto">
                      Sayın <strong>{formData.fullName}</strong>, talebiniz Konya atölye temsilcimize iletildi. En geç 1 iş saati içinde sizinle iletişime geçilecektir.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={getWhatsAppMessageUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#4dc247] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#3cb036] transition"
                    >
                      <MessageCircle className="h-4 w-4 fill-white" />
                      <span>Bu Mesajı WhatsApp&apos;a Aktar</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setIsSubmitted(false)}
                      className="w-full sm:w-auto rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                    >
                      Yeni Mesaj Gönder
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-stone-800 mb-1">
                        Ad Soyad <span className="text-[#d91015]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Örn: Ahmet Yılmaz"
                        className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs text-stone-900 placeholder:text-stone-400 focus:border-[#d91015] focus:outline-none focus:ring-1 focus:ring-[#d91015]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-800 mb-1">
                        Telefon Numarası <span className="text-[#d91015]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="05XX XXX XX XX"
                        className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs text-stone-900 placeholder:text-stone-400 focus:border-[#d91015] focus:outline-none focus:ring-1 focus:ring-[#d91015]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-stone-800 mb-1">
                        E-Posta Adresi
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="adiniz@alanadi.com"
                        className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs text-stone-900 placeholder:text-stone-400 focus:border-[#d91015] focus:outline-none focus:ring-1 focus:ring-[#d91015]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-800 mb-1">
                        İlgilendiğiniz Ürün Grubu
                      </label>
                      <select
                        value={formData.productCategory}
                        onChange={(e) => setFormData({ ...formData, productCategory: e.target.value })}
                        className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-xs text-stone-900 focus:border-[#d91015] focus:outline-none focus:ring-1 focus:ring-[#d91015]"
                      >
                        <option value="Halı Tablo Modelleri">Halı Tablo Modelleri (Hat Sanatı / Varaklı)</option>
                        <option value="Özel Tasarım Salon Halıları">Özel Tasarım Salon Halıları & Kilimler</option>
                        <option value="Kişiye Özel Araç Paspası">Kişiye Özel Nakışlı/Baskılı Araç Paspası</option>
                        <option value="Okul Oyun Halısı & Panoları">Eğitici Okul Halıları & Baskılı Panolar</option>
                        <option value="Protokol & Fuar Halıları">Kurumsal Protokol, Fuar & Düğün Halıları</option>
                        <option value="Promosyon Bez Çanta / Sümen">Promosyon Çanta, Mousepad & Sümen</option>
                        <option value="Seramik Kupa / Kırlent">Baskılı Kupa & Dekoratif Kırlent</option>
                        <option value="Özel Kurumsal İmalat">Diğer / Kurumsal Fason Dokuma</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-800 mb-1">
                      Mesajınız, İstediğiniz Ölçü veya Özel Talep
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="İstediğiniz ebat, adet, logo baskısı veya tasarım fikrinizi yazabilirsiniz..."
                      className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs text-stone-900 placeholder:text-stone-400 focus:border-[#d91015] focus:outline-none focus:ring-1 focus:ring-[#d91015]"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="submit"
                      className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-[#d91015] px-6 py-3 text-xs font-bold text-white shadow-md hover:bg-[#b3120f] transition active:scale-95"
                    >
                      <Send className="h-4 w-4" />
                      <span>Mesajı İlet</span>
                    </button>

                    <a
                      href={getWhatsAppMessageUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-[#4dc247] px-5 py-3 text-xs font-bold text-white shadow-sm hover:bg-[#3cb036] transition"
                    >
                      <MessageCircle className="h-4 w-4 fill-white" />
                      <span>WhatsApp Üzerinden Gönder</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right: Map & Bank / Production Info (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Google Map Card */}
            <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm overflow-hidden space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-stone-900 font-bold text-sm">
                  <Building2 className="h-4 w-4 text-[#d91015]" />
                  <span>Konya Atölye Konumu</span>
                </div>
                <span className="text-[10px] font-semibold text-stone-500">Selçuklu / Konya</span>
              </div>

              <div className="w-full h-64 rounded-2xl overflow-hidden border border-stone-200 bg-stone-100">
                <iframe
                  title="ASANAT Konum Haritası"
                  src="https://maps.google.com/maps?q=Ak%C5%9Femsettin+Mahallesi+Saray+Caddesi+No:40/B+Sel%C3%A7uklu+Konya&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <p className="text-[11px] text-stone-600 leading-relaxed">
                Konya merkez atölyemizi hafta içi 09:00 - 18:30 saatleri arasında randevulu ziyaret edebilir, halı ve tablo dokuma numunelerimizi yerinde inceleyebilirsiniz.
              </p>
            </div>

            {/* Bank Info & Guarantee Card */}
            <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 text-stone-900 font-bold text-sm">
                <CreditCard className="h-4 w-4 text-[#d91015]" />
                <span>Banka Havalesi & Ödeme Prosedürü</span>
              </div>

              <div className="rounded-2xl bg-stone-50 border border-stone-200/80 p-4 space-y-2 text-xs text-stone-700">
                <p className="text-[11px] text-stone-600">
                  WhatsApp sipariş hattımızdan onaylanan siparişleriniz için kurumsal banka IBAN bilgimiz paylaşılmaktadır.
                </p>
                <div className="pt-1 text-[11px] space-y-1">
                  <p><strong>Banka:</strong> VakıfBank / Ziraat Bankası / Kuveyt Türk</p>
                  <p><strong>Alıcı:</strong> ASANAT DOKUMA VE TEKSTİL</p>
                  <p><strong>Açıklama:</strong> Adınız ve Sipariş Numaranız</p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-1 text-xs text-stone-600">
                <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0" />
                <span>Tüm siparişler doğrudan üretici garantisi ve faturalı olarak sevk edilir.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
