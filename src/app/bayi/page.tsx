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
  Building2,
  Lock,
  UserCheck,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  LogOut,
  Package,
  Percent,
  PhoneCall,
  MessageCircle,
  FileSpreadsheet,
  ArrowRight,
  Truck,
  Sparkles,
  ShoppingBag,
} from 'lucide-react';
import { useDealer, DEMO_DEALERS, submitDealerApplication } from '@/lib/dealerStore';
import { useProducts } from '@/lib/productStore';

export default function DealerPortalPage() {
  const { dealer, isDealer, login, logout } = useDealer();
  const { products } = useProducts();

  // Non-authenticated state
  const [activeAuthTab, setActiveAuthTab] = useState<'login' | 'register'>('login');
  const [dealerCode, setDealerCode] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);

  // Application form state
  const [appCompany, setAppCompany] = useState('');
  const [appPerson, setAppPerson] = useState('');
  const [appPhone, setAppPhone] = useState('');
  const [appEmail, setAppEmail] = useState('');
  const [appCity, setAppCity] = useState('');
  const [appTax, setAppTax] = useState('');
  const [appMessage, setAppMessage] = useState('');
  const [appSuccess, setAppSuccess] = useState(false);

  // Filter products for dealers
  const dealerOnlyProducts = products.filter((p) => p.isDealerOnly);
  const generalProducts = products.filter((p) => !p.isDealerOnly);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    const res = login(dealerCode, password);
    if (!res.success) {
      setLoginError(res.error || 'Giriş yapılamadı.');
    }
  };

  const handleQuickFill = (code: string, pass: string) => {
    setDealerCode(code);
    setPassword(pass);
    setLoginError(null);
  };

  const handleApplicationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!appCompany.trim() || !appPerson.trim() || !appPhone.trim()) return;

    submitDealerApplication({
      companyName: appCompany.trim(),
      contactPerson: appPerson.trim(),
      phone: appPhone.trim(),
      email: appEmail.trim(),
      city: appCity.trim(),
      taxNumber: appTax.trim(),
      message: appMessage.trim(),
    });

    setAppSuccess(true);
    setAppCompany('');
    setAppPerson('');
    setAppPhone('');
    setAppEmail('');
    setAppCity('');
    setAppTax('');
    setAppMessage('');
  };

  const calculateDealerPrice = (retailPrice: number, explicitDealerPrice?: number) => {
    if (explicitDealerPrice && explicitDealerPrice > 0) {
      return explicitDealerPrice;
    }
    const discountRate = dealer?.discountRate || 0.3;
    return Math.round(retailPrice * (1 - discountRate));
  };

  const createWhatsAppOrderLink = (productName: string, unitPrice: number, minQty: number = 1) => {
    const text = encodeURIComponent(
      `*ASANAT B2B TOPTAN BAYİ SİPARİŞİ*\n\n` +
        `• Bayi: ${dealer?.companyName} (${dealer?.dealerCode})\n` +
        `• Yetkili: ${dealer?.contactPerson} - ${dealer?.phone}\n` +
        `• Şehir: ${dealer?.city}\n\n` +
        `• Ürün: ${productName}\n` +
        `• Minimum Sipariş: ${minQty} Adet\n` +
        `• Bayi Birim Fiyatı: ${unitPrice} TL\n` +
        `• Bayi İskonto Oranı: %${(dealer?.discountRate || 0.3) * 100}\n\n` +
        `Bu ürün için toptan üretim ve sevk planı teyidi rica ediyoruz.`
    );
    return `https://api.whatsapp.com/send?phone=905323638001&text=${text}`;
  };

  return (
    <div className="min-h-screen bg-stone-50 pb-16">
      {/* Hero Banner */}
      <div className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3.5 py-1 text-xs font-bold text-[#d91015] mb-2">
                <Building2 className="h-3.5 w-3.5 text-[#d91015]" />
                <span>ASANAT B2B & Yetkili Bayi Portalı</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-stone-900 font-serif tracking-tight">
                Toptan Sipariş & Bayi Ağı
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-stone-600 max-w-2xl">
                Türkiye genelinde mobilya mağazaları, mimarlık ofisleri, oteller ve hediyelik eşya zincirleri için doğrudan fabrika toptan fiyatları ve öncelikli üretim desteği.
              </p>
            </div>

            {isDealer && dealer && (
              <div className="flex items-center gap-3">
                <div className="rounded-2xl border border-stone-200 bg-stone-50 p-3 text-right">
                  <div className="text-xs font-black text-stone-900">{dealer.companyName}</div>
                  <div className="text-[11px] font-semibold text-emerald-700">
                    {dealer.dealerCode} • %{dealer.discountRate * 100} İskonto
                  </div>
                </div>
                <button
                  type="button"
                  onClick={logout}
                  className="flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-xs font-bold text-stone-700 hover:bg-stone-100 transition shadow-xs"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Çıkış Yap</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* AUTHENTICATED DEALER DASHBOARD */}
        {isDealer && dealer ? (
          <div className="space-y-8">
            {/* Dealer Stats & VIP Badges */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-900">Toptan İskonto Oranı</span>
                  <Percent className="h-4 w-4 text-emerald-700" />
                </div>
                <div className="mt-2 text-2xl font-black text-emerald-800">
                  %{dealer.discountRate * 100}
                </div>
                <p className="mt-1 text-[11px] text-emerald-700">
                  Tüm standart perakende liste fiyatlarına otomatik uygulanır
                </p>
              </div>

              <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-700">Bayi Kodu & Durum</span>
                  <ShieldCheck className="h-4 w-4 text-[#d91015]" />
                </div>
                <div className="mt-2 text-xl font-bold font-mono text-stone-900">
                  {dealer.dealerCode}
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 mt-1">
                  <CheckCircle2 className="h-3 w-3" />
                  Onaylı & Aktif Bayi
                </span>
              </div>

              <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-700">Bölge & İletişim</span>
                  <Building2 className="h-4 w-4 text-stone-400" />
                </div>
                <div className="mt-2 text-sm font-bold text-stone-900">{dealer.city}</div>
                <p className="mt-1 text-[11px] text-stone-500">
                  {dealer.contactPerson} • {dealer.phone}
                </p>
              </div>

              <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-700">Öncelikli Bayi Destek</span>
                  <PhoneCall className="h-4 w-4 text-stone-400" />
                </div>
                <div className="mt-2 text-sm font-bold text-[#d91015]">0532 363 80 01</div>
                <p className="mt-1 text-[11px] text-stone-500">
                  Fabrika Toptan Sevk & Numune Koordinasyonu
                </p>
              </div>
            </div>

            {/* Section 1: Bayilere Özel Ürünler (Showroom Standları, Numune Setleri, Koli Paketleri) */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-md bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                    <Sparkles className="h-3 w-3 text-amber-700" />
                    <span>Sadece Yetkili Bayilere Özel Paketler</span>
                  </div>
                  <h2 className="text-xl font-black text-stone-900 mt-1">
                    Bayi Teşhir Standları & Toptan Koli Paketleri
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {dealerOnlyProducts.map((p) => {
                  const dPrice = p.dealerPrice || p.basePrice;
                  return (
                    <div
                      key={p.id}
                      className="flex flex-col sm:flex-row overflow-hidden rounded-2xl border-2 border-amber-200 bg-white shadow-sm hover:shadow-md transition"
                    >
                      <div
                        className="h-48 sm:h-auto sm:w-56 shrink-0 bg-cover bg-center border-b sm:border-b-0 sm:border-r border-stone-200"
                        style={{ backgroundImage: `url(${p.thumbnailUrl || p.lifestyleImageUrl})` }}
                      />
                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-black text-amber-900 uppercase">
                            B2B Teşhir & Toptan
                          </span>
                          <h3 className="mt-2 text-base font-black text-stone-900">{p.name}</h3>
                          <p className="mt-1 text-xs text-stone-600 line-clamp-2">{p.description}</p>

                          {p.minOrderQuantity && (
                            <div className="mt-2 text-xs font-bold text-stone-700">
                              Min. Sipariş: <span className="text-[#d91015]">{p.minOrderQuantity} Adet</span>
                            </div>
                          )}
                        </div>

                        <div className="mt-4 pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                          <div>
                            <span className="block text-[10px] uppercase font-bold text-stone-400">
                              Toptan Bayi Fiyatı
                            </span>
                            <span className="text-lg font-black font-serif text-[#d91015]">
                              {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(
                                dPrice
                              )}
                            </span>
                          </div>

                          <a
                            href={createWhatsAppOrderLink(p.name, dPrice, p.minOrderQuantity || 1)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#4dc247] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#3cb036] transition"
                          >
                            <MessageCircle className="h-4 w-4 fill-white" />
                            <span>Toptan Sipariş Ver</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Section 2: Tüm Ürünlerde Bayi İndirimli Fiyat Listesi */}
            <div className="mt-8">
              <div className="mb-4">
                <h2 className="text-xl font-black text-stone-900">
                  Tüm Ürün Kataloğu — Bayi Alış Fiyatları
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  Hesabınıza tanımlı olan %{dealer.discountRate * 100} bayi iskontosu aşağıdaki tüm ürünlere yansıtılmıştır.
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-stone-600">
                    <thead className="bg-stone-50 text-[11px] font-bold uppercase tracking-wider text-stone-400 border-b border-stone-200">
                      <tr>
                        <th className="px-6 py-3.5">Ürün</th>
                        <th className="px-6 py-3.5">Kategori</th>
                        <th className="px-6 py-3.5">Perakende Liste Fiyatı</th>
                        <th className="px-6 py-3.5 text-[#d91015]">Bayi Toptan Fiyatı</th>
                        <th className="px-6 py-3.5">Kazancınız</th>
                        <th className="px-6 py-3.5 text-right">Sipariş</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {generalProducts.map((p) => {
                        const dealerPrice = calculateDealerPrice(p.basePrice, p.dealerPrice);
                        const margin = p.basePrice - dealerPrice;

                        return (
                          <tr key={p.id} className="hover:bg-stone-50/70 transition">
                            <td className="px-6 py-3.5 font-bold text-stone-900">
                              <div className="flex items-center gap-3">
                                <div
                                  className="h-10 w-10 shrink-0 rounded-lg bg-cover bg-center border border-stone-200"
                                  style={{ backgroundImage: `url(${p.thumbnailUrl || p.lifestyleImageUrl})` }}
                                />
                                <div>
                                  <div className="text-xs font-bold text-stone-900">{p.name}</div>
                                  <div className="text-[11px] text-stone-400 truncate max-w-xs">{p.tagline}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-3.5 uppercase text-[10px] font-bold text-stone-500">
                              {p.category}
                            </td>
                            <td className="px-6 py-3.5 line-through text-stone-400 font-serif">
                              {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(
                                p.basePrice
                              )}
                            </td>
                            <td className="px-6 py-3.5 font-black text-sm text-[#d91015] font-serif">
                              {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(
                                dealerPrice
                              )}
                            </td>
                            <td className="px-6 py-3.5 font-bold text-emerald-600">
                              +{new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(
                                margin
                              )} ({Math.round(dealer.discountRate * 100)}%)
                            </td>
                            <td className="px-6 py-3.5 text-right">
                              <a
                                href={createWhatsAppOrderLink(p.name, dealerPrice, 1)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 transition"
                              >
                                <MessageCircle className="h-3.5 w-3.5 fill-white" />
                                <span>Sipariş</span>
                              </a>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* NON-AUTHENTICATED: LOGIN & APPLICATION TABS */
          <div className="mx-auto max-w-4xl">
            {/* Tab Buttons */}
            <div className="flex border-b border-stone-200 mb-8">
              <button
                type="button"
                onClick={() => setActiveAuthTab('login')}
                className={`flex-1 py-3 text-center text-sm font-bold border-b-2 transition ${
                  activeAuthTab === 'login'
                    ? 'border-[#d91015] text-[#d91015]'
                    : 'border-transparent text-stone-500 hover:text-stone-800'
                }`}
              >
                Mevcut Bayi Girişi
              </button>
              <button
                type="button"
                onClick={() => setActiveAuthTab('register')}
                className={`flex-1 py-3 text-center text-sm font-bold border-b-2 transition ${
                  activeAuthTab === 'register'
                    ? 'border-[#d91015] text-[#d91015]'
                    : 'border-transparent text-stone-500 hover:text-stone-800'
                }`}
              >
                Yeni Bayilik Başvurusu
              </button>
            </div>

            {/* TAB 1: DEALER LOGIN */}
            {activeAuthTab === 'login' && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-7 bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-xs">
                  <div className="mb-6">
                    <h2 className="text-lg font-black text-stone-900 font-serif">
                      Bayi Portalına Giriş Yapın
                    </h2>
                    <p className="text-xs text-stone-500 mt-1">
                      Merkezimiz tarafından tanımlanmış Bayi Kodunuz ve Şifreniz ile B2B toptan fiyatlara erişin.
                    </p>
                  </div>

                  {loginError && (
                    <div className="mb-4 flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 p-3 text-xs font-semibold text-[#d91015]">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{loginError}</span>
                    </div>
                  )}

                  <form onSubmit={handleLoginSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        Bayi Kodu (Örn: BAYI-42001)
                      </label>
                      <input
                        type="text"
                        required
                        value={dealerCode}
                        onChange={(e) => setDealerCode(e.target.value)}
                        placeholder="BAYI-42001"
                        className="w-full uppercase rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs font-mono font-bold focus:border-[#d91015] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        Şifre
                      </label>
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs focus:border-[#d91015] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-xl bg-[#d91015] py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:bg-[#b3120f] transition"
                    >
                      Bayi Portalına Giriş Yap
                    </button>
                  </form>

                  {/* Demo Quick-Fill Buttons for testing */}
                  <div className="mt-8 border-t border-stone-100 pt-6">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-stone-400 mb-3">
                      Hızlı Test İçin Örnek Bayi Hesapları
                    </span>
                    <div className="space-y-2">
                      {DEMO_DEALERS.map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => handleQuickFill(d.dealerCode, d.password)}
                          className="w-full text-left rounded-xl border border-stone-200 bg-stone-50 p-2.5 hover:bg-stone-100 transition text-xs flex items-center justify-between"
                        >
                          <div>
                            <span className="font-bold text-stone-900">{d.companyName}</span>
                            <span className="block text-[11px] text-stone-500">
                              Kod: <strong className="text-stone-700">{d.dealerCode}</strong> • Şifre: {d.password}
                            </span>
                          </div>
                          <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                            %{d.discountRate * 100} İskonto
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Promo Box */}
                <div className="md:col-span-5 space-y-4">
                  <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs space-y-4">
                    <h3 className="text-sm font-black text-stone-900 font-serif">
                      ASANAT Bayilik Avantajları
                    </h3>
                    <ul className="space-y-3 text-xs text-stone-600">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Fabrika çıkış toptan fiyatlar (%25 ile %40 arası net iskonto)</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Ücretsiz showroom teşhir standı ve kumaş/jakar numune seti desteği</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Mimarlar ve mağazalar için kişiye özel üretim hattında öncelikli termin</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Türkiye geneli sigortalı rulo kargo ve kurumsal faturalandırma</span>
                      </li>
                    </ul>

                    <div className="border-t border-stone-100 pt-4">
                      <p className="text-[11px] text-stone-500">
                        Bayilik başvurunuz henüz onaylanmadı mı?{' '}
                        <button
                          type="button"
                          onClick={() => setActiveAuthTab('register')}
                          className="font-bold text-[#d91015] hover:underline"
                        >
                          Hemen Başvurun
                        </button>
                      </p>
                    </div>
                  </div>

                  <div className="rounded-3xl border border-amber-200 bg-amber-50/70 p-5 text-xs text-amber-900 space-y-2">
                    <div className="font-bold flex items-center gap-1.5">
                      <PhoneCall className="h-4 w-4 text-amber-700" />
                      <span>Doğrudan Bayi Temsilcisi</span>
                    </div>
                    <p className="text-[11px] text-amber-800">
                      Mevcut bayilerimiz toptan sipariş ve özel numune talepleri için doğrudan <strong>0532 363 80 01</strong> nolu B2B hattımızla iletişime geçebilirler.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: DEALER APPLICATION */}
            {activeAuthTab === 'register' && (
              <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-xs">
                <div className="mb-6">
                  <h2 className="text-xl font-black text-stone-900 font-serif">
                    ASANAT Bayilik Başvuru Formu
                  </h2>
                  <p className="text-xs text-stone-500 mt-1">
                    Mağazanız, ofisiniz veya dekorasyon işletmeniz için yetkili bayilik formunu doldurun; bayi temsilcimiz en geç 24 saat içinde sizinle iletişime geçecektir.
                  </p>
                </div>

                {appSuccess ? (
                  <div className="rounded-2xl border border-emerald-300 bg-emerald-50 p-6 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600 mb-2" />
                    <h3 className="text-base font-black text-emerald-900">
                      Bayilik Başvurunuz Başarıyla Alındı!
                    </h3>
                    <p className="mt-1 text-xs text-emerald-800 max-w-md mx-auto">
                      Başvuru bilgileriniz ASANAT Bayi Koordinasyon Merkezi&apos;ne iletilmiştir. İnceleme sonrası tarafınıza Bayi Kodu ve Şifre SMS/E-Posta yoluyla iletilecektir.
                    </p>
                    <button
                      type="button"
                      onClick={() => setAppSuccess(false)}
                      className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 transition"
                    >
                      Yeni Bir Başvuru Yap
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplicationSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1">
                          Firma / Mağaza Ticari Unvanı *
                        </label>
                        <input
                          type="text"
                          required
                          value={appCompany}
                          onChange={(e) => setAppCompany(e.target.value)}
                          placeholder="Örn: Ege Tasarım Halı & Mobilya Ltd."
                          className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs focus:border-[#d91015] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1">
                          Yetkili Kişi Ad Soyad *
                        </label>
                        <input
                          type="text"
                          required
                          value={appPerson}
                          onChange={(e) => setAppPerson(e.target.value)}
                          placeholder="Örn: Ahmet Yılmaz"
                          className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs focus:border-[#d91015] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1">
                          Telefon Numarası *
                        </label>
                        <input
                          type="tel"
                          required
                          value={appPhone}
                          onChange={(e) => setAppPhone(e.target.value)}
                          placeholder="05XX XXX XX XX"
                          className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs focus:border-[#d91015] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1">
                          E-Posta Adresi
                        </label>
                        <input
                          type="email"
                          value={appEmail}
                          onChange={(e) => setAppEmail(e.target.value)}
                          placeholder="info@firma.com"
                          className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs focus:border-[#d91015] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1">
                          Şehir *
                        </label>
                        <input
                          type="text"
                          required
                          value={appCity}
                          onChange={(e) => setAppCity(e.target.value)}
                          placeholder="Örn: İzmir"
                          className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs focus:border-[#d91015] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        Vergi Numarası & Dairesi (Opsiyonel)
                      </label>
                      <input
                        type="text"
                        value={appTax}
                        onChange={(e) => setAppTax(e.target.value)}
                        placeholder="Örn: Selçuk VD - 1234567890"
                        className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs focus:border-[#d91015] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        Faaliyet Alanı ve Mesajınız
                      </label>
                      <textarea
                        rows={3}
                        value={appMessage}
                        onChange={(e) => setAppMessage(e.target.value)}
                        placeholder="Mağazanızın büyüklüğü, ilgilendiğiniz ürün grupları (Halı Tablo, Salon Halısı, Araç Paspası vb.) hakkında kısa bilgi veriniz..."
                        className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs focus:border-[#d91015] focus:outline-none"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full rounded-xl bg-[#d91015] py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:bg-[#b3120f] transition"
                      >
                        Bayilik Başvurusunu Gönder
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
