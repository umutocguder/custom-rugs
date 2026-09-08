/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

'use client';

import React, { useState, useRef } from 'react';
import type { CustomDesign, EdgeFinishOption, Product } from '@/types';
import {
  Camera,
  Upload,
  Move,
  ZoomIn,
  ZoomOut,
  RotateCw,
  RotateCcw,
  Sparkles,
  Download,
  Check,
  Layers,
  MessageCircle,
  HelpCircle,
} from 'lucide-react';

interface RoomCompositorProps {
  product: Product;
  design: CustomDesign;
  selectedEdgeFinish?: EdgeFinishOption;
  onOpenWhatsAppOrder: () => void;
}

const PRESET_ROOMS = [
  {
    id: 'room-desk',
    name: 'Ahşap Çalışma Masası',
    type: 'desk',
    url: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'room-floor',
    name: 'Modern Salon Parkesi',
    type: 'floor',
    url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'room-kitchen',
    name: 'Mutfak Mermer Tezgahı',
    type: 'kitchen',
    url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'room-entry',
    name: 'Antre & Kapı Girişi',
    type: 'entry',
    url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'room-wall',
    name: 'Galeri Salon Duvarı',
    type: 'wall',
    url: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=85',
  },
];

export default function RoomCompositor({
  product,
  design,
  selectedEdgeFinish,
  onOpenWhatsAppOrder,
}: RoomCompositorProps) {
  const [backgroundUrl, setBackgroundUrl] = useState<string>(PRESET_ROOMS[0].url);
  const [activePresetId, setActivePresetId] = useState<string>(PRESET_ROOMS[0].id);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1.0);
  const [rotation, setRotation] = useState(0);
  const [shadowLevel, setShadowLevel] = useState<'none' | 'soft' | 'deep'>('deep');
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [initialPos, setInitialPos] = useState({ x: 0, y: 0 });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const getFilterStyle = () => {
    switch (design.filterPreset) {
      case 'grayscale':
        return 'grayscale(100%) contrast(115%)';
      case 'vintage':
        return 'sepia(55%) contrast(95%) brightness(95%) saturate(120%)';
      case 'vibrant':
        return 'saturate(160%) contrast(110%) brightness(102%)';
      default:
        return 'none';
    }
  };

  const handleCustomRoomUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      if (typeof event.target?.result === 'string') {
        setBackgroundUrl(event.target.result);
        setActivePresetId('custom');
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button, input, select, textarea, a')) {
      return;
    }
    e.preventDefault();
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
    setInitialPos({ x: position.x, y: position.y });
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // Ignored
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const deltaX = e.clientX - dragStart.x;
    const deltaY = e.clientY - dragStart.y;
    setPosition({
      x: Math.round(initialPos.x + deltaX),
      y: Math.round(initialPos.y + deltaY),
    });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignored
    }
  };

  const getShadowStyle = () => {
    if (shadowLevel === 'none') return 'none';
    if (shadowLevel === 'soft') {
      return 'drop-shadow(0 15px 25px rgba(0,0,0,0.35)) drop-shadow(0 5px 10px rgba(0,0,0,0.2))';
    }
    return 'drop-shadow(0 25px 35px rgba(0,0,0,0.55)) drop-shadow(0 10px 15px rgba(0,0,0,0.35))';
  };

  const renderProductCutout = () => {
    const isMug = product.category === 'mug';
    const isRug = product.category === 'rug' || product.category === 'kilim';
    const isCanvas = product.category === 'canvas' || product.category === 'carpet_art';
    const isDoormat = product.category === 'doormat' || product.category === 'car_mat';
    const isPillow = product.category === 'pillow';

    if (isMug) {
      return (
        <div
          className="relative select-none"
          style={{
            width: '200px',
            height: '240px',
            filter: getShadowStyle(),
          }}
        >
          {/* Ceramic Handle on Left */}
          <div
            className="absolute top-10 -left-6 h-28 w-14 rounded-l-full border-[14px] border-[#ECE7E1] bg-transparent"
            style={{
              boxShadow: 'inset 2px 2px 5px rgba(0,0,0,0.2), -3px 5px 8px rgba(0,0,0,0.25)',
            }}
          />

          {/* Ceramic Cup Body */}
          <div
            className="relative h-full w-full overflow-hidden rounded-b-[40px] rounded-t-[10px] border border-[#d8d0c5] bg-[#F7F4EF]"
            style={{
              boxShadow: 'inset 0 -12px 20px rgba(0,0,0,0.15), inset 0 6px 12px rgba(255,255,255,0.8)',
            }}
          >
            {/* Top Rim Oval */}
            <div
              className="absolute -top-3 left-0 right-0 h-8 rounded-full border-2 border-[#ded7cd] bg-gradient-to-b from-[#fbf9f6] to-[#e7dfd5]"
              style={{
                boxShadow: 'inset 0 3px 6px rgba(0,0,0,0.2)',
              }}
            />

            {/* Cylinder Wrap Printed Graphic */}
            <div
              className="absolute inset-x-2 bottom-3 top-7 overflow-hidden rounded-b-[30px]"
              style={{
                background: '#ffffff',
              }}
            >
              {design.imageUrl && (
                <div
                  className="h-full w-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${design.imageUrl})`,
                    filter: getFilterStyle(),
                    transform: `scale(${design.transform.zoom}) rotate(${design.transform.rotate}deg) translate(${design.transform.x / 5}px, ${design.transform.y / 5}px)`,
                  }}
                />
              )}

              {/* Cylindrical Specular Glaze Reflection */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(0,0,0,0.3) 0%, rgba(255,255,255,0.6) 20%, rgba(255,255,255,0.05) 50%, rgba(0,0,0,0.25) 85%, rgba(0,0,0,0.45) 100%)',
                  mixBlendMode: 'overlay',
                }}
              />

              {/* Dedicated Text Overlay */}
              {design.customText && (
                <div className="absolute inset-x-2 bottom-4 text-center">
                  <span
                    className="inline-block rounded-md px-2 py-0.5 text-[11px] font-bold tracking-wider"
                    style={{
                      color: design.textColor || '#1c1917',
                      backgroundColor: 'rgba(255,255,255,0.85)',
                      textShadow: '0 1px 2px rgba(0,0,0,0.2)',
                    }}
                  >
                    {design.customText}
                  </span>
                </div>
              )}
            </div>

            {/* Base Bevel */}
            <div className="absolute inset-x-4 bottom-0 h-2 rounded-b-xl bg-[#d5ccc1] opacity-70" />
          </div>
        </div>
      );
    }

    if (isRug) {
      const hasFringes = selectedEdgeFinish?.id === 'edge-fringe';
      return (
        <div
          className="relative select-none"
          style={{
            width: '320px',
            height: '210px',
            filter: getShadowStyle(),
          }}
        >
          {/* Top Fringe */}
          {hasFringes && (
            <div className="flex h-3 w-full justify-between overflow-hidden px-1 opacity-90">
              {Array.from({ length: 40 }).map((_, i) => (
                <div key={i} className="h-full w-[2px] rounded-full bg-[#E5DCCB]" />
              ))}
            </div>
          )}

          {/* Rug Body */}
          <div
            className="relative h-full w-full overflow-hidden rounded-md border-2 border-[#cfc4b2] bg-[#f5f1e8]"
            style={{
              boxShadow: 'inset 0 0 10px rgba(0,0,0,0.15)',
            }}
          >
            {design.imageUrl && (
              <div
                className="h-full w-full bg-cover bg-center"
                style={{
                  backgroundImage: `url(${design.imageUrl})`,
                  filter: getFilterStyle(),
                  transform: `scale(${design.transform.zoom}) rotate(${design.transform.rotate}deg) translate(${design.transform.x / 4}px, ${design.transform.y / 4}px)`,
                }}
              />
            )}

            {/* Woven Grain Texture */}
            <div
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 4px)',
                mixBlendMode: 'multiply',
              }}
            />

            {/* Custom Dedication */}
            {design.customText && (
              <div className="absolute inset-x-4 bottom-3 text-center">
                <span
                  className="inline-block rounded-lg px-2.5 py-1 text-xs font-bold tracking-wide"
                  style={{
                    color: design.textColor || '#000',
                    backgroundColor: 'rgba(255,255,255,0.9)',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                  }}
                >
                  {design.customText}
                </span>
              </div>
            )}
          </div>

          {/* Bottom Fringe */}
          {hasFringes && (
            <div className="flex h-3 w-full justify-between overflow-hidden px-1 opacity-90">
              {Array.from({ length: 40 }).map((_, i) => (
                <div key={i} className="h-full w-[2px] rounded-full bg-[#E5DCCB]" />
              ))}
            </div>
          )}
        </div>
      );
    }

    if (isCanvas) {
      return (
        <div
          className="relative select-none"
          style={{
            width: '280px',
            height: '200px',
            filter: getShadowStyle(),
          }}
        >
          {/* Framed Canvas */}
          <div className="relative h-full w-full overflow-hidden rounded-sm border-[8px] border-[#291b12] bg-[#fbf9f6] shadow-xl">
            {/* Gilt Inner Rim for Halı Tablo */}
            <div className="absolute inset-0 border-4 border-[#c99a45] z-10 pointer-events-none" />

            {design.imageUrl && (
              <div
                className="h-full w-full bg-cover bg-center"
                style={{
                  backgroundImage: `url(${design.imageUrl})`,
                  filter: getFilterStyle(),
                  transform: `scale(${design.transform.zoom}) rotate(${design.transform.rotate}deg) translate(${design.transform.x / 4}px, ${design.transform.y / 4}px)`,
                }}
              />
            )}

            {/* Spot Light Overlay */}
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                background: 'radial-gradient(circle at 50% 30%, rgba(255,255,255,0.7) 0%, transparent 70%)',
              }}
            />

            {design.customText && (
              <div className="absolute inset-x-2 bottom-3 text-center z-20">
                <span
                  className="inline-block rounded px-2 py-0.5 text-xs font-bold"
                  style={{
                    color: design.textColor || '#fff',
                    backgroundColor: 'rgba(0,0,0,0.75)',
                  }}
                >
                  {design.customText}
                </span>
              </div>
            )}
          </div>
        </div>
      );
    }

    if (isPillow) {
      return (
        <div
          className="relative select-none"
          style={{
            width: '240px',
            height: '240px',
            filter: getShadowStyle(),
          }}
        >
          <div className="relative h-full w-full overflow-hidden rounded-[38px] border-4 border-[#dcd4c8] bg-[#f8f5ee]">
            {design.imageUrl && (
              <div
                className="h-full w-full bg-cover bg-center"
                style={{
                  backgroundImage: `url(${design.imageUrl})`,
                  filter: getFilterStyle(),
                  transform: `scale(${design.transform.zoom}) rotate(${design.transform.rotate}deg) translate(${design.transform.x / 4}px, ${design.transform.y / 4}px)`,
                }}
              />
            )}

            {/* Pillow Cushion Creases & Specular Soft Light */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(255,255,255,0.4) 0%, rgba(0,0,0,0.2) 80%, rgba(0,0,0,0.5) 100%)',
                mixBlendMode: 'overlay',
              }}
            />

            {design.customText && (
              <div className="absolute inset-x-2 bottom-5 text-center">
                <span
                  className="inline-block rounded-md px-2 py-1 text-xs font-bold"
                  style={{
                    color: design.textColor || '#000',
                    backgroundColor: 'rgba(255,255,255,0.85)',
                  }}
                >
                  {design.customText}
                </span>
              </div>
            )}
          </div>
        </div>
      );
    }

    // Default: Doormat or Car Mat
    return (
      <div
        className="relative select-none"
        style={{
          width: '300px',
          height: '200px',
          filter: getShadowStyle(),
        }}
      >
        <div className="relative h-full w-full overflow-hidden rounded-xl border-[10px] border-[#18181b] bg-[#e8dfce]">
          {design.imageUrl && (
            <div
              className="h-full w-full bg-cover bg-center"
              style={{
                backgroundImage: `url(${design.imageUrl})`,
                filter: getFilterStyle(),
                transform: `scale(${design.transform.zoom}) rotate(${design.transform.rotate}deg) translate(${design.transform.x / 4}px, ${design.transform.y / 4}px)`,
              }}
            />
          )}

          {/* Coir Bristle Texture */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'radial-gradient(#000 1px, transparent 1px)',
              backgroundSize: '4px 4px',
            }}
          />

          {design.customText && (
            <div className="absolute inset-x-2 bottom-3 text-center">
              <span
                className="inline-block rounded px-2 py-0.5 text-xs font-bold"
                style={{
                  color: design.textColor || '#111',
                  backgroundColor: 'rgba(255,255,255,0.9)',
                }}
              >
                {design.customText}
              </span>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* 1. ROOM / ENVIRONMENT PRESET SELECTOR & CUSTOM UPLOAD */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-2xl bg-white p-3 border border-stone-200 shadow-xs">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <span className="text-xs font-bold text-stone-500 uppercase tracking-wider shrink-0 flex items-center gap-1">
            <Camera className="h-3.5 w-3.5 text-amber-700" />
            <span>Mekân Seçin:</span>
          </span>
          {PRESET_ROOMS.map((preset) => {
            const isSelected = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setBackgroundUrl(preset.url);
                  setActivePresetId(preset.id);
                }}
                className={`shrink-0 rounded-xl px-2.5 py-1 text-xs font-semibold transition ${
                  isSelected
                    ? 'bg-[#001138] text-white shadow-xs'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {preset.name}
              </button>
            );
          })}
        </div>

        {/* Custom Photo Upload Button */}
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleCustomRoomUpload}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-xl bg-amber-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-amber-700 active:scale-95"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Kendi Odanı / Masanı Yükle</span>
          </button>
        </div>
      </div>

      {/* 2. INTERACTIVE PHOTO COMPOSITOR VIEWPORT */}
      <div
        ref={containerRef}
        style={{ touchAction: 'none' }}
        className={`relative h-[480px] w-full overflow-hidden rounded-3xl border-2 border-stone-300 shadow-inner select-none bg-stone-900 ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* Background Room Photo */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-300 pointer-events-none"
          style={{
            backgroundImage: `url(${backgroundUrl})`,
            filter: 'brightness(0.96) contrast(1.02)',
          }}
        />

        {/* Room Ambient Vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

        {/* Floating Product Cutout Overlay with Transform */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none"
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${scale}) rotate(${rotation}deg)`,
            transition: isDragging ? 'none' : 'transform 0.15s ease-out',
          }}
        >
          {renderProductCutout()}
        </div>

        {/* Pointer Hint Badge */}
        <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
          <Move className="h-3.5 w-3.5 text-amber-400" />
          <span>Eşyayı parmağınızla masaya/zemine serbestçe sürükleyin</span>
        </div>

        {/* Floating Mini Action Toolbar */}
        <div
          onPointerDown={(e) => e.stopPropagation()}
          className="absolute right-3 top-3 flex flex-col gap-1.5 rounded-2xl bg-white/90 p-1.5 shadow-lg backdrop-blur-md z-10"
        >
          <button
            type="button"
            title="Boyut Büyüt"
            onClick={() => setScale((s) => Math.min(2.2, s + 0.1))}
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-stone-100 text-stone-700 hover:bg-stone-200 transition"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          <button
            type="button"
            title="Boyut Küçült"
            onClick={() => setScale((s) => Math.max(0.4, s - 0.1))}
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-stone-100 text-stone-700 hover:bg-stone-200 transition"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <button
            type="button"
            title="Açıyı Döndür"
            onClick={() => setRotation((r) => (r + 15) % 360)}
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-stone-100 text-stone-700 hover:bg-stone-200 transition"
          >
            <RotateCw className="h-4 w-4" />
          </button>
          <button
            type="button"
            title="Konumu Sıfırla"
            onClick={() => {
              setPosition({ x: 0, y: 0 });
              setScale(1.0);
              setRotation(0);
            }}
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-stone-100 text-stone-700 hover:bg-stone-200 transition"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>

        {/* Bottom Bar: Scale & Shadow Slider Controls */}
        <div
          onPointerDown={(e) => e.stopPropagation()}
          className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-stone-900/85 px-4 py-2.5 text-white backdrop-blur-md z-10"
        >
          {/* Scale Control */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-stone-300">Boyut:</span>
            <input
              type="range"
              min="0.4"
              max="2.2"
              step="0.05"
              value={scale}
              onChange={(e) => setScale(parseFloat(e.target.value))}
              className="h-1.5 w-24 sm:w-32 accent-amber-500 cursor-pointer"
            />
            <span className="text-[11px] font-mono text-amber-300 font-bold">
              %{Math.round(scale * 100)}
            </span>
          </div>

          {/* Rotation Control */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-stone-300">Açı:</span>
            <input
              type="range"
              min="-45"
              max="45"
              step="5"
              value={rotation}
              onChange={(e) => setRotation(parseInt(e.target.value, 10))}
              className="h-1.5 w-20 sm:w-28 accent-amber-500 cursor-pointer"
            />
            <span className="text-[11px] font-mono text-amber-300 font-bold">{rotation}°</span>
          </div>

          {/* Shadow Level */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-stone-300">Gölge:</span>
            {(['none', 'soft', 'deep'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setShadowLevel(lvl)}
                className={`rounded-lg px-2 py-0.5 text-[10px] font-bold uppercase transition ${
                  shadowLevel === lvl
                    ? 'bg-amber-500 text-stone-950 font-black'
                    : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                }`}
              >
                {lvl === 'none' ? 'Yok' : lvl === 'soft' ? 'Yumuşak' : 'Doğal'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3. BOTTOM ACTIONS: DOWNLOAD MOCKUP & ORDER WITH ROOM PHOTO */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl bg-amber-50/80 p-4 border border-amber-200">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#001138] text-white">
            <Sparkles className="h-5 w-5 text-amber-300" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-stone-900">
              Mekân Uyumu Onaylandı mı?
            </h4>
            <p className="text-[11px] text-stone-600">
              Tasarladığınız {product.name} ürününün odanızda veya masanızda nasıl durduğunu gördünüz.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenWhatsAppOrder}
          className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-emerald-700 active:scale-95"
        >
          <MessageCircle className="h-4 w-4 fill-white" />
          <span>Bu Görünümle WhatsApp Siparişi Ver</span>
        </button>
      </div>
    </div>
  );
}
