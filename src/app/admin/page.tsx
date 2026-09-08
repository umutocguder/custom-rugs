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
import {
  Wrench,
  Package,
  Plus,
  Edit2,
  Trash2,
  RotateCcw,
  MessageCircle,
  CheckCircle2,
  Clock,
  Search,
  ExternalLink,
  Layers,
  Sparkles,
  X,
  Phone,
  User,
  MapPin,
  FileText,
} from 'lucide-react';
import { useProducts, addProduct, updateProduct, deleteProduct, resetProductsToDefault } from '@/lib/productStore';
import { useWhatsAppOrders, updateWhatsAppOrderStatus } from '@/lib/orderStore';
import type { Product, ProductCategory, WhatsAppOrderRequest } from '@/types';
import { logger } from '@/lib/logger';

export default function AdminPage() {
  const { products, reload: reloadProducts } = useProducts();
  const { orders, reload: reloadOrders } = useWhatsAppOrders();

  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');
  const [productSearch, setProductSearch] = useState('');
  const [orderSearch, setOrderSearch] = useState('');

  // Product Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State for Add / Edit
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState<ProductCategory>('carpet_art');
  const [formTagline, setFormTagline] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formBasePrice, setFormBasePrice] = useState(650);
  const [formMinDpi, setFormMinDpi] = useState(150);
  const [formThumbnail, setFormThumbnail] = useState('');
  const [formLifestyle, setFormLifestyle] = useState('');

  const openAddModal = () => {
    setFormName('');
    setFormCategory('carpet_art');
    setFormTagline('');
    setFormDescription('');
    setFormBasePrice(650);
    setFormMinDpi(150);
    setFormThumbnail('https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80');
    setFormLifestyle('https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1200&q=85');
    setIsAddModalOpen(true);
  };

  const openEditModal = (p: Product) => {
    setEditingProduct(p);
    setFormName(p.name);
    setFormCategory(p.category);
    setFormTagline(p.tagline || '');
    setFormDescription(p.description);
    setFormBasePrice(p.basePrice);
    setFormMinDpi(p.minDpi);
    setFormThumbnail(p.thumbnailUrl);
    setFormLifestyle(p.lifestyleImageUrl);
  };

  const handleSaveAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    addProduct({
      name: formName.trim(),
      slug: formName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      category: formCategory,
      tagline: formTagline.trim(),
      description: formDescription.trim(),
      basePrice: Number(formBasePrice) || 500,
      currency: 'TRY',
      mockupTemplateUrl: '/mockups/canvas-template.svg',
      thumbnailUrl: formThumbnail.trim() || 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80',
      lifestyleImageUrl: formLifestyle.trim() || 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1200&q=85',
      printWidthCm: 100,
      printHeightCm: 150,
      minDpi: Number(formMinDpi) || 150,
      dimensions: [
        { label: 'Standart Boyut', widthCm: 100, heightCm: 150, priceMultiplier: 1.0 },
        { label: 'Geniş Boyut', widthCm: 150, heightCm: 220, priceMultiplier: 1.8 },
      ],
      materials: [
        { id: 'mat-standard', name: 'Standart Dokuma Kumaş', description: 'Yüksek kaliteli dijital baskı.', extraCost: 0 },
        { id: 'mat-lux', name: 'Lüks Kadife & İpek Tuşe', description: 'Ekstra parlak ve yumuşak doku.', extraCost: 120 },
      ],
      isFeatured: true,
    });

    logger.audit('ADMIN_PRODUCT_ADDED', `Admin created product: ${formName}`);
    setIsAddModalOpen(false);
    reloadProducts();
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    updateProduct(editingProduct.id, {
      name: formName.trim(),
      category: formCategory,
      tagline: formTagline.trim(),
      description: formDescription.trim(),
      basePrice: Number(formBasePrice) || editingProduct.basePrice,
      minDpi: Number(formMinDpi) || editingProduct.minDpi,
      thumbnailUrl: formThumbnail.trim() || editingProduct.thumbnailUrl,
      lifestyleImageUrl: formLifestyle.trim() || editingProduct.lifestyleImageUrl,
    });

    logger.audit('ADMIN_PRODUCT_UPDATED', `Admin updated product: ${editingProduct.id}`);
    setEditingProduct(null);
    reloadProducts();
  };

  const handleDeleteProduct = (id: string, name: string) => {
    if (window.confirm(`"${name}" ürününü katalogdan silmek istediğinize emin misiniz?`)) {
      deleteProduct(id);
      logger.audit('ADMIN_PRODUCT_DELETED', `Admin deleted product: ${id}`);
      reloadProducts();
    }
  };

  const handleResetDefaults = () => {
    if (window.confirm('Kataloğu fabrika varsayılanlarına sıfırlamak istediğinize emin misiniz?')) {
      resetProductsToDefault();
      reloadProducts();
    }
  };

  const handleOrderStatusUpdate = (id: string, status: WhatsAppOrderRequest['status']) => {
    updateWhatsAppOrderStatus(id, status);
    reloadOrders();
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.category.toLowerCase().includes(productSearch.toLowerCase())
  );

  const filteredOrders = orders.filter((o) =>
    o.orderNumber.toLowerCase().includes(orderSearch.toLowerCase()) ||
    o.customerName.toLowerCase().includes(orderSearch.toLowerCase()) ||
    o.customerPhone.toLowerCase().includes(orderSearch.toLowerCase()) ||
    o.productName.toLowerCase().includes(orderSearch.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-stone-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900 mb-2">
            <Wrench className="h-3.5 w-3.5 text-amber-700" />
            <span>ASANAT Yönetim & Operasyon Merkezi</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-stone-900 font-serif">
            Yönetim Paneli
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-stone-500">
            Kataloğunuzdaki ürünleri dinamik yönetin, fiyatları güncelleyin ve gelen WhatsApp siparişlerini takip edin.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 rounded-2xl border border-stone-200 bg-white p-1.5 shadow-xs">
          <button
            type="button"
            onClick={() => setActiveTab('products')}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === 'products'
                ? 'bg-[#001138] text-white shadow-xs'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            <Package className="h-4 w-4" />
            <span>Ürün Kataloğu ({products.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === 'orders'
                ? 'bg-[#001138] text-white shadow-xs'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp Siparişleri ({orders.length})</span>
          </button>
        </div>
      </div>

      {/* TAB 1: PRODUCT CATALOG MANAGEMENT */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
              <input
                type="text"
                placeholder="Ürün adı veya kategori ara..."
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                className="w-full rounded-2xl border border-stone-300 pl-10 pr-4 py-2 text-xs focus:border-[#001138] focus:outline-none focus:ring-1 focus:ring-[#001138]"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleResetDefaults}
                className="flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 transition"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Varsayılanları Yükle</span>
              </button>

              <button
                type="button"
                onClick={openAddModal}
                className="flex flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-amber-700 transition"
              >
                <Plus className="h-4 w-4" />
                <span>Yeni Ürün Ekle</span>
              </button>
            </div>
          </div>

          {/* Product Table */}
          <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-stone-600">
                <thead className="bg-stone-50 text-[11px] font-bold uppercase tracking-wider text-stone-400 border-b border-stone-200">
                  <tr>
                    <th className="px-6 py-3.5">Görsel</th>
                    <th className="px-6 py-3.5">Ürün Adı & Slogan</th>
                    <th className="px-6 py-3.5">Kategori</th>
                    <th className="px-6 py-3.5">Başlangıç Fiyatı</th>
                    <th className="px-6 py-3.5">Ebatlar / Kumaşlar</th>
                    <th className="px-6 py-3.5 text-right">İşlemler</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-stone-50/70 transition">
                      <td className="px-6 py-3.5">
                        <div
                          className="h-12 w-12 rounded-xl bg-cover bg-center border border-stone-200"
                          style={{ backgroundImage: `url(${p.thumbnailUrl || p.lifestyleImageUrl})` }}
                        />
                      </td>
                      <td className="px-6 py-3.5 font-medium text-stone-900">
                        <div className="font-bold text-xs">{p.name}</div>
                        <div className="text-[11px] text-stone-500 truncate max-w-xs">{p.tagline}</div>
                      </td>
                      <td className="px-6 py-3.5">
                        <span className="rounded-full bg-[#001138]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#001138] uppercase">
                          {p.category}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 font-black text-stone-900 font-serif text-sm">
                        {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(
                          p.basePrice
                        )}
                      </td>
                      <td className="px-6 py-3.5 text-[11px]">
                        <div>{p.dimensions.length} Farklı Ebat</div>
                        <div className="text-stone-400">{p.materials.length} Malzeme / Kumaş</div>
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => openEditModal(p)}
                            className="rounded-lg p-1.5 text-stone-600 hover:bg-stone-100 hover:text-stone-900 transition"
                            title="Düzenle"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProduct(p.id, p.name)}
                            className="rounded-lg p-1.5 text-red-600 hover:bg-red-50 transition"
                            title="Sil"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: WHATSAPP ORDERS ARCHIVE */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
              <input
                type="text"
                placeholder="Müşteri adı veya sipariş no ara..."
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
                className="w-full rounded-2xl border border-stone-300 pl-10 pr-4 py-2 text-xs focus:border-[#001138] focus:outline-none focus:ring-1 focus:ring-[#001138]"
              />
            </div>
            <span className="text-xs font-semibold text-stone-500">
              Toplam {filteredOrders.length} WhatsApp Talebi
            </span>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-12 text-center">
              <MessageCircle className="mx-auto h-12 w-12 text-stone-300 mb-2" />
              <h3 className="text-sm font-bold text-stone-800">Henüz Kayıtlı WhatsApp Siparişi Yok</h3>
              <p className="text-xs text-stone-500 mt-1 max-w-sm mx-auto">
                Müşteriler stüdyoda ürün tasarlayıp &quot;WhatsApp ile Sipariş Ver&quot; butonuna tıkladıklarında sipariş detayları burada otomatik listelenecektir.
              </p>
            </div>
          ) : (
            <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-stone-600">
                  <thead className="bg-stone-50 text-[11px] font-bold uppercase tracking-wider text-stone-400 border-b border-stone-200">
                    <tr>
                      <th className="px-6 py-3.5">Sipariş No</th>
                      <th className="px-6 py-3.5">Müşteri</th>
                      <th className="px-6 py-3.5">Ürün & Detaylar</th>
                      <th className="px-6 py-3.5">Tutar</th>
                      <th className="px-6 py-3.5">Tarih</th>
                      <th className="px-6 py-3.5">Durum</th>
                      <th className="px-6 py-3.5 text-right">İletişim</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {filteredOrders.map((ord) => (
                      <tr key={ord.id} className="hover:bg-stone-50/70 transition">
                        <td className="px-6 py-3.5 font-mono font-bold text-stone-900">
                          {ord.orderNumber}
                        </td>
                        <td className="px-6 py-3.5">
                          <div className="font-bold text-stone-900">{ord.customerName}</div>
                          <div className="text-[11px] text-stone-500">{ord.customerPhone}</div>
                          {ord.deliveryAddress && (
                            <div className="text-[10px] text-stone-400 truncate max-w-xs">
                              {ord.deliveryAddress}
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-3.5">
                          <div className="font-bold text-stone-900">{ord.productName}</div>
                          <div className="text-[11px] text-stone-500">
                            {ord.selectedDimension} • {ord.selectedMaterial}
                          </div>
                          {ord.customText && (
                            <div className="text-[10px] text-amber-900 italic">
                              &quot;{ord.customText}&quot;
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-3.5 font-black text-stone-900 font-serif text-sm">
                          {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(
                            ord.totalPrice
                          )}
                        </td>
                        <td className="px-6 py-3.5 text-[11px] text-stone-500">
                          {new Date(ord.createdAt).toLocaleDateString('tr-TR', {
                            day: '2-digit',
                            month: '2-digit',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </td>
                        <td className="px-6 py-3.5">
                          <select
                            value={ord.status}
                            onChange={(e) =>
                              handleOrderStatusUpdate(
                                ord.id,
                                e.target.value as WhatsAppOrderRequest['status']
                              )
                            }
                            className="rounded-lg border border-stone-200 bg-white px-2 py-1 text-xs font-semibold text-stone-800 focus:outline-none"
                          >
                            <option value="new">Yeni Talep</option>
                            <option value="contacted">İletişime Geçildi</option>
                            <option value="in_production">Üretimde</option>
                            <option value="completed">Tamamlandı</option>
                          </select>
                        </td>
                        <td className="px-6 py-3.5 text-right">
                          <a
                            href={`https://api.whatsapp.com/send?phone=${ord.customerPhone.replace(/[^0-9]/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 transition"
                          >
                            <MessageCircle className="h-3.5 w-3.5 fill-white" />
                            <span>Yaz</span>
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODAL: ADD / EDIT PRODUCT */}
      {(isAddModalOpen || editingProduct) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="bg-[#001138] px-6 py-4 text-white flex items-center justify-between">
              <h3 className="text-base font-bold">
                {editingProduct ? 'Ürünü Düzenle' : 'Yeni Ürün Ekle'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setIsAddModalOpen(false);
                  setEditingProduct(null);
                }}
                className="rounded-full p-1.5 text-stone-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={editingProduct ? handleSaveEdit : handleSaveAdd}
              className="p-6 space-y-4 max-h-[80vh] overflow-y-auto"
            >
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Ürün Adı *</label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-xs focus:border-[#001138] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Kategori *</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as ProductCategory)}
                    className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-xs focus:border-[#001138] focus:outline-none"
                  >
                    <option value="carpet_art">Halı Tablo</option>
                    <option value="rug">Salon Halısı</option>
                    <option value="car_mat">Araç Paspası</option>
                    <option value="mug">Seramik Kupa</option>
                    <option value="doormat">Kapı Paspası</option>
                    <option value="canvas">Kanvas Tablo</option>
                    <option value="pillow">Kırlent</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Başlangıç Fiyatı (TL) *
                  </label>
                  <input
                    type="number"
                    required
                    value={formBasePrice}
                    onChange={(e) => setFormBasePrice(Number(e.target.value))}
                    className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-xs focus:border-[#001138] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Kısa Slogan / Tagline</label>
                <input
                  type="text"
                  value={formTagline}
                  onChange={(e) => setFormTagline(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-xs focus:border-[#001138] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Açıklama</label>
                <textarea
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-xs focus:border-[#001138] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Görsel URL (Küçük Resim)</label>
                <input
                  type="url"
                  value={formThumbnail}
                  onChange={(e) => setFormThumbnail(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-xs focus:border-[#001138] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Yaşam Alanı Görseli URL (Büyük Fotoğraf)
                </label>
                <input
                  type="url"
                  value={formLifestyle}
                  onChange={(e) => setFormLifestyle(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-xs focus:border-[#001138] focus:outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddModalOpen(false);
                    setEditingProduct(null);
                  }}
                  className="rounded-xl bg-stone-100 px-4 py-2.5 text-xs font-semibold text-stone-700 hover:bg-stone-200"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#001138] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#091836]"
                >
                  {editingProduct ? 'Değişiklikleri Kaydet' : 'Ürünü Kataloğa Ekle'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
