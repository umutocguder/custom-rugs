/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import React from 'react';
import Link from 'next/link';
import { Shield, Sparkles, Lock, Truck, RefreshCw, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-900 text-stone-300">
      <div className="border-b border-stone-800 py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-stone-800 p-3 text-amber-400">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">300 DPI Fotoğraf Baskısı</h4>
              <p className="text-xs text-stone-400">Canlı renkler, solmayan pigment boya</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-stone-800 p-3 text-amber-400">
              <Truck className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Hızlı & Güvenli Kargo</h4>
              <p className="text-xs text-stone-400">1.000 TL üzeri tüm Türkiye&apos;ye bedava</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-stone-800 p-3 text-amber-400">
              <Lock className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">256-Bit SSL Güvenli Ödeme</h4>
              <p className="text-xs text-stone-400">3D Secure ile korumalı alışveriş</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-stone-800 p-3 text-amber-400">
              <Shield className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">%100 Memnuniyet Sözü</h4>
              <p className="text-xs text-stone-400">Baskı hatasında koşulsuz telafi</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-600 text-white">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="text-base font-bold text-white tracking-tight">ARTISAN CRAFT & RUG</span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              Yapay zeka ve dijital baskı teknolojisini el işçiliği halı, kilim ve hediyelik objelerle buluşturan yeni nesil print-on-demand platformu.
            </p>
            <div className="pt-2 text-xs text-stone-400">
              <span className="block font-medium text-stone-300">11 Hopem Software Ltd. Şti.</span>
              <span className="block mt-0.5">E-posta: umutocgdr@gmail.com</span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-200">Koleksiyonlar</h3>
            <ul className="mt-3 space-y-2 text-xs text-stone-400">
              <li><Link href="/studio?product=rug" className="hover:text-white">Kişiye Özel Salon Halısı</Link></li>
              <li><Link href="/studio?product=mug" className="hover:text-white">Özel Tasarım Seramik Kupa</Link></li>
              <li><Link href="/studio?product=doormat" className="hover:text-white">Kapı Önü Paspası</Link></li>
              <li><Link href="/studio?product=canvas" className="hover:text-white">Kanvas Tablo Baskı</Link></li>
              <li><Link href="/studio?product=pillow" className="hover:text-white">Özel Baskılı Kırlent</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-200">Müşteri Hizmetleri</h3>
            <ul className="mt-3 space-y-2 text-xs text-stone-400">
              <li><Link href="/tracking" className="hover:text-white">Canlı Sipariş & Kargo Takibi</Link></li>
              <li><Link href="/studio" className="hover:text-white">Tasarım & Mockup Rehberi</Link></li>
              <li><Link href="/admin" className="hover:text-white">Üretici / Atölye Girişi</Link></li>
              <li><a href="mailto:umutocgdr@gmail.com" className="hover:text-white">Destek & Kurumsal İletişim</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-200">Yasal & Uyumluluk</h3>
            <ul className="mt-3 space-y-2 text-xs text-stone-400">
              <li><Link href="/legal/kvkk" className="hover:text-white">KVKK Aydınlatma Metni</Link></li>
              <li><Link href="/legal/privacy" className="hover:text-white">Gizlilik Politikası</Link></li>
              <li><Link href="/legal/sales-contract" className="hover:text-white">Mesafeli Satış Sözleşmesi</Link></li>
              <li><Link href="/legal/terms" className="hover:text-white">Kullanım Koşulları & İade Şartları</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-stone-800 pt-6 text-center text-xs text-stone-500">
          <p>© {new Date().getFullYear()} 11 Hopem Software Ltd. Şti. (11hopem). Tüm hakları saklıdır.</p>
          <p className="mt-1 text-[11px] text-stone-600">
            Kullanıcı tarafından yüklenen fotoğraflar yalnızca sipariş üretimi ve yüksek çözünürlüklü baskı süreci amacıyla güvenli olarak işlenir.
          </p>
        </div>
      </div>
    </footer>
  );
}
