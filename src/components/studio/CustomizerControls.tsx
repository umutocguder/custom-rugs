/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

'use client';

import React, { useRef } from 'react';
import {
  Upload,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Type,
  Sliders,
  Sparkles,
  RefreshCw,
  CheckCircle2,
  Image as ImageIcon,
  AlignCenter,
  Maximize2,
  Trash2,
} from 'lucide-react';
import type { CustomDesign } from '@/types';
import { logger } from '@/lib/logger';

interface CustomizerControlsProps {
  design: CustomDesign;
  onChange: (updated: Partial<CustomDesign>) => void;
}

const PRESET_ARTWORKS = [
  {
    name: 'Anadolu Kilimi',
    category: 'Geleneksel',
    url: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1200&q=85',
  },
  {
    name: 'Modern Soyut Terra',
    category: 'Minimalist',
    url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=85',
  },
  {
    name: 'Botanik Bahçe',
    category: 'Doğa',
    url: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=85',
  },
  {
    name: 'Mermer Altın Dalga',
    category: 'Lüks',
    url: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1200&q=85',
  },
];

const COLOR_SWATCHES = [
  { name: 'Kar Beyazı', hex: '#FFFFFF' },
  { name: 'Kömür Siyahı', hex: '#111111' },
  { name: 'Altın Varak', hex: '#D4AF37' },
  { name: 'Kiremit Terracotta', hex: '#C85A32' },
  { name: 'Derin Lacivert', hex: '#1E3A8A' },
  { name: 'Zümrüt Yeşili', hex: '#064E3B' },
];

