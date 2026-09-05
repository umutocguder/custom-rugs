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
import type { CustomDesign, EdgeFinishOption, Product } from '@/types';
import { Sparkles, Eye, Move } from 'lucide-react';

interface ProductPreviewCanvasProps {
  product: Product;
  design: CustomDesign;
  selectedEdgeFinish?: EdgeFinishOption;
  isInteractive?: boolean;
  onUpdateTransform?: (newTransform: CustomDesign['transform']) => void;
}

export default function ProductPreviewCanvas({
  product,
  design,
  selectedEdgeFinish,
}: ProductPreviewCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const getFilterStyle = () => {
    switch (design.filterPreset) {
      case 'grayscale':
        return 'grayscale(100%) contrast(110%)';
      case 'vintage':
        return 'sepia(60%) contrast(90%) brightness(95%) saturate(120%)';
      case 'vibrant':
        return 'saturate(150%) contrast(115%)';
      default:
        return 'none';
    }
  };

  const imageTransformStyle: React.CSSProperties = {
    transform: `translate(${design.transform.x}px, ${design.transform.y}px) scale(${design.transform.zoom}) rotate(${design.transform.rotate}deg)`,
    transformOrigin: 'center center',
    filter: getFilterStyle(),
    transition: 'filter 0.2s ease, transform 0.05s ease-out',
  };

  const isFringed = selectedEdgeFinish?.id === 'edge-fringe';

  return (
    <div className="relative flex h-full min-h-[460px] w-full flex-col items-center justify-center rounded-3xl border border-stone-200 bg-gradient-to-b from-stone-100 via-stone-50 to-stone-200/80 p-6 shadow-inner md:min-h-[540px]">
      <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-stone-800 shadow-sm backdrop-blur-md">
        <Eye className="h-3.5 w-3.5 text-amber-700" />
        <span>Canlı 3D & Doku Önizlemesi: {product.name}</span>
      </div>

      <div className="relative flex items-center justify-center">
        {/* RUG & KILIM MOCKUP */}
        {(product.category === 'rug' || product.category === 'kilim') && (
          <div className="relative flex flex-col items-center">
            {/* Top Fringe */}
            {isFringed && (
              <div className="h-4 w-72 sm:w-96 flex justify-between overflow-hidden opacity-85">
                {Array.from({ length: 48 }).map((_, i) => (
                  <div key={i} className="h-full w-0.5 bg-stone-300 transform -rotate-6" />
                ))}
              </div>
            )}

            {/* Main Rug Body */}
            <div
              ref={containerRef}
              className={`relative h-[320px] w-[260px] sm:h-[400px] sm:w-[320px] overflow-hidden rounded-md bg-stone-300 shadow-2xl transition-all ${
                isFringed ? 'border-y border-stone-400' : 'border-4 border-amber-900/60'
              }`}
            >
              {/* Printed User Image */}
              {design.imageUrl ? (
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                  <img
                    src={design.imageUrl}
                    alt="Custom Print"
                    style={imageTransformStyle}
                    className="max-h-full max-w-full select-none object-cover"
                    draggable={false}
                  />
                </div>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center text-center p-6 text-stone-500">
                  <Sparkles className="h-10 w-10 text-stone-400 mb-2 animate-pulse" />
                  <p className="text-xs font-bold text-stone-700">Fotoğrafınızı Yükleyin</p>
                  <p className="text-[11px] text-stone-500 mt-1">Önizleme anında halı dokusuna uyarlanacaktır.</p>
                </div>
              )}

              {/* Text Overlay */}
              {design.customText && (
                <div
                  className="absolute bottom-6 left-0 right-0 text-center px-4"
                  style={{
                    color: design.textColor || '#FFFFFF',
                    textShadow: '0 2px 4px rgba(0,0,0,0.8)',
                  }}
                >
                  <p className="text-base font-bold tracking-wide drop-shadow-md">
                    {design.customText}
                  </p>
                </div>
              )}

              {/* Realistic Rug Woven Fabric Texture Overlay */}
              <div
                className="pointer-events-none absolute inset-0 opacity-25 mix-blend-multiply"
                style={{
                  backgroundImage: `radial-gradient(#1e1e1e 0.75px, transparent 0.75px), radial-gradient(#1e1e1e 0.75px, #fdfaf6 0.75px)`,
                  backgroundSize: '4px 4px',
                  backgroundPosition: '0 0, 2px 2px',
                }}
              />

              {/* Lighting Shadow Gradient */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/15 via-transparent to-white/10" />
            </div>

            {/* Bottom Fringe */}
            {isFringed && (
              <div className="h-4 w-72 sm:w-96 flex justify-between overflow-hidden opacity-85">
                {Array.from({ length: 48 }).map((_, i) => (
                  <div key={i} className="h-full w-0.5 bg-stone-300 transform rotate-6" />
                ))}
              </div>
            )}
          </div>
        )}

        {/* CERAMIC MUG MOCKUP */}
        {product.category === 'mug' && (
          <div className="relative flex items-center justify-center py-6">
            <div className="relative flex items-center">
              {/* Mug Body */}
              <div className="relative h-[280px] w-[210px] overflow-hidden rounded-[26px] border-4 border-stone-200 bg-white shadow-2xl">
                {/* User Image Wrapped on Cylinder */}
                {design.imageUrl ? (
                  <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                    <img
                      src={design.imageUrl}
                      alt="Custom Mug Print"
                      style={imageTransformStyle}
                      className="max-h-full max-w-full select-none object-cover"
                      draggable={false}
                    />
                  </div>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center text-center p-4 text-stone-400">
                    <Sparkles className="h-8 w-8 text-stone-400 mb-2" />
                    <p className="text-xs font-bold text-stone-700">Fotoğrafınızı Yükleyin</p>
                    <p className="text-[10px] text-stone-500">360° Seramik kupa simülasyonu</p>
                  </div>
                )}

                {/* Text Overlay */}
                {design.customText && (
                  <div
                    className="absolute bottom-8 left-0 right-0 text-center px-4"
                    style={{
                      color: design.textColor || '#FFFFFF',
                      textShadow: '0 2px 4px rgba(0,0,0,0.8)',
                    }}
                  >
                    <p className="text-sm font-bold tracking-wide">
                      {design.customText}
                    </p>
                  </div>
                )}

                {/* Ceramic Gloss Highlight Reflection */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-white/40" />
                <div className="pointer-events-none absolute left-3 top-0 bottom-0 w-4 bg-white/40 blur-[1px]" />
                <div className="pointer-events-none absolute right-4 top-0 bottom-0 w-8 bg-black/15" />
              </div>

              {/* Mug Handle */}
              <div className="relative -ml-2 h-[150px] w-[60px] rounded-r-full border-[18px] border-stone-200 shadow-md" />
            </div>
          </div>
        )}

        {/* DOORMAT MOCKUP */}
        {product.category === 'doormat' && (
          <div className="relative flex items-center justify-center">
            <div className="relative h-[240px] w-[340px] sm:h-[280px] sm:w-[420px] overflow-hidden rounded-xl border-[12px] border-stone-900 bg-stone-700 shadow-2xl">
              {design.imageUrl ? (
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                  <img
                    src={design.imageUrl}
                    alt="Custom Doormat"
                    style={imageTransformStyle}
                    className="max-h-full max-w-full select-none object-cover"
                    draggable={false}
                  />
                </div>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center text-center p-4 text-stone-400">
                  <Sparkles className="h-8 w-8 text-amber-500 mb-2" />
                  <p className="text-xs font-bold text-stone-100">Fotoğrafınızı Yükleyin</p>
                  <p className="text-[10px] text-stone-300">Hindistan cevizi lifi & kauçuk çerçeve</p>
                </div>
              )}

              {design.customText && (
                <div
                  className="absolute bottom-5 left-0 right-0 text-center px-4"
                  style={{
                    color: design.textColor || '#FFFFFF',
                    textShadow: '0 2px 4px rgba(0,0,0,0.8)',
                  }}
                >
                  <p className="text-base font-bold tracking-wide drop-shadow-md">
                    {design.customText}
                  </p>
                </div>
              )}

              {/* Coir Fiber Coarse Texture */}
              <div
                className="pointer-events-none absolute inset-0 opacity-30 mix-blend-multiply"
                style={{
                  backgroundImage: `repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 4px)`,
                }}
              />
            </div>
          </div>
        )}

        {/* CANVAS ART MOCKUP */}
        {product.category === 'canvas' && (
          <div className="relative flex items-center justify-center p-4">
            <div className="relative h-[340px] w-[260px] sm:h-[390px] sm:w-[300px] overflow-hidden rounded-sm bg-stone-200 shadow-2xl border border-stone-300">
              {design.imageUrl ? (
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                  <img
                    src={design.imageUrl}
                    alt="Canvas Print"
                    style={imageTransformStyle}
                    className="max-h-full max-w-full select-none object-cover"
                    draggable={false}
                  />
                </div>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center text-center p-4 text-stone-400">
                  <Sparkles className="h-8 w-8 text-stone-400 mb-2" />
                  <p className="text-xs font-bold text-stone-700">Fotoğrafınızı Yükleyin</p>
                  <p className="text-[10px] text-stone-500">Müze kalitesinde pamuklu kanvas</p>
                </div>
              )}
              {design.customText && (
                <div
                  className="absolute bottom-6 left-0 right-0 text-center px-4"
                  style={{
                    color: design.textColor || '#FFFFFF',
                    textShadow: '0 2px 4px rgba(0,0,0,0.8)',
                  }}
                >
                  <p className="text-base font-bold tracking-wide">
                    {design.customText}
                  </p>
                </div>
              )}
              {/* Canvas Texture Overlay */}
              <div
                className="pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay"
                style={{
                  backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
                  backgroundSize: '3px 3px',
                }}
              />
            </div>
          </div>
        )}

        {/* PILLOW MOCKUP */}
        {product.category === 'pillow' && (
          <div className="relative flex items-center justify-center">
            <div className="relative h-[290px] w-[290px] overflow-hidden rounded-[38px] bg-stone-200 shadow-2xl border-4 border-stone-300">
              {design.imageUrl ? (
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                  <img
                    src={design.imageUrl}
                    alt="Pillow Print"
                    style={imageTransformStyle}
                    className="max-h-full max-w-full select-none object-cover"
                    draggable={false}
                  />
                </div>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center text-center p-4 text-stone-400">
                  <Sparkles className="h-8 w-8 text-stone-400 mb-2" />
                  <p className="text-xs font-bold text-stone-700">Fotoğrafınızı Yükleyin</p>
                  <p className="text-[10px] text-stone-500">Çift taraflı kadife kırlent</p>
                </div>
              )}
              {design.customText && (
                <div
                  className="absolute bottom-6 left-0 right-0 text-center px-4"
                  style={{
                    color: design.textColor || '#FFFFFF',
                    textShadow: '0 2px 4px rgba(0,0,0,0.8)',
                  }}
                >
                  <p className="text-base font-bold tracking-wide">
                    {design.customText}
                  </p>
                </div>
              )}
              {/* Soft lighting */}
              <div className="pointer-events-none absolute inset-0 bg-radial from-transparent via-black/10 to-black/30" />
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center gap-3 text-[11px] font-medium text-stone-500">
        <span className="flex items-center gap-1">
          <Move className="h-3 w-3" /> Canlı Pozisyonlama
        </span>
        <span>•</span>
        <span>Çözünürlük: 300 DPI Baskı Uyumlu</span>
      </div>
    </div>
  );
}
