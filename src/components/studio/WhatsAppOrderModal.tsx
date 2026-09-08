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
import type { CustomDesign, EdgeFinishOption, MaterialOption, Product, ProductDimensionOption } from '@/types';
import {
  X,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Phone,
  User,
  MapPin,
  FileText,
  Clock,
} from 'lucide-react';
import { saveWhatsAppOrder } from '@/lib/orderStore';
import { logger } from '@/lib/logger';

interface WhatsAppOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product;
  design: CustomDesign;
  selectedDimension: ProductDimensionOption;
  selectedMaterial: MaterialOption;
  selectedEdgeFinish?: EdgeFinishOption;
  totalPrice: number;
}

export default function WhatsAppOrderModal({
  isOpen,
  onClose,
  product,
  design,
  selectedDimension,
  selectedMaterial,
  selectedEdgeFinish,
  totalPrice,
}: WhatsAppOrderModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      alert('Lütfen adınızı ve telefon numaranızı giriniz.');
      return;
    }

    const orderNumber = `AS-${Math.floor(100000 + Math.random() * 900000)}`;

    const messageLines = [
      '🌟 *ASANAT TABLO & ÖZEL BASKI — SİPARİŞ TALEBİ* 🌟',
      `📌 *Sipariş No:* ${orderNumber}`,
      '━━━━━━━━━━━━━━━━━━━━━━━━',
      `📦 *Ürün:* ${product.name}`,
      `📐 *Ölçü / Ebat:* ${selectedDimension.label}`,
      `🧵 *Kumaş / Doku:* ${selectedMaterial.name}`,
    ];

    if (selectedEdgeFinish) {
      messageLines.push(`✂️ *Kenar / Çerçeve:* ${selectedEdgeFinish.name}`);
    }

    if (design.customText) {
      messageLines.push(`✍️ *Özel Yazı / İsim:* "${design.customText}"`);
    }

    messageLines.push(
      `💰 *Tutar:* ${new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(totalPrice)} (KDV Dahil)`,
      '━━━━━━━━━━━━━━━━━━━━━━━━',
      '👤 *MÜŞTERİ BİLGİLERİ:*',
      `Adı Soyadı: ${fullName}`,
      `Telefon: ${phone}`,
      `Teslimat Adresi: ${deliveryAddress || 'Belirtilmedi'}`
    );

    if (notes.trim()) {
      messageLines.push(`📝 *Not:* ${notes}`);
    }

    messageLines.push(
      '━━━━━━━━━━━━━━━━━━━━━━━━',
      '📷 Tasarladığım görsel ve mekân önizlememi bu mesaja ek olarak iletiyorum.'
    );

    const fullMessage = messageLines.join('\n');
    const waUrl = `https://api.whatsapp.com/send?phone=905323638001&text=${encodeURIComponent(fullMessage)}`;

    // Save to local store for admin tracking
    saveWhatsAppOrder({
      orderNumber,
      customerName: fullName,
      customerPhone: phone,
      deliveryAddress,
      notes,
      productId: product.id,
      productName: product.name,
      productCategory: product.category,
      selectedDimension: selectedDimension.label,
      selectedMaterial: selectedMaterial.name,
      selectedEdgeFinish: selectedEdgeFinish?.name,
      customText: design.customText,
      totalPrice,
      currency: 'TRY',
      designPreviewUrl: design.imageUrl,
    });

    logger.info('WHATSAPP_ORDER_SUBMITTED', `Customer ${fullName} requested order ${orderNumber}`, {
      metadata: { orderNumber, phone, product: product.name, totalPrice },
    });

    setLastWhatsAppUrl(waUrl);
    setIsSubmitted(true);

    // Open WhatsApp in new tab
    window.open(waUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl transition-all">
        {/* Header with ASANAT Navy */}
        <div className="bg-[#001138] px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-md">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold tracking-tight">WhatsApp ile Kolay Sipariş</h3>
              <p className="text-[11px] text-stone-300">ASANAT Müşteri Temsilcisi: 0532 363 80 01</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-stone-400 hover:bg-white/10 hover:text-white transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Product Quick Specs Card */}
              <div className="flex items-center gap-3 rounded-2xl bg-stone-50 p-3 border border-stone-200">
                <div
                  className="h-16 w-16 shrink-0 rounded-xl bg-cover bg-center border border-stone-200"
                  style={{
                    backgroundImage: `url(${design.imageUrl || product.thumbnailUrl})`,
                  }}
                />
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs font-bold text-stone-900 truncate">{product.name}</h4>
                  <p className="text-[11px] text-stone-500 truncate">
                    {selectedDimension.label} • {selectedMaterial.name}
                  </p>
                  {selectedEdgeFinish && (
                    <p className="text-[10px] text-stone-400 truncate">{selectedEdgeFinish.name}</p>
                  )}
                  <div className="mt-1 text-sm font-black text-amber-900">
                    {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(totalPrice)}
                  </div>
                </div>
              </div>

              {/* Input Fields */}
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1 flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-stone-500" />
                  <span>Adınız Soyadınız *</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Örn: Ahmet Yılmaz"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-xs focus:border-[#001138] focus:outline-none focus:ring-1 focus:ring-[#001138]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1 flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-stone-500" />
                  <span>Telefon Numaranız (WhatsApp) *</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="Örn: 0532 123 45 67"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-xs focus:border-[#001138] focus:outline-none focus:ring-1 focus:ring-[#001138]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1 flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-stone-500" />
                  <span>Teslimat İli / İlçe veya Açık Adres</span>
                </label>
                <input
                  type="text"
                  placeholder="Örn: Selçuklu / Konya"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-xs focus:border-[#001138] focus:outline-none focus:ring-1 focus:ring-[#001138]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1 flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5 text-stone-500" />
                  <span>Sipariş Notu veya Özel İstekler (Opsiyonel)</span>
                </label>
                <textarea
                  rows={2}
                  placeholder="Baskı ile ilgili özel bir notunuz varsa yazabilirsiniz..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-xs focus:border-[#001138] focus:outline-none focus:ring-1 focus:ring-[#001138]"
                />
              </div>

              <div className="rounded-xl bg-emerald-50 p-3 text-[11px] text-emerald-800 border border-emerald-200 flex items-start gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  Butona tıkladığınızda WhatsApp otomatik olarak açılacak ve sipariş detaylarınız temsilcimize hazır mesaj olarak iletilecektir.
                </span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-emerald-700 active:scale-95"
              >
                <MessageCircle className="h-4 w-4 fill-white" />
                <span>WhatsApp ile Siparişi Başlat</span>
              </button>
            </form>
          ) : (
            <div className="py-4 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <div>
                <h4 className="text-base font-bold text-stone-900">
                  WhatsApp Sohbeti Başlatıldı!
                </h4>
                <p className="mt-1 text-xs text-stone-600 max-w-sm mx-auto">
                  Sipariş bilgileriniz ASANAT müşteri temsilcimize aktarılmıştır. WhatsApp sekmesi açılmadıysa aşağıdaki butona tıklayabilirsiniz.
                </p>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <a
                  href={lastWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>WhatsApp'ı Tekrar Aç</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl bg-stone-100 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-200 transition"
                >
                  Pencereyi Kapat
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