export default function CustomizerControls({ design, onChange }: CustomizerControlsProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Lütfen geçerli bir görsel dosyası (JPG, PNG, WebP) yükleyin.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      onChange({
        imageUrl: dataUrl,
        transform: { zoom: 1, rotate: 0, x: 0, y: 0 },
      });
      logger.info('IMAGE_UPLOAD_SUCCESS', `User loaded custom image: ${file.name}`, {
        metadata: { fileName: file.name, fileSize: file.size, fileType: file.type },
      });
    };
    reader.readAsDataURL(file);
  };

  const handleClearImage = () => {
    onChange({
      imageUrl: '',
      transform: { zoom: 1, rotate: 0, x: 0, y: 0 },
      customText: '',
    });
  };

  const handleCenter = () => {
    onChange({
      transform: {
        ...design.transform,
        x: 0,
        y: 0,
      },
    });
  };

  const handleFit = () => {
    onChange({
      transform: {
        zoom: 0.9,
        rotate: 0,
        x: 0,
        y: 0,
      },
    });
  };

  const handleFill = () => {
    onChange({
      transform: {
        zoom: 1.4,
        rotate: 0,
        x: 0,
        y: 0,
      },
    });
  };

  return (
    <div className="space-y-5">
      {/* 1. PHOTO UPLOAD SECTION */}
      <div className="rounded-3xl border border-stone-200/90 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-widest text-stone-900 flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-stone-900 text-[10px] text-white">
              1
            </span>
            <span>Fotoğraf & Desen Yükleme</span>
          </h3>
          {design.imageUrl && (
            <button
              type="button"
              onClick={handleClearImage}
              className="flex items-center gap-1 text-[11px] font-semibold text-rose-600 hover:text-rose-700"
            >
              <Trash2 className="h-3.5 w-3.5" /> Görseli Kaldır
            </button>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          className="hidden"
        />

        <div
          onClick={() => fileInputRef.current?.click()}
          className="mt-4 group relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-stone-300 bg-stone-50/50 p-6 text-center transition hover:border-amber-700 hover:bg-amber-50/30"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-900 transition group-hover:scale-110 shadow-sm">
            <Upload className="h-6 w-6" />
          </div>
          <p className="mt-3 text-xs font-bold text-stone-900">
            Fotoğrafınızı Yüklemek İçin Tıklayın veya Sürükleyin
          </p>
          <p className="mt-1 text-[11px] text-stone-500">
            Telefonunuzdan veya bilgisayarınızdan PNG, JPG, HEIC (Max 50MB)
          </p>
          <div className="mt-3 flex items-center gap-2 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>300 DPI Yüksek Çözünürlüklü Baskı Garantisi</span>
          </div>
        </div>

        {/* Preset Gallery for Instant Testing */}
        <div className="mt-5 border-t border-stone-100 pt-4">
          <p className="text-[11px] font-semibold text-stone-700 mb-2.5 flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
            Veya hazır desenlerle hemen canlı önizleyin:
          </p>
          <div className="grid grid-cols-4 gap-2.5">
            {PRESET_ARTWORKS.map((art) => {
              const isSelected = design.imageUrl === art.url;
              return (
                <button
                  key={art.name}
                  type="button"
                  onClick={() => onChange({ imageUrl: art.url })}
                  className={`group relative h-20 overflow-hidden rounded-2xl border transition-all ${
                    isSelected
                      ? 'border-amber-700 ring-2 ring-amber-700/30 shadow-md scale-102'
                      : 'border-stone-200 hover:border-stone-400 opacity-80 hover:opacity-100'
                  }`}
                >
                  <img
                    src={art.url}
                    alt={art.name}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-stone-950/70 py-1 text-center text-[9px] font-medium text-white backdrop-blur-xs truncate px-1">
                    {art.name}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. SCALE, ROTATE & POSITION */}
      <div className="rounded-3xl border border-stone-200/90 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-widest text-stone-900 flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-stone-900 text-[10px] text-white">
              2
            </span>
            <span>Boyut, Açı & Hizalama</span>
          </h3>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleCenter}
              className="rounded-lg bg-stone-100 px-2 py-1 text-[10px] font-semibold text-stone-700 hover:bg-stone-200 transition flex items-center gap-1"
            >
              <AlignCenter className="h-3 w-3" /> Ortala
            </button>
            <button
              type="button"
              onClick={handleFill}
              className="rounded-lg bg-stone-100 px-2 py-1 text-[10px] font-semibold text-stone-700 hover:bg-stone-200 transition"
            >
              Doldur
            </button>
            <button
              type="button"
              onClick={handleFit}
              className="rounded-lg bg-stone-100 px-2 py-1 text-[10px] font-semibold text-stone-700 hover:bg-stone-200 transition"
            >
              Sığdır
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {/* Zoom Slider */}
          <div>
            <div className="flex items-center justify-between text-xs text-stone-700">
              <span className="flex items-center gap-1.5 font-medium">
                <ZoomIn className="h-3.5 w-3.5 text-stone-500" />
                <span>Yakınlaştırma (Ölçek)</span>
              </span>
              <span className="font-mono text-xs font-bold text-stone-900 bg-stone-100 px-2 py-0.5 rounded-md">
                %{Math.round(design.transform.zoom * 100)}
              </span>
            </div>
            <div className="mt-2 flex items-center gap-3">
              <input
                type="range"
                min="0.5"
                max="2.5"
                step="0.02"
                value={design.transform.zoom}
                onChange={(e) =>
                  onChange({
                    transform: { ...design.transform, zoom: parseFloat(e.target.value) },
                  })
                }
                className="w-full accent-amber-800 cursor-pointer"
              />
            </div>
          </div>

          {/* Rotate Slider */}
          <div>
            <div className="flex items-center justify-between text-xs text-stone-700">
              <span className="flex items-center gap-1.5 font-medium">
                <RotateCw className="h-3.5 w-3.5 text-stone-500" />
                <span>Döndürme Açısı</span>
              </span>
              <span className="font-mono text-xs font-bold text-stone-900 bg-stone-100 px-2 py-0.5 rounded-md">
                {design.transform.rotate}°
              </span>
            </div>
            <div className="mt-2 flex items-center gap-3">
              <input
                type="range"
                min="0"
                max="360"
                step="1"
                value={design.transform.rotate}
                onChange={(e) =>
                  onChange({
                    transform: { ...design.transform, rotate: parseInt(e.target.value, 10) },
                  })
                }
                className="w-full accent-amber-800 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3. TEXT & INSCRIPTION */}
      <div className="rounded-3xl border border-stone-200/90 bg-white p-6 shadow-sm">
        <h3 className="text-xs font-bold uppercase tracking-widest text-stone-900 flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-stone-900 text-[10px] text-white">
            3
          </span>
          <span>İsim, Aile Adı veya Özel Mesaj</span>
        </h3>

        <div className="mt-4 space-y-3.5">
          <div>
            <input
              type="text"
              placeholder="Örn: Öçgüder Ailesi 2026, Home Sweet Home..."
              value={design.customText || ''}
              onChange={(e) => onChange({ customText: e.target.value })}
              className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs text-stone-900 placeholder:text-stone-400 focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800 transition"
            />
          </div>

          <div>
            <span className="block text-[11px] font-semibold text-stone-600 mb-2">
              Yazı Rengi:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {COLOR_SWATCHES.map((swatch) => {
                const isSelected = design.textColor === swatch.hex || (!design.textColor && swatch.hex === '#FFFFFF');
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    onClick={() => onChange({ textColor: swatch.hex })}
                    className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-[11px] font-medium transition ${
                      isSelected
                        ? 'border-amber-700 bg-amber-50/50 text-stone-900 ring-1 ring-amber-700'
                        : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-stone-300 shadow-xs"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span>{swatch.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 4. FILTER PRESETS */}
      <div className="rounded-3xl border border-stone-200/90 bg-white p-6 shadow-sm">
        <h3 className="text-xs font-bold uppercase tracking-widest text-stone-900 flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-stone-900 text-[10px] text-white">
            4
          </span>
          <span>Fotoğraf Renk Tonu & Filtresi</span>
        </h3>

        <div className="mt-4 grid grid-cols-4 gap-2">
          {[
            { id: 'normal', label: 'Doğal', desc: 'Orijinal Renk' },
            { id: 'grayscale', label: 'B&W', desc: 'Siyah Beyaz' },
            { id: 'vintage', label: 'Vintage', desc: 'Sıcak Sepya' },
            { id: 'vibrant', label: 'Canlı', desc: 'Yüksek Kontrast' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => onChange({ filterPreset: f.id as CustomDesign['filterPreset'] })}
              className={`flex flex-col items-center justify-center rounded-2xl border p-2.5 text-center transition ${
                design.filterPreset === f.id
                  ? 'border-amber-800 bg-amber-50/80 font-bold text-amber-950 shadow-sm ring-1 ring-amber-800'
                  : 'border-stone-200 text-stone-600 hover:bg-stone-50'
              }`}
            >
              <span className="text-xs font-bold">{f.label}</span>
              <span className="text-[10px] text-stone-500">{f.desc}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
