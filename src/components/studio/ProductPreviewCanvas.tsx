/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

'use client';

import React, { useRef, useState, useCallback } from 'react';
import type { CustomDesign, EdgeFinishOption, Product } from '@/types';
import {
  Sparkles,
  Move,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Maximize,
  Grid3X3,
  RotateCcw,
} from 'lucide-react';

interface ProductPreviewCanvasProps {
  product: Product;
  design: CustomDesign;
  selectedEdgeFinish?: EdgeFinishOption;
  onUpdateTransform?: (newTransform: CustomDesign['transform']) => void;
}

export default function ProductPreviewCanvas({
  product,
  design,
  selectedEdgeFinish,
  onUpdateTransform,
}: ProductPreviewCanvasProps) {
  const [showSafeGuide, setShowSafeGuide] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [initialTransform, setInitialTransform] = useState({ x: 0, y: 0 });
  const viewportRef = useRef<HTMLDivElement>(null);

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

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!onUpdateTransform) return;
    if ((e.target as HTMLElement).closest('button, input, select, a')) return;
    e.preventDefault();
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
    setInitialTransform({ x: design.transform.x, y: design.transform.y });
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // Ignored
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !onUpdateTransform) return;
    e.preventDefault();
    const deltaX = e.clientX - dragStart.x;
    const deltaY = e.clientY - dragStart.y;
    onUpdateTransform({
      ...design.transform,
      x: Math.round(initialTransform.x + deltaX),
      y: Math.round(initialTransform.y + deltaY),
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

  const handleWheelZoom = useCallback(
    (e: React.WheelEvent) => {
      if (!onUpdateTransform) return;
      e.preventDefault();
      const zoomStep = e.deltaY < 0 ? 0.05 : -0.05;
      const newZoom = Math.min(Math.max(0.5, design.transform.zoom + zoomStep), 2.8);
      onUpdateTransform({
        ...design.transform,
        zoom: parseFloat(newZoom.toFixed(2)),
      });
    },
    [design.transform, onUpdateTransform]
  );

  const handleQuickZoom = (step: number) => {
    if (!onUpdateTransform) return;
    const newZoom = Math.min(Math.max(0.5, design.transform.zoom + step), 2.8);
    onUpdateTransform({
      ...design.transform,
      zoom: parseFloat(newZoom.toFixed(2)),
    });
  };

  const handleQuickRotate = () => {
    if (!onUpdateTransform) return;
    const nextRotate = (design.transform.rotate + 90) % 360;
    onUpdateTransform({
      ...design.transform,
      rotate: nextRotate,
    });
  };

  const handleResetPosition = () => {
    if (!onUpdateTransform) return;
    onUpdateTransform({
      ...design.transform,
      x: 0,
      y: 0,
      zoom: 1,
      rotate: 0,
    });
  };

  const isFringed = selectedEdgeFinish?.id === 'edge-fringe';

  const imageTransformStyle: React.CSSProperties = {
    transform: `translate(${design.transform.x}px, ${design.transform.y}px) scale(${design.transform.zoom}) rotate(${design.transform.rotate}deg)`,
    transformOrigin: 'center center',
    filter: getFilterStyle(),
    transition: isDragging ? 'none' : 'filter 0.2s ease, transform 0.1s ease-out',
  };

  return (
    <div className="relative flex min-h-[520px] w-full flex-col items-center justify-center overflow-hidden rounded-[32px] border border-stone-200/80 bg-gradient-to-b from-[#F5EFEB] via-[#FAF7F2] to-[#EBE3DC] p-6 shadow-xl lg:min-h-[620px]">
      {/* Studio Lighting Background Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.9),transparent_70%)]" />

      {/* Top Header Floating Badges */}
      <div className="absolute left-5 top-5 z-20 flex items-center gap-2">
        <div className="flex items-center gap-2 rounded-full border border-stone-300/80 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-stone-800 shadow-sm backdrop-blur-md">
          <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>{product.name}</span>
        </div>
        <button
          type="button"
          onClick={() => setShowSafeGuide(!showSafeGuide)}
          className={`flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition backdrop-blur-md ${
            showSafeGuide
              ? 'border-amber-600 bg-amber-50 text-amber-900 shadow-sm'
              : 'border-stone-300/80 bg-white/80 text-stone-600 hover:bg-white'
          }`}
          title="Baskı güvenli alan kılavuzunu aç/kapat"
        >
          <Grid3X3 className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Güvenli Alan</span>
        </button>
      </div>

      {/* Floating Canvas Quick Controls Toolbar */}
      <div className="absolute right-5 top-5 z-20 flex items-center gap-1 rounded-2xl border border-stone-300/80 bg-white/95 p-1.5 shadow-md backdrop-blur-md">
        <button
          type="button"
          onClick={() => handleQuickZoom(0.1)}
          className="rounded-xl p-2 text-stone-700 hover:bg-stone-100 transition"
          title="Yakınlaştır (+10%)"
        >
          <ZoomIn className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => handleQuickZoom(-0.1)}
          className="rounded-xl p-2 text-stone-700 hover:bg-stone-100 transition"
          title="Uzaklaştır (-10%)"
        >
          <ZoomOut className="h-4 w-4" />
        </button>
        <div className="h-4 w-[1px] bg-stone-200" />
        <button
          type="button"
          onClick={handleQuickRotate}
          className="rounded-xl p-2 text-stone-700 hover:bg-stone-100 transition"
          title="90° Döndür"
        >
          <RotateCw className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={handleResetPosition}
          className="rounded-xl p-2 text-stone-700 hover:bg-stone-100 transition"
          title="Ortala ve Sıfırla"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      {/* PRODUCT STAGING DISPLAY */}
      <div
        ref={viewportRef}
        onWheel={handleWheelZoom}
        className="relative z-10 my-auto flex w-full items-center justify-center py-8 select-none"
      >
        {/* 1. RUG & KILIM MOCKUP */}
        {(product.category === 'rug' || product.category === 'kilim') && (
          <div className="relative flex flex-col items-center">
            {/* Parquet Floor Base Setting */}
            <div className="absolute -inset-10 -z-10 rounded-3xl opacity-20 [background-image:repeating-linear-gradient(45deg,#8C6D4F_0,#8C6D4F_12px,#78593C_12px,#78593C_24px)] blur-[0.5px]" />

            {/* Top Fringes */}
            {isFringed && (
              <div className="flex h-5 w-[280px] sm:w-[350px] justify-between overflow-hidden opacity-90 transition-all">
                {Array.from({ length: 64 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-full w-[2px] bg-[#EBE5DA] shadow-[0_1px_1px_rgba(0,0,0,0.15)] origin-top"
                    style={{ transform: `rotate(${(i % 5 - 2) * 3}deg)` }}
                  />
                ))}
              </div>
            )}

            {/* Main Rug Body */}
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              style={{ touchAction: 'none' }}
              className={`group relative h-[340px] w-[270px] sm:h-[430px] sm:w-[340px] overflow-hidden rounded-md bg-[#2B2724] shadow-[0_25px_50px_-12px_rgba(43,39,36,0.45)] transition-all ${
                isDragging ? 'cursor-grabbing ring-2 ring-amber-600' : 'cursor-grab'
              } ${isFringed ? 'border-y border-stone-400/80' : 'border-4 border-[#5E4838]'}`}
            >
              {design.imageUrl ? (
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                  <img
                    src={design.imageUrl}
                    alt="Custom Rug Print"
                    style={imageTransformStyle}
                    className="h-full w-full object-cover select-none pointer-events-none"
                    draggable={false}
                  />
                </div>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-stone-300">
                  <Sparkles className="h-10 w-10 text-amber-400 mb-2 animate-bounce" />
                  <p className="text-sm font-bold text-white font-serif">Fotoğrafınızı Buraya Yükleyin</p>
                  <p className="text-xs text-stone-300 mt-1">Önizleme anında halı lif dokusuna uyarlanacaktır.</p>
                </div>
              )}

              {/* Text Overlay */}
              {design.customText && (
                <div
                  className="pointer-events-none absolute bottom-8 left-0 right-0 text-center px-4"
                  style={{
                    color: design.textColor || '#FFFFFF',
                    textShadow: '0 2px 8px rgba(0,0,0,0.85)',
                  }}
                >
                  <p className="text-lg font-bold tracking-wide font-serif drop-shadow-md">
                    {design.customText}
                  </p>
                </div>
              )}

              {/* Safe Print Bleed Guide Lines */}
              {showSafeGuide && (
                <div className="pointer-events-none absolute inset-3 rounded border-2 border-dashed border-amber-400/80 flex items-start justify-end p-1">
                  <span className="bg-amber-400 text-stone-950 font-mono text-[9px] font-bold px-1 rounded">
                    300 DPI GÜVENLİ ALAN
                  </span>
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
            </div>

            {/* Bottom Fringes */}
            {isFringed && (
              <div className="flex h-5 w-[280px] sm:w-[350px] justify-between overflow-hidden opacity-90 transition-all">
                {Array.from({ length: 64 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-full w-[2px] bg-[#EBE5DA] shadow-[0_1px_1px_rgba(0,0,0,0.15)] origin-bottom"
                    style={{ transform: `rotate(${(i % 5 - 2) * -3}deg)` }}
                  />
                ))}
              </div>
            )}

            {/* Floor Ambient Cast Shadow */}
            <div className="h-6 w-[300px] sm:w-[380px] rounded-[100%] bg-stone-900/30 blur-md -mt-2 -z-10" />
          </div>
        )}

        {/* 2. CERAMIC MUG MOCKUP */}
        {product.category === 'mug' && (
          <div className="relative flex flex-col items-center justify-center py-4">
            <div className="relative flex items-center">
              {/* Ceramic Mug Body */}
              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                style={{ touchAction: 'none' }}
                className={`relative h-[310px] w-[230px] overflow-hidden rounded-[28px] border-4 border-[#F0EBE5] bg-white shadow-[0_20px_40px_-10px_rgba(0,0,0,0.25)] ${
                  isDragging ? 'cursor-grabbing ring-2 ring-amber-600' : 'cursor-grab'
                }`}
              >
                {/* Top Rim Ellipse */}
                <div className="absolute -top-3 left-0 right-0 h-8 rounded-[100%] border border-stone-200 bg-[#E8E2DA] shadow-inner z-20">
                  <div className="mx-auto mt-1 h-5 w-[86%] rounded-[100%] bg-[#3D2C22]/85 shadow-inner" />
                </div>

                {/* Wrapped Image */}
                {design.imageUrl ? (
                  <div className="absolute inset-0 flex items-center justify-center overflow-hidden pt-4">
                    <img
                      src={design.imageUrl}
                      alt="Custom Mug Print"
                      style={imageTransformStyle}
                      className="h-full w-full object-cover select-none pointer-events-none"
                      draggable={false}
                    />
                  </div>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-stone-400">
                    <Sparkles className="h-8 w-8 text-amber-500 mb-2 animate-bounce" />
                    <p className="text-xs font-bold text-stone-800">Fotoğrafınızı Yükleyin</p>
                    <p className="text-[11px] text-stone-500 mt-0.5">360° Porselen Kupa Simülasyonu</p>
                  </div>
                )}

                {/* Text Overlay */}
                {design.customText && (
                  <div
                    className="pointer-events-none absolute bottom-10 left-0 right-0 text-center px-4 z-10"
                    style={{
                      color: design.textColor || '#FFFFFF',
                      textShadow: '0 2px 6px rgba(0,0,0,0.85)',
                    }}
                  >
                    <p className="text-base font-bold tracking-wide drop-shadow-md">
                      {design.customText}
                    </p>
                  </div>
                )}

                {/* Safe Guide */}
                {showSafeGuide && (
                  <div className="pointer-events-none absolute inset-x-3 inset-y-8 rounded border-2 border-dashed border-amber-400 flex items-start justify-center pt-1 z-20">
                    <span className="bg-amber-400 text-stone-950 font-mono text-[9px] font-bold px-1 rounded">
                      GÜVENLİ ALAN
                    </span>
                  </div>
                )}

                {/* Realistic Ceramic Specular Reflections */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/30 z-10" />
                <div className="pointer-events-none absolute left-4 top-0 bottom-0 w-6 bg-gradient-to-r from-white/60 to-transparent blur-[1.5px] z-10" />
                <div className="pointer-events-none absolute right-4 top-0 bottom-0 w-8 bg-black/15 z-10" />
              </div>

              {/* Realistic Ergonomic Ceramic Handle */}
              <div className="relative -ml-3 h-[180px] w-[75px] rounded-r-[50px] border-[22px] border-[#F0EBE5] shadow-[5px_10px_20px_rgba(0,0,0,0.18)] -z-0">
                <div className="absolute inset-0 rounded-r-[35px] border-r-2 border-t-2 border-white/60" />
              </div>
            </div>

            {/* Table Shadow */}
            <div className="h-6 w-[260px] rounded-[100%] bg-stone-900/25 blur-md -mt-3 -z-10" />
          </div>
        )}

        {/* 3. DOORMAT & CAR MAT MOCKUP */}
        {(product.category === 'doormat' || product.category === 'car_mat') && (
          <div className="relative flex flex-col items-center justify-center">
            {/* Entryway Threshold Setting */}
            <div className="relative h-[260px] w-[350px] sm:h-[300px] sm:w-[440px] overflow-hidden rounded-2xl border-[16px] border-[#1C1A18] bg-[#C49E72] shadow-[0_20px_45px_rgba(0,0,0,0.35)]">
              {/* Rubber Stud Pattern Around Rim */}
              <div className="absolute inset-0 border border-stone-800 pointer-events-none z-20" />

              {/* Printable Body */}
              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                style={{ touchAction: 'none' }}
                className={`relative h-full w-full overflow-hidden ${
                  isDragging ? 'cursor-grabbing ring-2 ring-amber-600' : 'cursor-grab'
                }`}
              >
                {design.imageUrl ? (
                  <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                    <img
                      src={design.imageUrl}
                      alt="Custom Doormat Print"
                      style={imageTransformStyle}
                      className="h-full w-full object-cover select-none pointer-events-none"
                      draggable={false}
                    />
                  </div>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-stone-200">
                    <Sparkles className="h-8 w-8 text-amber-300 mb-2 animate-bounce" />
                    <p className="text-sm font-bold text-white">Fotoğrafınızı Yükleyin</p>
                    <p className="text-xs text-stone-200 mt-0.5">Doğal Hindistan Cevizi Lifi & Kauçuk Taban</p>
                  </div>
                )}

                {design.customText && (
                  <div
                    className="pointer-events-none absolute bottom-5 left-0 right-0 text-center px-4 z-10"
                    style={{
                      color: design.textColor || '#FFFFFF',
                      textShadow: '0 2px 6px rgba(0,0,0,0.9)',
                    }}
                  >
                    <p className="text-lg font-bold tracking-wide font-serif drop-shadow-md">
                      {design.customText}
                    </p>
                  </div>
                )}

                {showSafeGuide && (
                  <div className="pointer-events-none absolute inset-3 rounded border-2 border-dashed border-amber-300 flex items-start justify-end p-1 z-20">
                    <span className="bg-amber-300 text-stone-950 font-mono text-[9px] font-bold px-1 rounded">
                      GÜVENLİ ALAN
                    </span>
                  </div>
                )}

                {/* Coir Fiber Bristles Texture Blend */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-35 mix-blend-multiply"
                  style={{
                    backgroundImage: `repeating-linear-gradient(45deg, #2b1d12 0, #2b1d12 1.5px, transparent 0, transparent 4px)`,
                  }}
                />
              </div>
            </div>

            <div className="h-6 w-[380px] rounded-[100%] bg-stone-900/30 blur-md -mt-2 -z-10" />
          </div>
        )}

        {/* 4. CANVAS ART & CARPET ART MOCKUP */}
        {(product.category === 'canvas' || product.category === 'carpet_art') && (
          <div className="relative flex flex-col items-center justify-center p-4">
            {/* Gallery Wall Spotlight Cone */}
            <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-60 w-80 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.7),transparent_70%)]" />

            {/* 3D Stretched Gallery Wrapped Canvas */}
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              style={{ touchAction: 'none' }}
              className={`relative h-[360px] w-[270px] sm:h-[420px] sm:w-[320px] overflow-hidden rounded-sm bg-white shadow-[18px_24px_45px_rgba(0,0,0,0.22)] border-r-8 border-b-8 border-[#3A332C]/30 ${
                isDragging ? 'cursor-grabbing ring-2 ring-amber-600' : 'cursor-grab'
              }`}
            >
              {design.imageUrl ? (
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                  <img
                    src={design.imageUrl}
                    alt="Canvas Art Print"
                    style={imageTransformStyle}
                    className="h-full w-full object-cover select-none pointer-events-none"
                    draggable={false}
                  />
                </div>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-stone-400">
                  <Sparkles className="h-8 w-8 text-amber-500 mb-2 animate-bounce" />
                  <p className="text-sm font-bold text-stone-900 font-serif">Fotoğrafınızı Yükleyin</p>
                  <p className="text-xs text-stone-500 mt-1">Müze Kalitesinde %100 Pamuklu Kanvas</p>
                </div>
              )}

              {design.customText && (
                <div
                  className="pointer-events-none absolute bottom-8 left-0 right-0 text-center px-4 z-10"
                  style={{
                    color: design.textColor || '#FFFFFF',
                    textShadow: '0 2px 6px rgba(0,0,0,0.85)',
                  }}
                >
                  <p className="text-base font-bold tracking-wide font-serif">
                    {design.customText}
                  </p>
                </div>
              )}

              {showSafeGuide && (
                <div className="pointer-events-none absolute inset-4 rounded border-2 border-dashed border-amber-500 flex items-start justify-end p-1 z-20">
                  <span className="bg-amber-500 text-white font-mono text-[9px] font-bold px-1 rounded">
                    GALERİ ŞASİSİ
                  </span>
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
            </div>
          </div>
        )}

        {/* 5. THROW PILLOW MOCKUP */}
        {product.category === 'pillow' && (
          <div className="relative flex flex-col items-center justify-center">
            {/* Plush Cushion Body */}
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              style={{ touchAction: 'none' }}
              className={`relative h-[310px] w-[310px] sm:h-[360px] sm:w-[360px] overflow-hidden rounded-[52px] bg-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.3)] border-4 border-stone-200 ${
                isDragging ? 'cursor-grabbing ring-2 ring-amber-600' : 'cursor-grab'
              }`}
            >
              {design.imageUrl ? (
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                  <img
                    src={design.imageUrl}
                    alt="Pillow Print"
                    style={imageTransformStyle}
                    className="h-full w-full object-cover select-none pointer-events-none"
                    draggable={false}
                  />
                </div>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-stone-400">
                  <Sparkles className="h-8 w-8 text-amber-500 mb-2 animate-bounce" />
                  <p className="text-sm font-bold text-stone-900 font-serif">Fotoğrafınızı Yükleyin</p>
                  <p className="text-xs text-stone-500 mt-1">İpeksi Kadife Kırlent</p>
                </div>
              )}

              {design.customText && (
                <div
                  className="pointer-events-none absolute bottom-8 left-0 right-0 text-center px-4 z-10"
                  style={{
                    color: design.textColor || '#FFFFFF',
                    textShadow: '0 2px 6px rgba(0,0,0,0.85)',
                  }}
                >
                  <p className="text-base font-bold tracking-wide font-serif">
                    {design.customText}
                  </p>
                </div>
              )}

              {showSafeGuide && (
                <div className="pointer-events-none absolute inset-6 rounded-[36px] border-2 border-dashed border-amber-400 flex items-start justify-end p-2 z-20">
                  <span className="bg-amber-400 text-stone-950 font-mono text-[9px] font-bold px-1 rounded">
                    DİKİŞ ÇİZGİSİ
                  </span>
                </div>
              )}

              {/* Cushion Surface Depth Shading */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.28)_95%)]" />
            </div>

            <div className="h-7 w-[320px] rounded-[100%] bg-stone-900/25 blur-md -mt-3 -z-10" />
          </div>
        )}
      </div>

      {/* Bottom Interactive Drag Help Footer */}
      <div className="absolute bottom-4 left-6 right-6 z-20 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-500">
        <div className="flex items-center gap-1.5 font-medium">
          <Move className="h-3.5 w-3.5 text-amber-700 animate-pulse" />
          <span>Görseli farenizle veya dokunarak serbestçe sürükleyebilirsiniz.</span>
        </div>
        <div className="flex items-center gap-3 text-[11px] font-semibold text-stone-600">
          <span>Zoom: %{Math.round(design.transform.zoom * 100)}</span>
          <span>•</span>
          <span>Açı: {design.transform.rotate}°</span>
          <span>•</span>
          <span className="text-emerald-700">300 DPI Kayıpsız</span>
        </div>
      </div>
    </div>
  );
}
