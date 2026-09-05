/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import type { Product } from '@/types';

export const PRODUCTS: Product[] = [
  {
    id: 'prod-rug-01',
    name: 'Artisan Custom Printed Area Rug',
    slug: 'artisan-custom-printed-rug',
    category: 'rug',
    description: 'High-definition digital print on velvety chenille surface with anti-slip silicone dot backing. Machine washable, vibrant, and ultra-durable.',
    basePrice: 650,
    currency: 'TRY',
    mockupTemplateUrl: '/mockups/rug-template.svg',
    printWidthCm: 120,
    printHeightCm: 180,
    minDpi: 150,
    isFeatured: true,
    dimensions: [
      { label: '80 x 150 cm (Runner)', widthCm: 80, heightCm: 150, priceMultiplier: 1.0 },
      { label: '120 x 180 cm (Standard Living Room)', widthCm: 120, heightCm: 180, priceMultiplier: 1.8 },
      { label: '160 x 230 cm (Large Salon)', widthCm: 160, heightCm: 230, priceMultiplier: 3.0 },
      { label: '200 x 290 cm (Grand Suite)', widthCm: 200, heightCm: 290, priceMultiplier: 4.8 },
    ],
    materials: [
      { id: 'mat-chenille', name: 'Velvet Chenille Texture', description: 'Silky smooth, high detail print clarity, non-shedding.', extraCost: 0 },
      { id: 'mat-cotton', name: 'Organic Cotton Flatweave', description: 'Breathable, lightweight, natural artisanal feel.', extraCost: 120 },
      { id: 'mat-plush', name: 'Microfiber Cloud Plush', description: 'Deep 12mm pile, ultra-soft footbed, thermal comfort.', extraCost: 240 },
    ],
    edgeFinishes: [
      { id: 'edge-fringe', name: 'Hand-knotted Ecru Fringe (Püsküllü)', extraCost: 60 },
      { id: 'edge-overlock', name: 'Reinforced Overlock Stitch (Overlok)', extraCost: 0 },
      { id: 'edge-folded', name: 'Seamless Blind Hem Border (Gizli Dikiş)', extraCost: 40 },
    ],
  },
  {
    id: 'prod-mug-01',
    name: 'Ceramic Artisan Coffee Mug',
    slug: 'ceramic-artisan-coffee-mug',
    category: 'mug',
    description: 'Premium grade ceramic mug coated with AAA sublimation glaze. Dishwasher and microwave safe with full wraparound cylindrical print.',
    basePrice: 180,
    currency: 'TRY',
    mockupTemplateUrl: '/mockups/mug-template.svg',
    printWidthCm: 20,
    printHeightCm: 9,
    minDpi: 300,
    isFeatured: true,
    dimensions: [
      { label: 'Standard 330 ml (11 oz)', widthCm: 20, heightCm: 9, priceMultiplier: 1.0 },
      { label: 'Jumbo Latte 450 ml (15 oz)', widthCm: 22, heightCm: 11, priceMultiplier: 1.35 },
    ],
    materials: [
      { id: 'mat-glossy', name: 'Glossy Pure White Glaze', description: 'Crisp color pop with ceramic reflective shine.', extraCost: 0 },
      { id: 'mat-matte', name: 'Matte Satin Finish', description: 'Sophisticated non-reflective velvet touch.', extraCost: 35 },
      { id: 'mat-magic', name: 'Heat Color Changing (Sihirli Kupa)', description: 'Black when cold, reveals your design with hot beverage.', extraCost: 75 },
    ],
  },
  {
    id: 'prod-doormat-01',
    name: 'Weatherproof Welcome Entrance Mat',
    slug: 'weatherproof-welcome-doormat',
    category: 'doormat',
    description: 'Tough textured entrance mat designed for outdoor & indoor thresholds. Traps dust and moisture with heavy-duty anti-slip recycled rubber base.',
    basePrice: 320,
    currency: 'TRY',
    mockupTemplateUrl: '/mockups/doormat-template.svg',
    printWidthCm: 60,
    printHeightCm: 40,
    minDpi: 150,
    isFeatured: true,
    dimensions: [
      { label: '40 x 60 cm (Apartment Door)', widthCm: 40, heightCm: 60, priceMultiplier: 1.0 },
      { label: '50 x 80 cm (Villa / Main Entrance)', widthCm: 50, heightCm: 80, priceMultiplier: 1.6 },
    ],
    materials: [
      { id: 'mat-coir', name: 'Natural Coir Coconut Fiber', description: 'Rustic rough texture, ultimate shoe-scraping grit.', extraCost: 45 },
      { id: 'mat-nylon', name: 'Low-profile Nylon Velour', description: 'Door clears easily, sharp photo print detail.', extraCost: 0 },
    ],
  },
  {
    id: 'prod-canvas-01',
    name: 'Museum-Grade Stretched Canvas Art',
    slug: 'museum-grade-stretched-canvas',
    category: 'canvas',
    description: '380g archival grade 100% cotton canvas stretched over dried pine kiln frame. UV resistant pigment ink guaranteed for 50+ years.',
    basePrice: 450,
    currency: 'TRY',
    mockupTemplateUrl: '/mockups/canvas-template.svg',
    printWidthCm: 50,
    printHeightCm: 70,
    minDpi: 240,
    isFeatured: false,
    dimensions: [
      { label: '30 x 40 cm (Desk / Small Wall)', widthCm: 30, heightCm: 40, priceMultiplier: 1.0 },
      { label: '50 x 70 cm (Living Room Accent)', widthCm: 50, heightCm: 70, priceMultiplier: 1.85 },
      { label: '70 x 100 cm (Gallery Centerpiece)', widthCm: 70, heightCm: 100, priceMultiplier: 3.2 },
    ],
    materials: [
      { id: 'mat-canvas-standard', name: 'Cotton Matte Archival', description: 'Glare-free museum standard surface.', extraCost: 0 },
      { id: 'mat-canvas-gloss', name: 'Varnish Gloss Coating', description: 'Depth enhancing liquid varnish protection.', extraCost: 80 },
    ],
  },
  {
    id: 'prod-pillow-01',
    name: 'Custom Printed Accent Throw Pillow',
    slug: 'custom-printed-throw-pillow',
    category: 'pillow',
    description: 'Double-sided printed decorative pillow with hidden zipper and hypoallergenic silicon fiber inner cushion.',
    basePrice: 240,
    currency: 'TRY',
    mockupTemplateUrl: '/mockups/pillow-template.svg',
    printWidthCm: 45,
    printHeightCm: 45,
    minDpi: 150,
    isFeatured: false,
    dimensions: [
      { label: '45 x 45 cm (Standard Sofa)', widthCm: 45, heightCm: 45, priceMultiplier: 1.0 },
      { label: '50 x 50 cm (Large Lounge)', widthCm: 50, heightCm: 50, priceMultiplier: 1.3 },
    ],
    materials: [
      { id: 'mat-pillow-velvet', name: 'Dutch Soft Velvet', description: 'Luxuriously tactile and elegant.', extraCost: 40 },
      { id: 'mat-pillow-linen', name: 'Natural Textured Linen', description: 'Scandi boho rustic weave.', extraCost: 0 },
    ],
  },
];
