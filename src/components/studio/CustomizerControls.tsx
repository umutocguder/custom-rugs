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
  RotateCw,
  Type,
  Sliders,
  Sparkles,
  RefreshCw,
  CheckCircle2,
  Image as ImageIcon,
} from 'lucide-react';
import type { CustomDesign } from '@/types';
import { logger } from '@/lib/logger';

interface CustomizerControlsProps {
  design: CustomDesign;
  onChange: (updated: Partial<CustomDesign>) => void;
}

const PRESET_ARTWORKS = [
  {
    name: 'Anatolian Geometric Rug',
    url: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=900&q=80',
  },
  {
    name: 'Modern Abstract Terra',
    url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=900&q=80',
  },
  {
    name: 'Botanical Leaf Garden',
    url: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=900&q=80',
  },
  {
    name: 'Marble Golden Waves',
    url: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=900&q=80',
  },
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

  const handleReset = () => {
    onChange({
      transform: { zoom: 1, rotate: 0, x: 0, y: 0 },
      filterPreset: 'normal',
      customText: '',
    });
  };

  return (
    <div className="space-y-6">
      {/* 1. PHOTO UPLOAD SECTION */}
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900">
            1. Fotoğraf / Görsel Yükle
          </h3>
          {design.imageUrl && (
            <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" /> 300 DPI Uyumlu
            </span>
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
          className="mt-3 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-stone-300 bg-stone-50/50 p-6 text-center transition hover:border-amber-700 hover:bg-amber-50/20"
        >
          <div className="rounded-full bg-amber-100 p-3 text-amber-900">
            <Upload className="h-5 w-5" />
          </div>
          <p className="mt-2 text-xs font-bold text-stone-800">
            Kendi Fotoğrafınızı veya Tasarımınızı Seçin
          </p>
          <p className="mt-0.5 text-[11px] text-stone-500">
            Bilgisayardan veya telefondan yükleyin (PNG, JPG, HEIC, max 50MB)
          </p>
        </div>

        {/* Preset Gallery for Instant Test */}
        <div className="mt-4">
          <p className="text-[11px] font-medium text-stone-600 mb-2 flex items-center gap-1">
            <Sparkles className="h-3 w-3 text-amber-700" />
            Veya hazır desenlerle anında deneyin:
          </p>
          <div className="grid grid-cols-4 gap-2">
            {PRESET_ARTWORKS.map((art) => (
              <button
                key={art.name}
                type="button"
                onClick={() => onChange({ imageUrl: art.url })}
                className={`group relative h-16 overflow-hidden rounded-xl border transition ${
                  design.imageUrl === art.url
                    ? 'border-amber-800 ring-2 ring-amber-800/20'
                    : 'border-stone-200 hover:border-stone-400'
                }`}
              >
                <img
                  src={art.url}
                  alt={art.name}
                  className="h-full w-full object-cover transition group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. SCALE, ROTATE & POSITION */}
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900">
            2. Boyutlandırma & Açı
          </h3>
          <button
            onClick={handleReset}
            className="flex items-center gap-1 text-[11px] text-stone-500 hover:text-stone-800"
          >
            <RefreshCw className="h-3 w-3" /> Sıfırla
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {/* Zoom */}
          <div>
            <div className="flex justify-between text-xs text-stone-700">
              <span className="flex items-center gap-1 font-medium">
                <ZoomIn className="h-3.5 w-3.5 text-stone-500" /> Yakınlaştırma (Zoom)
              </span>
              <span className="font-semibold">{Math.round(design.transform.zoom * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2.5"
              step="0.05"
              value={design.transform.zoom}
              onChange={(e) =>
                onChange({
                  transform: { ...design.transform, zoom: parseFloat(e.target.value) },
                })
              }
              className="mt-2 w-full accent-amber-800"
            />
          </div>

          {/* Rotate */}
          <div>
            <div className="flex justify-between text-xs text-stone-700">
              <span className="flex items-center gap-1 font-medium">
                <RotateCw className="h-3.5 w-3.5 text-stone-500" /> Döndürme
              </span>
              <span className="font-semibold">{design.transform.rotate}°</span>
            </div>
            <input
              type="range"
              min="-180"
              max="180"
              step="5"
              value={design.transform.rotate}
              onChange={(e) =>
                onChange({
                  transform: { ...design.transform, rotate: parseInt(e.target.value, 10) },
                })
              }
              className="mt-2 w-full accent-amber-800"
            />
          </div>
        </div>
      </div>

      {/* 3. TEXT & INSCRIPTION */}
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 flex items-center gap-1.5">
          <Type className="h-4 w-4 text-stone-600" />
          3. İsim veya Özel Yazı Ekle
        </h3>

        <div className="mt-3 space-y-3">
          <input
            type="text"
            placeholder="Örn: Öçgüder Ailesi 2026, Hoş Geldiniz..."
            value={design.customText || ''}
            onChange={(e) => onChange({ customText: e.target.value })}
            className="w-full rounded-xl border border-stone-300 px-3 py-2 text-xs focus:border-amber-800 focus:outline-none focus:ring-1 focus:ring-amber-800"
          />

          <div className="flex items-center gap-3">
            <span className="text-[11px] font-medium text-stone-600">Yazı Rengi:</span>
            {['#FFFFFF', '#000000', '#D4AF37', '#991B1B', '#1E3A8A'].map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => onChange({ textColor: color })}
                style={{ backgroundColor: color }}
                className={`h-5 w-5 rounded-full border border-stone-300 transition ${
                  design.textColor === color ? 'ring-2 ring-amber-800 ring-offset-2' : ''
                }`}
                aria-label={`Renk ${color}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 4. FILTER PRESETS */}
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 flex items-center gap-1.5">
          <Sliders className="h-4 w-4 text-stone-600" />
          4. Renk Filtresi
        </h3>

        <div className="mt-3 grid grid-cols-4 gap-2">
          {[
            { id: 'normal', label: 'Orijinal' },
            { id: 'grayscale', label: 'Siyah Beyaz' },
            { id: 'vintage', label: 'Vintage' },
            { id: 'vibrant', label: 'Canlı Renk' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => onChange({ filterPreset: f.id as CustomDesign['filterPreset'] })}
              className={`rounded-xl border py-2 text-center text-xs font-medium transition ${
                design.filterPreset === f.id
                  ? 'border-amber-800 bg-amber-50 font-bold text-amber-950'
                  : 'border-stone-200 text-stone-600 hover:bg-stone-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
