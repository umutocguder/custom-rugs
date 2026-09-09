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
  Lock,
  LogOut,
  Building2,
  ShieldCheck,
  Percent,
  AlertCircle,
} from 'lucide-react';
import { useProducts, addProduct, updateProduct, deleteProduct, resetProductsToDefault } from '@/lib/productStore';
import { useWhatsAppOrders, updateWhatsAppOrderStatus } from '@/lib/orderStore';
import { getDealerApplications, DEMO_DEALERS } from '@/lib/dealerStore';
import type { Product, ProductCategory, WhatsAppOrderRequest, DealerApplication } from '@/types';
import { logger } from '@/lib/logger';

const ADMIN_AUTH_KEY = 'asanat_admin_authenticated';

export default function AdminPage() {
  const { products, reload: reloadProducts } = useProducts();
  const { orders, reload: reloadOrders } = useWhatsAppOrders();

  // Admin Auth State
  const [isAdminAuth, setIsAdminAuth] = useState<boolean>(false);
  const [authChecking, setAuthChecking] = useState<boolean>(true);
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);

  // Active Tab
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'dealers'>('products');
  const [productFilter, setProductFilter] = useState<'all' | 'retail' | 'dealer_only'>('all');
  const [productSearch, setProductSearch] = useState('');
  const [orderSearch, setOrderSearch] = useState('');

  // Dealer applications state
  const [dealerApps, setDealerApps] = useState<DealerApplication[]>([]);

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
  const [formIsDealerOnly, setFormIsDealerOnly] = useState(false);
  const [formDealerPrice, setFormDealerPrice] = useState(0);
  const [formMinOrderQuantity, setFormMinOrderQuantity] = useState(1);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const auth = sessionStorage.getItem(ADMIN_AUTH_KEY);
      setIsAdminAuth(auth === 'true');
      setDealerApps(getDealerApplications());
      setAuthChecking(false);
    }
  }, []);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);

    const user = loginUser.trim();
    const pass = loginPass.trim();

    if (user === 'admin' && pass === 'asanat2026') {
      if (typeof window !== 'undefined') {
        sessionStorage.setItem(ADMIN_AUTH_KEY, 'true');
      }
      setIsAdminAuth(true);
      logger.audit('ADMIN_LOGIN_SUCCESS', 'Admin user authenticated successfully.');
    } else {
      setLoginError('Kullanıcı adı veya şifre hatalı. Lütfen kontrol ediniz.');
      logger.audit('ADMIN_LOGIN_FAILED', `Failed admin login attempt: ${user}`);
    }
  };

  const handleAdminLogout = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem(ADMIN_AUTH_KEY);
    }
    setIsAdminAuth(false);
    logger.audit('ADMIN_LOGOUT', 'Admin signed out.');
  };

  const openAddModal = () => {
    setFormName('');
    setFormCategory('carpet_art');
    setFormTagline('');
    setFormDescription('');
    setFormBasePrice(650);
    setFormMinDpi(150);
    setFormThumbnail('https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80');
    setFormLifestyle('https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1200&q=85');
    setFormIsDealerOnly(false);
    setFormDealerPrice(450);
    setFormMinOrderQuantity(1);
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
    setFormIsDealerOnly(!!p.isDealerOnly);
    setFormDealerPrice(p.dealerPrice || Math.round(p.basePrice * 0.7));
    setFormMinOrderQuantity(p.minOrderQuantity || 1);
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
      isDealerOnly: formIsDealerOnly,
      dealerPrice: formIsDealerOnly ? Number(formDealerPrice) || undefined : undefined,
      minOrderQuantity: formIsDealerOnly ? Number(formMinOrderQuantity) || 1 : undefined,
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

    logger.audit('ADMIN_PRODUCT_ADDED', `Admin created product: ${formName} (DealerOnly: ${formIsDealerOnly})`);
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
      isDealerOnly: formIsDealerOnly,
      dealerPrice: formIsDealerOnly ? Number(formDealerPrice) || undefined : undefined,
      minOrderQuantity: formIsDealerOnly ? Number(formMinOrderQuantity) || 1 : undefined,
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

  // Filter products
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(productSearch.toLowerCase());

    if (!matchesSearch) return false;

    if (productFilter === 'retail') return !p.isDealerOnly;
    if (productFilter === 'dealer_only') return !!p.isDealerOnly;
    return true;
  });

  const filteredOrders = orders.filter((o) =>
    o.orderNumber.toLowerCase().includes(orderSearch.toLowerCase()) ||
    o.customerName.toLowerCase().includes(orderSearch.toLowerCase()) ||
    o.customerPhone.toLowerCase().includes(orderSearch.toLowerCase()) ||
    o.productName.toLowerCase().includes(orderSearch.toLowerCase())
  );

  if (authChecking) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-xs font-semibold text-stone-500">Güvenlik kontrolü yapılıyor...</div>
      </div>
    );
  }

  // =========================================================================
  // ADMIN LOGIN SCREEN (When not authenticated)
  // =========================================================================
  if (!isAdminAuth) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-8 shadow-xl">
          <div className="mb-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-[#d91015] border border-red-100 shadow-xs mb-3">
              <Lock className="h-7 w-7" />
            </div>
            <h1 className="text-2xl font-black text-stone-900 font-serif">
              ASANAT Yönetici Girişi
            </h1>
            <p className="mt-1 text-xs text-stone-500">
              Bu alan sadece yetkili ASANAT operasyon personeli ve sistem yöneticileri içindir.
            </p>
          </div>

          {loginError && (
            <div className="mb-4 flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 p-3 text-xs font-semibold text-[#d91015]">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">
                Yönetici Kullanıcı Adı
              </label>
              <input
                type="text"
                required
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                placeholder="admin"
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs focus:border-[#d91015] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">
                Yönetici Şifresi
              </label>
              <input
                type="password"
                required
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs focus:border-[#d91015] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#d91015] py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:bg-[#b3120f] transition"
            >
              Yönetim Paneline Giriş Yap
            </button>
          </form>

          {/* Quick Demo Credentials Helper */}
          <div className="mt-6 border-t border-stone-100 pt-4 text-center">
            <span className="block text-[11px] text-stone-400 mb-2">Test / Demo Yönetici Bilgileri:</span>
            <button
              type="button"
              onClick={() => {
                setLoginUser('admin');
                setLoginPass('asanat2026');
                setLoginError(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-mono font-semibold text-stone-700 hover:bg-stone-100 transition"
            >
              <span>admin / asanat2026</span>
              <span className="text-[10px] text-stone-400">(Doldur)</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // AUTHENTICATED ADMIN DASHBOARD
  // =========================================================================
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-stone-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900 mb-2">
            <Wrench className="h-3.5 w-3.5 text-amber-700" />
            <span>ASANAT Yönetim & Operasyon Merkezi</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-stone-900 font-serif">
            Yönetim Paneli
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-stone-500">
            Perakende & Bayi ürünlerini dinamik yönetin, toptan fiyatları belirleyin ve siparişleri takip edin.
          </p>
        </div>

        {/* Tab Navigation & Logout */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-2xl border border-stone-200 bg-white p-1.5 shadow-xs">
            <button
              type="button"
              onClick={() => setActiveTab('products')}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                activeTab === 'products'
                  ? 'bg-[#d91015] text-white shadow-xs'
                  : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              <Package className="h-4 w-4" />
              <span>Ürünler ({products.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                activeTab === 'orders'
                  ? 'bg-[#d91015] text-white shadow-xs'
                  : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Siparişleri ({orders.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('dealers')}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                activeTab === 'dealers'
                  ? 'bg-[#d91015] text-white shadow-xs'
                  : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              <Building2 className="h-4 w-4" />
              <span>Bayilikler ({dealerApps.length + DEMO_DEALERS.length})</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdminLogout}
            className="flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-bold text-stone-700 hover:bg-stone-100 transition shadow-xs"
            title="Yönetim Çıkışı"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Güvenli Çıkış</span>
          </button>
        </div>
      </div>

      {/* TAB 1: PRODUCT CATALOG MANAGEMENT */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            {/* Search Input & Category Filters */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
                <input
                  type="text"
                  placeholder="Ürün adı veya kategori ara..."
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  className="w-full rounded-2xl border border-stone-300 pl-10 pr-4 py-2 text-xs focus:border-[#d91015] focus:outline-none"
                />
              </div>

              {/* Sub-filter tabs */}
              <div className="flex items-center rounded-xl border border-stone-200 bg-white p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setProductFilter('all')}
                  className={`rounded-lg px-2.5 py-1 font-bold ${
                    productFilter === 'all' ? 'bg-stone-900 text-white' : 'text-stone-600'
                  }`}
                >
                  Tümü ({products.length})
                </button>
                <button
                  type="button"
                  onClick={() => setProductFilter('retail')}
                  className={`rounded-lg px-2.5 py-1 font-bold ${
                    productFilter === 'retail' ? 'bg-stone-900 text-white' : 'text-stone-600'
                  }`}
                >
                  Perakende ({products.filter((p) => !p.isDealerOnly).length})
                </button>
                <button
                  type="button"
                  onClick={() => setProductFilter('dealer_only')}
                  className={`rounded-lg px-2.5 py-1 font-bold ${
                    productFilter === 'dealer_only' ? 'bg-amber-600 text-white' : 'text-amber-700'
                  }`}
                >
                  Sadece Bayi ({products.filter((p) => p.isDealerOnly).length})
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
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
                className="flex items-center justify-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-amber-700 transition"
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
                    <th className="px-6 py-3.5">Kategori / Kanal</th>
                    <th className="px-6 py-3.5">Fiyatlandırma</th>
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
                        <div className="flex flex-col gap-1 items-start">
                          <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-[10px] font-bold text-[#d91015] uppercase">
                            {p.category}
                          </span>
                          {p.isDealerOnly ? (
                            <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[9px] font-black text-amber-900 uppercase">
                              🏢 Sadece Bayilere Özel
                            </span>
                          ) : (
                            <span className="rounded-md bg-stone-100 px-2 py-0.5 text-[9px] font-semibold text-stone-600">
                              Perakende Satış
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-3.5">
                        <div className="font-black text-stone-900 font-serif text-sm">
                          {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(
                            p.basePrice
                          )}
                        </div>
                        {p.isDealerOnly && p.dealerPrice && (
                          <div className="text-[11px] font-bold text-[#d91015]">
                            Bayi: {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(p.dealerPrice)}
                            {p.minOrderQuantity ? ` (Min ${p.minOrderQuantity} Adet)` : ''}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-3.5 text-[11px]">
                        <div>{p.dimensions?.length || 0} Farklı Ebat</div>
                        <div className="text-stone-400">{p.materials?.length || 0} Malzeme / Kumaş</div>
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
                className="w-full rounded-2xl border border-stone-300 pl-10 pr-4 py-2 text-xs focus:border-[#d91015] focus:outline-none"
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

      {/* TAB 3: DEALER NETWORK & APPLICATIONS */}
      {activeTab === 'dealers' && (
        <div className="space-y-8">
          {/* Section A: Gelen Bayilik Başvuruları */}
          <div>
            <div className="mb-4">
              <h2 className="text-lg font-black text-stone-900">
                Gelen Bayilik Başvuruları ({dealerApps.length})
              </h2>
              <p className="text-xs text-stone-500">
                /bayi başvuru formundan iletilen en son yetkili bayilik adayları.
              </p>
            </div>

            {dealerApps.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center text-xs text-stone-500">
                Henüz yeni gelen bir bayilik başvurusu bulunmamaktadır.
              </div>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-stone-600">
                    <thead className="bg-stone-50 text-[11px] font-bold uppercase tracking-wider text-stone-400 border-b border-stone-200">
                      <tr>
                        <th className="px-6 py-3.5">Firma Unvanı</th>
                        <th className="px-6 py-3.5">Yetkili Kişi</th>
                        <th className="px-6 py-3.5">Telefon & Şehir</th>
                        <th className="px-6 py-3.5">Vergi No</th>
                        <th className="px-6 py-3.5">Mesaj</th>
                        <th className="px-6 py-3.5 text-right">İşlem</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {dealerApps.map((app) => (
                        <tr key={app.id} className="hover:bg-stone-50/70 transition">
                          <td className="px-6 py-3.5 font-bold text-stone-900">{app.companyName}</td>
                          <td className="px-6 py-3.5">{app.contactPerson}</td>
                          <td className="px-6 py-3.5">
                            <div>{app.phone}</div>
                            <div className="text-[11px] text-stone-400">{app.city}</div>
                          </td>
                          <td className="px-6 py-3.5 font-mono">{app.taxNumber || '—'}</td>
                          <td className="px-6 py-3.5 max-w-xs truncate text-[11px] text-stone-500">
                            {app.message || '—'}
                          </td>
                          <td className="px-6 py-3.5 text-right">
                            <a
                              href={`https://api.whatsapp.com/send?phone=${app.phone.replace(/[^0-9]/g, '')}&text=${encodeURIComponent(`Merhaba Sayın ${app.contactPerson}, ASANAT bayilik başvurunuz hakkında görüşmek üzere yazıyoruz.`)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-xl bg-[#4dc247] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#3cb036] transition"
                            >
                              <MessageCircle className="h-3.5 w-3.5 fill-white" />
                              <span>WhatsApp</span>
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

          {/* Section B: Tanımlı Aktif Bayiler */}
          <div>
            <div className="mb-4">
              <h2 className="text-lg font-black text-stone-900">
                Aktif ASANAT Bayileri ({DEMO_DEALERS.length})
              </h2>
              <p className="text-xs text-stone-500">
                Sistemde tanımlı B2B bayileri, iskonto oranları ve erişim kodları.
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-stone-600">
                  <thead className="bg-stone-50 text-[11px] font-bold uppercase tracking-wider text-stone-400 border-b border-stone-200">
                    <tr>
                      <th className="px-6 py-3.5">Bayi Kodu</th>
                      <th className="px-6 py-3.5">Firma Unvanı</th>
                      <th className="px-6 py-3.5">Yetkili & İletişim</th>
                      <th className="px-6 py-3.5">Şehir</th>
                      <th className="px-6 py-3.5">İskonto Oranı</th>
                      <th className="px-6 py-3.5">Durum</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {DEMO_DEALERS.map((d) => (
                      <tr key={d.id} className="hover:bg-stone-50/70 transition">
                        <td className="px-6 py-3.5 font-mono font-bold text-stone-900">{d.dealerCode}</td>
                        <td className="px-6 py-3.5 font-bold text-stone-900">{d.companyName}</td>
                        <td className="px-6 py-3.5">
                          <div>{d.contactPerson}</div>
                          <div className="text-[11px] text-stone-400">{d.phone}</div>
                        </td>
                        <td className="px-6 py-3.5">{d.city}</td>
                        <td className="px-6 py-3.5 font-black text-[#d91015]">
                          %{d.discountRate * 100}
                        </td>
                        <td className="px-6 py-3.5">
                          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                            Aktif Bayi
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT PRODUCT */}
      {(isAddModalOpen || editingProduct) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="bg-[#d91015] px-6 py-4 text-white flex items-center justify-between">
              <h3 className="text-base font-bold">
                {editingProduct ? 'Ürünü Düzenle' : 'Yeni Ürün Ekle'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setIsAddModalOpen(false);
                  setEditingProduct(null);
                }}
                className="rounded-full p-1.5 text-white/70 hover:bg-white/20 hover:text-white"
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
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-xs focus:border-[#d91015] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Kategori *</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as ProductCategory)}
                    className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-xs focus:border-[#d91015] focus:outline-none"
                  >
                    <option value="carpet_art">Halı Tablo</option>
                    <option value="rug">Salon Halısı</option>
                    <option value="car_mat">Araç Paspası</option>
                    <option value="mug">Seramik Kupa</option>
                    <option value="doormat">Kapı Paspası</option>
                    <option value="canvas">Kanvas Tablo</option>
                    <option value="pillow">Kırlent</option>
                    <option value="promo">Toptan & Bayi Teşhir</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Başlangıç / Perakende Fiyatı (TL) *
                  </label>
                  <input
                    type="number"
                    required
                    value={formBasePrice}
                    onChange={(e) => setFormBasePrice(Number(e.target.value))}
                    className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-xs focus:border-[#d91015] focus:outline-none"
                  />
                </div>
              </div>

              {/* B2B Dealer Controls */}
              <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-3.5 space-y-3">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="dealerOnlyCheckbox"
                    checked={formIsDealerOnly}
                    onChange={(e) => setFormIsDealerOnly(e.target.checked)}
                    className="h-4 w-4 rounded border-amber-300 text-amber-600 focus:ring-amber-500"
                  />
                  <label htmlFor="dealerOnlyCheckbox" className="text-xs font-bold text-amber-950 cursor-pointer">
                    🏢 Sadece Yetkili Bayilere Özel Ürün (Perakendede Gösterilmez)
                  </label>
                </div>

                {formIsDealerOnly && (
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div>
                      <label className="block text-[11px] font-bold text-amber-900 mb-1">
                        Bayi Toptan Fiyatı (TL)
                      </label>
                      <input
                        type="number"
                        value={formDealerPrice}
                        onChange={(e) => setFormDealerPrice(Number(e.target.value))}
                        className="w-full rounded-xl border border-amber-300 bg-white px-3 py-1.5 text-xs focus:border-[#d91015] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-amber-900 mb-1">
                        Minimum Sipariş Adedi (MOQ)
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={formMinOrderQuantity}
                        onChange={(e) => setFormMinOrderQuantity(Number(e.target.value))}
                        className="w-full rounded-xl border border-amber-300 bg-white px-3 py-1.5 text-xs focus:border-[#d91015] focus:outline-none"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Kısa Slogan / Tagline</label>
                <input
                  type="text"
                  value={formTagline}
                  onChange={(e) => setFormTagline(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-xs focus:border-[#d91015] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Açıklama</label>
                <textarea
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-xs focus:border-[#d91015] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Görsel URL (Küçük Resim)</label>
                <input
                  type="url"
                  value={formThumbnail}
                  onChange={(e) => setFormThumbnail(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-xs focus:border-[#d91015] focus:outline-none"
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
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-xs focus:border-[#d91015] focus:outline-none"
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
                  className="rounded-xl bg-[#d91015] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#b3120f]"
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
