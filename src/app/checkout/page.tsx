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
  const [phone, setPhone] = useState('+90 ');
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

  if (cart.length === 0 && !completedOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-stone-900">Sepetiniz Boş</h2>
        <p className="mt-2 text-xs text-stone-500">
          Ödeme yapabilmek için sepetinize özel bir tasarım ekleyin.
        </p>
        <Link
          href="/studio"
          className="mt-6 inline-flex rounded-xl bg-stone-900 px-6 py-2.5 text-xs font-bold text-white hover:bg-stone-800"
        >
          Tasarım Stüdyosuna Git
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
        <div className="rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-10 w-10" />
          </div>

          <h2 className="mt-4 text-2xl font-bold text-stone-900 font-serif">
            Siparişiniz Alındı!
          </h2>
          <p className="mt-2 text-xs text-stone-600">
            Sipariş Numaranız: <strong className="text-amber-900 font-mono text-sm">{completedOrder.orderNumber}</strong>
          </p>
          <p className="mt-1 text-xs text-stone-500">
            Özel tasarımınız 300 DPI baskı dosyanızla birlikte atölye üretim sırasına alındı.
          </p>

          <div className="mt-6 rounded-2xl border border-stone-100 bg-stone-50 p-4 text-left text-xs">
            <div className="font-bold text-stone-800">Teslimat Adresi:</div>
            <div className="mt-1 text-stone-600">
              {completedOrder.customerName} <br />
              {completedOrder.shippingAddress.addressLine1} <br />
              {completedOrder.shippingAddress.district} / {completedOrder.shippingAddress.city}
            </div>
            <div className="mt-3 flex justify-between border-t border-stone-200 pt-2 font-bold text-stone-900">
              <span>Toplam Ödenen:</span>
              <span>{completedOrder.totalAmount} TL</span>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href={`/tracking?orderNumber=${completedOrder.orderNumber}`}
              className="flex items-center justify-center gap-2 rounded-xl bg-stone-900 px-6 py-3 text-xs font-bold text-white hover:bg-stone-800"
            >
              <Truck className="h-4 w-4" />
              <span>Siparişi Canlı Takip Et</span>
            </Link>
            <Link
              href="/products"
              className="flex items-center justify-center rounded-xl border border-stone-300 px-6 py-3 text-xs font-semibold text-stone-700 hover:bg-stone-50"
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
      <div className="mb-6 flex items-center gap-2 text-xs text-stone-500">
        <Link href="/studio" className="flex items-center gap-1 hover:text-stone-900">
          <ArrowLeft className="h-3.5 w-3.5" /> Stüdyoya Dön
        </Link>
        <span>/</span>
        <span className="font-semibold text-stone-900">Güvenli Ödeme & Teslimat</span>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Column: Delivery & Payment Details */}
        <div className="space-y-6 lg:col-span-7">
          {/* Shipping Address */}
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wider text-stone-900">
              1. Teslimat & İletişim Bilgileri
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-stone-700">Ad Soyad</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ahmet Yılmaz"
                  className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-xs focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800"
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
                  className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-xs focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700">Telefon Numarası</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+90 532 000 0000"
                  className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-xs focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-stone-700">Teslimat Adresi</label>
                <textarea
                  rows={2}
                  required
                  value={addressLine1}
                  onChange={(e) => setAddressLine1(e.target.value)}
                  placeholder="Mahalle, Cadde, Sokak, No, Daire..."
                  className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-xs focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700">İl</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-xs focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700">İlçe</label>
                <input
                  type="text"
                  required
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-xs focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-wider text-stone-900">
                2. Ödeme Yöntemi
              </h2>
              <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                <Lock className="h-3 w-3" /> 256-Bit SSL Korumalı
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-xs font-bold transition ${
                  paymentMethod === 'card'
                    ? 'border-amber-800 bg-amber-50 text-amber-950 ring-1 ring-amber-800'
                    : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                }`}
              >
                <CreditCard className="h-4 w-4" />
                <span>Kredi / Banka Kartı</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('bank_transfer')}
                className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-xs font-bold transition ${
                  paymentMethod === 'bank_transfer'
                    ? 'border-amber-800 bg-amber-50 text-amber-950 ring-1 ring-amber-800'
                    : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                }`}
              >
                <Building className="h-4 w-4" />
                <span>Havale / EFT</span>
              </button>
            </div>

            {paymentMethod === 'card' ? (
              <div className="mt-4 space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700">Kart Numarası</label>
                  <input
                    type="text"
                    maxLength={19}
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="•••• •••• •••• ••••"
                    className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-xs focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800"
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
                      className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-xs focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800"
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
                      className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-xs focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/50 p-4 text-xs text-amber-900">
                <div className="font-bold">11 Hopem Software Ltd. Şti. Garanti BBVA Hesabı:</div>
                <div className="mt-1 font-mono text-[11px]">TR12 0006 2000 0001 2345 6789 01</div>
                <p className="mt-2 text-[11px] text-stone-500">
                  Açıklama alanına adınızı ve sipariş numaranızı yazınız.
                </p>
              </div>
            )}
          </div>

          {/* Legal Compliance Checkboxes */}
          <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-5 text-xs text-stone-600 space-y-2.5">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="mt-0.5 rounded border-stone-300 text-stone-900 focus:ring-amber-800"
              />
              <span>
                <Link href="/legal/sales-contract" target="_blank" className="font-medium text-amber-900 underline">
                  Ön Bilgilendirme Koşulları
                </Link>{' '}
                ve{' '}
                <Link href="/legal/sales-contract" target="_blank" className="font-medium text-amber-900 underline">
                  Mesafeli Satış Sözleşmesi
                </Link>
                &apos;ni okudum, şartları kabul ediyorum.
              </span>
            </label>

            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={agreeKvkk}
                onChange={(e) => setAgreeKvkk(e.target.checked)}
                className="mt-0.5 rounded border-stone-300 text-stone-900 focus:ring-amber-800"
              />
              <span>
                <Link href="/legal/kvkk" target="_blank" className="font-medium text-amber-900 underline">
                  KVKK Aydınlatma Metni
                </Link>
                &apos;ni okudum. Kişisel verilerimin ve yüklediğim tasarımın sipariş üretimi ve kargo amacıyla işlenmesini onaylıyorum.
              </span>
            </label>
          </div>
        </div>

        {/* Right Column: Order Items Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-stone-200 bg-white p-6 shadow-md">
            <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900">
              Sipariş Özeti ({cart.length} Ürün)
            </h3>

            <div className="mt-4 divide-y divide-stone-100 max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-3 py-3">
                  <img
                    src={item.design.imageUrl}
                    alt={item.productName}
                    className="h-14 w-14 rounded-lg object-cover border border-stone-200"
                  />
                  <div className="flex-1 text-xs">
                    <h4 className="font-bold text-stone-900">{item.productName}</h4>
                    <p className="text-[11px] text-stone-500">
                      {item.selectedDimension.label}
                    </p>
                    <p className="text-[11px] text-amber-800">
                      {item.selectedMaterial.name} x {item.quantity}
                    </p>
                  </div>
                  <div className="text-xs font-bold text-stone-900">
                    {item.totalPrice} TL
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2 border-t border-stone-200 pt-4 text-xs text-stone-600">
              <div className="flex justify-between">
                <span>Ara Toplam</span>
                <span>{summary.subtotal} TL</span>
              </div>
              {summary.discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Çoklu Alım İndirimi</span>
                  <span>-{summary.discount} TL</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Kargo Bedeli</span>
                <span>{summary.shippingFee === 0 ? 'ÜCRETSİZ' : `${summary.shippingFee} TL`}</span>
              </div>
              <div className="flex justify-between">
                <span>Dahil Olan KDV (%20)</span>
                <span>{summary.vatAmount} TL</span>
              </div>
              <div className="flex justify-between border-t border-stone-200 pt-3 text-base font-black text-stone-900">
                <span>Toplam Tutar</span>
                <span>{summary.grandTotal} TL</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-stone-900 py-3.5 text-xs font-bold text-white shadow-xl transition hover:bg-stone-800 disabled:opacity-50"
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
