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
    const isPillow = product.category === 'pillow';

    // Exact geometric scale ratio between room compositor cutouts and studio canvas
    const SCALE_RATIO = 0.75;
    const scaledX = Math.round(design.transform.x * SCALE_RATIO);
    const scaledY = Math.round(design.transform.y * SCALE_RATIO);

    // CSS transform order matches ProductPreviewCanvas exactly: translate -> scale -> rotate
    const roomImageTransformStyle: React.CSSProperties = {
      transform: `translate(${scaledX}px, ${scaledY}px) scale(${design.transform.zoom}) rotate(${design.transform.rotate}deg)`,
      transformOrigin: 'center center',
      filter: getFilterStyle(),
    };

    if (isMug) {
      return (
        <div
          className="relative select-none"
          style={{
            filter: getShadowStyle(),
          }}
        >
          <div className="relative flex items-center">
            {/* Ceramic Mug Body (scaled from 230x310) */}
            <div className="relative h-[232px] w-[172px] overflow-hidden rounded-[21px] border-[3px] border-[#F0EBE5] bg-white shadow-[0_15px_30px_-8px_rgba(0,0,0,0.25)]">
              {/* Top Rim Ellipse */}
              <div className="absolute -top-2 left-0 right-0 h-6 rounded-[100%] border border-stone-200 bg-[#E8E2DA] shadow-inner z-20">
                <div className="mx-auto mt-0.5 h-3.5 w-[86%] rounded-[100%] bg-[#3D2C22]/85 shadow-inner" />
              </div>

              {/* Wrapped Image */}
              {design.imageUrl && (
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden pt-3">
                  <img
                    src={design.imageUrl}
                    alt={product.name}
                    style={roomImageTransformStyle}
                    className="h-full w-full object-cover select-none pointer-events-none"
                    draggable={false}
                  />
                </div>
              )}

              {/* Realistic Ceramic Specular Reflections */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/30 z-10" />
              <div className="pointer-events-none absolute left-3 top-0 bottom-0 w-4 bg-gradient-to-r from-white/60 to-transparent blur-[1px] z-10" />
              <div className="pointer-events-none absolute right-3 top-0 bottom-0 w-6 bg-black/15 z-10" />

              {/* Text Overlay */}
              {design.customText && (
                <div
                  className="pointer-events-none absolute bottom-7 left-0 right-0 text-center px-3 z-10"
                  style={{
                    color: design.textColor || '#FFFFFF',
                    textShadow: '0 2px 6px rgba(0,0,0,0.85)',
                  }}
                >
                  <p className="text-xs font-bold tracking-wide drop-shadow-md">
                    {design.customText}
                  </p>
                </div>
              )}
            </div>

            {/* Ergonomic Ceramic Handle on Right */}
            <div className="relative -ml-2 h-[135px] w-[56px] rounded-r-[38px] border-[16px] border-[#F0EBE5] shadow-[4px_8px_15px_rgba(0,0,0,0.18)] -z-0">
              <div className="absolute inset-0 rounded-r-[26px] border-r-2 border-t-2 border-white/60" />
            </div>
          </div>
        </div>
      );
    }

    if (isRug) {
      const hasFringes = selectedEdgeFinish?.id === 'edge-fringe';
      return (
        <div
          className="relative select-none flex flex-col items-center"
          style={{
            filter: getShadowStyle(),
          }}
        >
          {/* Top Fringe */}
          {hasFringes && (
            <div className="flex h-3.5 w-[262px] justify-between overflow-hidden opacity-90 transition-all">
              {Array.from({ length: 48 }).map((_, i) => (
                <div
                  key={i}
                  className="h-full w-[2px] bg-[#EBE5DA] shadow-[0_1px_1px_rgba(0,0,0,0.15)] origin-top"
                  style={{ transform: `rotate(${(i % 5 - 2) * 3}deg)` }}
                />
              ))}
            </div>
          )}

          {/* Main Rug Body (scaled 0.75x from 340x430) */}
          <div
            className={`relative h-[323px] w-[255px] overflow-hidden rounded-md bg-[#2B2724] shadow-[0_20px_40px_-10px_rgba(43,39,36,0.45)] ${
              hasFringes ? 'border-y border-stone-400/80' : 'border-3 border-[#5E4838]'
            }`}
          >
            {design.imageUrl && (
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                <img
                  src={design.imageUrl}
                  alt={product.name}
                  style={roomImageTransformStyle}
                  className="h-full w-full object-cover select-none pointer-events-none"
                  draggable={false}
                />
              </div>
            )}

            {/* Realistic Woven Texture Grain Overlay */}
            <div
              className="pointer-events-none absolute inset-0 opacity-30 mix-blend-multiply"
              style={{
                backgroundImage: `radial-gradient(#1a1a1a 0.75px, transparent 0.75px), radial-gradient(#1a1a1a 0.75px, #fbf7ee 0.75px)`,
                backgroundSize: '4px 4px',
                backgroundPosition: '0 0, 2px 2px',
              }}
            />

            {/* Ambient Shadow Vignette */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/25 via-transparent to-white/10" />

            {/* Text Overlay */}
            {design.customText && (
              <div
                className="pointer-events-none absolute bottom-6 left-0 right-0 text-center px-3"
                style={{
                  color: design.textColor || '#FFFFFF',
                  textShadow: '0 2px 8px rgba(0,0,0,0.85)',
                }}
              >
                <p className="text-sm font-bold tracking-wide font-serif drop-shadow-md">
                  {design.customText}
                </p>
              </div>
            )}
          </div>

          {/* Bottom Fringe */}
          {hasFringes && (
            <div className="flex h-3.5 w-[262px] justify-between overflow-hidden opacity-90 transition-all">
              {Array.from({ length: 48 }).map((_, i) => (
                <div
                  key={i}
                  className="h-full w-[2px] bg-[#EBE5DA] shadow-[0_1px_1px_rgba(0,0,0,0.15)] origin-bottom"
                  style={{ transform: `rotate(${(i % 5 - 2) * -3}deg)` }}
                />
              ))}
            </div>
          )}
        </div>
      );
    }

    if (isCanvas) {
      const isCarpetArt = product.category === 'carpet_art';
      return (
        <div
          className="relative select-none"
          style={{
            filter: getShadowStyle(),
          }}
        >
          {/* Framed Canvas (scaled 0.75x from 320x420) */}
          <div className="relative h-[315px] w-[240px] overflow-hidden rounded-sm bg-white shadow-[14px_18px_35px_rgba(0,0,0,0.22)] border-r-6 border-b-6 border-[#3A332C]/30">
            {/* Gilt Inner Rim for Halı Tablo */}
            {isCarpetArt && (
              <div className="absolute inset-0 border-3 border-[#c99a45] z-10 pointer-events-none" />
            )}

            {design.imageUrl && (
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                <img
                  src={design.imageUrl}
                  alt={product.name}
                  style={roomImageTransformStyle}
                  className="h-full w-full object-cover select-none pointer-events-none"
                  draggable={false}
                />
              </div>
            )}

            {/* Canvas Texture Overlay */}
            <div
              className="pointer-events-none absolute inset-0 opacity-25 mix-blend-overlay"
              style={{
                backgroundImage: `radial-gradient(#222 1px, transparent 1px)`,
                backgroundSize: '3px 3px',
              }}
            />

            {/* Text Overlay */}
            {design.customText && (
              <div
                className="pointer-events-none absolute bottom-6 left-0 right-0 text-center px-3 z-10"
                style={{
                  color: design.textColor || '#FFFFFF',
                  textShadow: '0 2px 6px rgba(0,0,0,0.85)',
                }}
              >
                <p className="text-xs font-bold tracking-wide font-serif">
                  {design.customText}
                </p>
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
            filter: getShadowStyle(),
          }}
        >
          {/* Plush Pillow Body (scaled 0.75x from 360x360) */}
          <div className="relative h-[270px] w-[270px] overflow-hidden rounded-[39px] bg-white shadow-[0_20px_40px_-10px_rgba(0,0,0,0.3)] border-3 border-stone-200">
            {design.imageUrl && (
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                <img
                  src={design.imageUrl}
                  alt={product.name}
                  style={roomImageTransformStyle}
                  className="h-full w-full object-cover select-none pointer-events-none"
                  draggable={false}
                />
              </div>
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

            {/* Text Overlay */}
            {design.customText && (
              <div
                className="pointer-events-none absolute bottom-6 left-0 right-0 text-center px-3 z-10"
                style={{
                  color: design.textColor || '#FFFFFF',
                  textShadow: '0 2px 6px rgba(0,0,0,0.85)',
                }}
              >
                <p className="text-xs font-bold tracking-wide font-serif">
                  {design.customText}
                </p>
              </div>
            )}
          </div>
        </div>
      );
    }

    // Default: Doormat or Car Mat (scaled 0.75x from 440x300)
    return (
      <div
        className="relative select-none"
        style={{
          filter: getShadowStyle(),
        }}
      >
        <div className="relative h-[225px] w-[330px] overflow-hidden rounded-xl border-[12px] border-[#1C1A18] bg-[#C49E72] shadow-[0_16px_35px_rgba(0,0,0,0.35)]">
          {/* Rubber Stud Pattern Around Rim */}
          <div className="absolute inset-0 border border-stone-800 pointer-events-none z-20" />

          {design.imageUrl && (
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
              <img
                src={design.imageUrl}
                alt={product.name}
                style={roomImageTransformStyle}
                className="h-full w-full object-cover select-none pointer-events-none"
                draggable={false}
              />
            </div>
          )}

          {/* Coir Bristle Texture */}
          <div
            className="pointer-events-none absolute inset-0 opacity-35 mix-blend-multiply"
            style={{
              backgroundImage: `repeating-linear-gradient(45deg, #2b1d12 0, #2b1d12 1.5px, transparent 0, transparent 4px)`,
            }}
          />

          {/* Text Overlay */}
          {design.customText && (
            <div
              className="pointer-events-none absolute bottom-4 left-0 right-0 text-center px-3 z-10"
              style={{
                color: design.textColor || '#FFFFFF',
                textShadow: '0 2px 6px rgba(0,0,0,0.9)',
              }}
            >
              <p className="text-sm font-bold tracking-wide font-serif drop-shadow-md">
                {design.customText}
              </p>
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
                    ? 'bg-[#d91015] text-white shadow-xs'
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
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 rounded-2xl bg-red-50/70 p-4 sm:p-5 border border-red-200 min-w-0">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#d91015] text-white shadow-xs">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-xs sm:text-sm font-bold text-stone-900 truncate">
              Mekân Uyumu Onaylandı mı?
            </h4>
            <p className="text-[11px] text-stone-600 line-clamp-2 sm:line-clamp-1">
              Tasarladığınız {product.name} ürününün odanızda nasıl durduğunu gördünüz.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenWhatsAppOrder}
          className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#4dc247] px-4 sm:px-5 py-3 text-xs font-bold text-white shadow-md transition hover:bg-[#3cb036] active:scale-95 shrink-0"
        >
          <MessageCircle className="h-4 w-4 fill-white shrink-0" />
          <span>WhatsApp ile Sipariş Ver</span>
        </button>
      </div>
    </div>
  );
}
