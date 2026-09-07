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
import { useRouter } from 'next/navigation';
import {
  ShieldCheck,
  CreditCard,
  Building,
  CheckCircle2,
  Lock,
  ArrowLeft,
  Truck,
  Sparkles,
  ShoppingBag,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { calculateOrderSummary } from '@/lib/pricing';
import { saveLocalOrder, getLocalUser } from '@/lib/supabase/mockStore';
import type { Order, ShippingAddress } from '@/types';
import { logger } from '@/lib/logger';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, clearCart } = useCart();
  const summary = calculateOrderSummary(cart);
  const currentUser = getLocalUser();

  const [fullName, setFullName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState('+90 (532) ');
  const [addressLine1, setAddressLine1] = useState('');
  const [city, setCity] = useState('İstanbul');
  const [district, setDistrict] = useState('Kadıköy');
  const [postalCode, setPostalCode] = useState('34720');

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bank_transfer'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreeKvkk, setAgreeKvkk] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  const fillTestDetails = () => {
    setFullName('Umut Öçgüder');
    setEmail('umutocgdr@gmail.com');
    setPhone('+90 (532) 123 4567');
    setAddressLine1('Bağdat Caddesi No: 142/5');
    setCity('İstanbul');
    setDistrict('Kadıköy');
    setPostalCode('34728');
    setCardNumber('4543 •••• •••• 9012');
    setCardExpiry('12/28');
    setCardCvv('789');
    setAgreeTerms(true);
    setAgreeKvkk(true);
  };

  if (cart.length === 0 && !completedOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-stone-100 text-stone-400">
          <ShoppingBag className="h-8 w-8" />
        </div>
        <h2 className="mt-4 text-2xl font-bold text-stone-900 font-serif">Sepetiniz Boş</h2>
        <p className="mt-2 text-xs text-stone-500">
          Ödeme yapabilmek için sepetinize özel bir tasarım ürünü ekleyin.
        </p>
        <Link
          href="/studio"
          className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-stone-900 px-6 py-3 text-xs font-bold text-white hover:bg-stone-800 shadow-md"
        >
          <Sparkles className="h-4 w-4 text-amber-400" />
          <span>Tasarım Stüdyosuna Git</span>
        </Link>
      </div>
    );
  }

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreeTerms || !agreeKvkk) {
      alert('Lütfen Mesafeli Satış Sözleşmesi ve KVKK metinlerini onaylayınız.');
      return;
    }

    setIsProcessing(true);

    try {
      const orderNumber = 'CR-' + Math.floor(10000 + Math.random() * 90000);
      const shippingAddress: ShippingAddress = {
        fullName,
        addressLine1,
        city,
        district,
        postalCode,
        country: 'Türkiye',
      };

      const newOrder: Order = {
        id: 'ord-' + Math.random().toString(36).substring(2, 9),
        orderNumber,
        userId: currentUser?.id,
        customerName: fullName,
        customerEmail: email,
        customerPhone: phone,
        shippingAddress,
        items: [...cart],
        totalAmount: summary.grandTotal,
        currency: 'TRY',
        status: 'preparing_print',
        paymentStatus: 'paid',
        shippingCarrier: 'Yurtiçi Kargo',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      saveLocalOrder(newOrder);
      logger.audit('ORDER_COMPLETED', `Order ${orderNumber} created successfully`, {
        metadata: {
          orderNumber,
          totalAmount: summary.grandTotal,
          itemsCount: cart.length,
          paymentMethod,
        },
      });

      clearCart();
      setCompletedOrder(newOrder);
    } catch (err) {
      logger.error('CHECKOUT_FAILED', String(err));
      alert('Sipariş oluşturulurken bir hata oluştu.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (completedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="rounded-[36px] border border-stone-200/90 bg-white p-8 sm:p-12 text-center shadow-xl">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-100 text-emerald-700 shadow-sm">
            <CheckCircle2 className="h-12 w-12" />
          </div>

          <h2 className="mt-6 text-3xl font-bold text-stone-900 font-serif">
            Siparişiniz Başarıyla Alındı!
          </h2>
          <p className="mt-2 text-xs text-stone-600">
            Sipariş Takip Numaranız: <strong className="text-amber-900 font-mono text-base">{completedOrder.orderNumber}</strong>
          </p>
          <p className="mt-1 text-xs text-stone-500 max-w-md mx-auto">
            Özel tasarımınız 300 DPI ultra HD baskı dosyasıyla atölye üretim sırasına iletildi.
          </p>

          <div className="mt-8 rounded-3xl border border-stone-200 bg-stone-50/70 p-6 text-left text-xs space-y-3">
            <div className="flex items-center justify-between border-b border-stone-200/70 pb-3">
              <span className="font-bold text-stone-900">Teslimat Bilgileri:</span>
              <span className="text-stone-500 font-mono">{completedOrder.customerPhone}</span>
            </div>
            <div className="text-stone-600 leading-relaxed">
              <strong>{completedOrder.customerName}</strong> <br />
              {completedOrder.shippingAddress.addressLine1} <br />
              {completedOrder.shippingAddress.district} / {completedOrder.shippingAddress.city}
            </div>
            <div className="flex justify-between border-t border-stone-200/70 pt-3 text-sm font-bold text-stone-900 font-serif">
              <span>Toplam Ödenen:</span>
              <span>{completedOrder.totalAmount} TL</span>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href={`/tracking?orderNumber=${completedOrder.orderNumber}`}
              className="flex items-center justify-center gap-2 rounded-2xl bg-stone-900 px-7 py-3.5 text-xs font-bold text-white hover:bg-stone-800 shadow-md transition"
            >
              <Truck className="h-4 w-4 text-amber-400" />
              <span>Siparişi Canlı Takip Et</span>
            </Link>
            <Link
              href="/products"
              className="flex items-center justify-center rounded-2xl border border-stone-300 px-6 py-3.5 text-xs font-semibold text-stone-700 hover:bg-stone-50 transition"
            >
              Alışverişe Devam Et
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-stone-500">
          <Link href="/studio" className="flex items-center gap-1 hover:text-stone-900 font-medium">
            <ArrowLeft className="h-3.5 w-3.5" /> Tasarım Stüdyosuna Dön
          </Link>
          <span>/</span>
          <span className="font-semibold text-stone-900">Güvenli Ödeme & Teslimat</span>
        </div>

        <button
          type="button"
          onClick={fillTestDetails}
          className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-100 transition flex items-center gap-1.5 shadow-xs"
        >
          <Sparkles className="h-3.5 w-3.5 text-amber-700" />
          <span>Test Bilgilerini Otomatik Doldur</span>
        </button>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Column: Delivery & Payment Details */}
        <div className="space-y-6 lg:col-span-7">
          {/* Shipping Address */}
          <div className="rounded-3xl border border-stone-200/90 bg-white p-7 shadow-sm">
            <h2 className="text-xs font-bold uppercase tracking-widest text-stone-900 flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-stone-900 text-[10px] text-white">
                1
              </span>
              <span>Teslimat & İletişim Bilgileri</span>
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-stone-700">Ad Soyad</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ahmet Yılmaz"
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700">E-Posta Adresi</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ahmet@example.com"
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700">Telefon Numarası</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+90 (532) 000 0000"
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800 transition"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-stone-700">Açık Teslimat Adresi</label>
                <textarea
                  rows={2}
                  required
                  value={addressLine1}
                  onChange={(e) => setAddressLine1(e.target.value)}
                  placeholder="Mahalle, Cadde, Sokak, Bina No, Daire..."
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700">İl</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700">İlçe</label>
                <input
                  type="text"
                  required
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800 transition"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="rounded-3xl border border-stone-200/90 bg-white p-7 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-widest text-stone-900 flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-stone-900 text-[10px] text-white">
                  2
                </span>
                <span>Ödeme Yöntemi</span>
              </h2>
              <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full">
                <Lock className="h-3 w-3" /> 256-Bit SSL Şifreleme
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`flex items-center justify-center gap-2 rounded-2xl border p-4 text-xs font-bold transition-all ${
                  paymentMethod === 'card'
                    ? 'border-amber-800 bg-amber-50/70 text-amber-950 ring-1 ring-amber-800 shadow-sm'
                    : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                }`}
              >
                <CreditCard className="h-4 w-4 text-amber-800" />
                <span>Kredi / Banka Kartı</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('bank_transfer')}
                className={`flex items-center justify-center gap-2 rounded-2xl border p-4 text-xs font-bold transition-all ${
                  paymentMethod === 'bank_transfer'
                    ? 'border-amber-800 bg-amber-50/70 text-amber-950 ring-1 ring-amber-800 shadow-sm'
                    : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                }`}
              >
                <Building className="h-4 w-4 text-amber-800" />
                <span>Havale / EFT</span>
              </button>
            </div>

            {paymentMethod === 'card' ? (
              <div className="mt-5 space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-stone-700">Kart Numarası</label>
                  <input
                    type="text"
                    maxLength={19}
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="•••• •••• •••• ••••"
                    className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs font-mono focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800 transition"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">Son Kullanma (AA/YY)</label>
                    <input
                      type="text"
                      maxLength={5}
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      placeholder="MM/YY"
                      className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs font-mono focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">CVV / Güvenlik Kodu</label>
                    <input
                      type="password"
                      maxLength={3}
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      placeholder="•••"
                      className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs font-mono focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800 transition"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/60 p-5 text-xs text-amber-950 space-y-1.5">
                <div className="font-bold font-serif text-sm">11 Hopem Software Ltd. Şti. Resmi Banka Hesabı:</div>
                <div className="font-mono text-xs font-semibold">Garanti BBVA: TR12 0006 2000 0001 2345 6789 01</div>
                <p className="text-[11px] text-stone-600 pt-1">
                  Açıklama alanına sipariş numaranızı veya adınızı yazmanız yeterlidir. Siparişiniz otomatik olarak üretim sırasına alınır.
                </p>
              </div>
            )}
          </div>

          {/* Legal Compliance Checkboxes */}
          <div className="rounded-3xl border border-stone-200/90 bg-stone-50/80 p-6 text-xs text-stone-600 space-y-3">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="mt-0.5 rounded border-stone-300 text-stone-900 focus:ring-amber-800 h-4 w-4"
              />
              <span className="leading-relaxed">
                <Link href="/legal/sales-contract" target="_blank" className="font-semibold text-amber-900 underline">
                  Ön Bilgilendirme Koşulları
                </Link>{' '}
                ve{' '}
                <Link href="/legal/sales-contract" target="_blank" className="font-semibold text-amber-900 underline">
                  Mesafeli Satış Sözleşmesi
                </Link>
                &apos;ni okudum, onaylıyorum.
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={agreeKvkk}
                onChange={(e) => setAgreeKvkk(e.target.checked)}
                className="mt-0.5 rounded border-stone-300 text-stone-900 focus:ring-amber-800 h-4 w-4"
              />
              <span className="leading-relaxed">
                <Link href="/legal/kvkk" target="_blank" className="font-semibold text-amber-900 underline">
                  KVKK Aydınlatma Metni
                </Link>
                &apos;ni okudum. Kişisel verilerimin ve yüklediğim tasarımın sipariş üretimi amacıyla işlenmesini kabul ediyorum.
              </span>
            </label>
          </div>
        </div>

        {/* Right Column: Order Items Summary Card */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-stone-200/90 bg-white p-7 shadow-lg">
            <h3 className="text-xs font-bold uppercase tracking-widest text-stone-900 border-b border-stone-100 pb-3">
              Sipariş Özeti ({cart.length} Ürün)
            </h3>

            <div className="mt-4 divide-y divide-stone-100 max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-3.5 py-3.5">
                  <img
                    src={item.design.imageUrl}
                    alt={item.productName}
                    className="h-16 w-16 rounded-xl object-cover border border-stone-200 shadow-xs"
                  />
                  <div className="flex-1 text-xs">
                    <h4 className="font-bold text-stone-900 font-serif">{item.productName}</h4>
                    <p className="text-[11px] text-stone-500 mt-0.5">
                      {item.selectedDimension.label}
                    </p>
                    <p className="text-[11px] text-amber-900 font-medium">
                      {item.selectedMaterial.name} x {item.quantity}
                    </p>
                  </div>
                  <div className="text-xs font-extrabold text-stone-900 font-serif">
                    {item.totalPrice} TL
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2 border-t border-stone-200 pt-4 text-xs text-stone-600">
              <div className="flex justify-between">
                <span>Ara Toplam</span>
                <span className="font-semibold">{summary.subtotal} TL</span>
              </div>
              {summary.discount > 0 && (
                <div className="flex justify-between text-emerald-800 font-semibold">
                  <span>Çoklu Alım İndirimi</span>
                  <span>-{summary.discount} TL</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Kargo Bedeli</span>
                <span className="font-semibold">
                  {summary.shippingFee === 0 ? (
                    <span className="text-emerald-700 font-bold">ÜCRETSİZ</span>
                  ) : (
                    `${summary.shippingFee} TL`
                  )}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Dahil Olan KDV (%20)</span>
                <span>{summary.vatAmount} TL</span>
              </div>
              <div className="flex justify-between border-t border-stone-200 pt-3 text-lg font-black text-stone-900 font-serif">
                <span>Toplam Tutar</span>
                <span>{summary.grandTotal} TL</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-stone-900 py-4 text-xs font-bold text-white shadow-xl transition-all hover:bg-stone-800 hover:scale-101 disabled:opacity-50"
            >
              <ShieldCheck className="h-4 w-4 text-amber-400" />
              <span>{isProcessing ? 'Sipariş İşleniyor...' : `Siparişi Onayla (${summary.grandTotal} TL)`}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
