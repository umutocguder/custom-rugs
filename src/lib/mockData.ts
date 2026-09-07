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
    name: 'Artisan Kişiye Özel Salon Halısı & Kilim',
    slug: 'artisan-custom-printed-rug',
    category: 'rug',
    tagline: 'Salon ve Yaşam Alanları İçin Yıkanabilir Dokuma Lüks',
    description: 'Yüksek çözünürlüklü dijital baskı teknolojisiyle kadifemsi şönil yüzeye aktarılan, kaymaz silikon tabanlı, çamaşır makinesinde yıkanabilir birinci sınıf halı.',
    basePrice: 650,
    currency: 'TRY',
    mockupTemplateUrl: '/mockups/rug-template.svg',
    thumbnailUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=600&q=80',
    lifestyleImageUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1200&q=85',
    printWidthCm: 120,
    printHeightCm: 180,
    minDpi: 150,
    isFeatured: true,
    dimensions: [
      { label: '80 x 150 cm (Yolluk / Koridor)', widthCm: 80, heightCm: 150, priceMultiplier: 1.0 },
      { label: '120 x 180 cm (Standart Salon / Oturma)', widthCm: 120, heightCm: 180, priceMultiplier: 1.8 },
      { label: '160 x 230 cm (Geniş Salon / Yemek)', widthCm: 160, heightCm: 230, priceMultiplier: 3.0 },
      { label: '200 x 290 cm (Büyük Süit)', widthCm: 200, heightCm: 290, priceMultiplier: 4.8 },
    ],
    materials: [
      { id: 'mat-chenille', name: 'Kadife Şönil Doku', description: 'İpeksi yumuşaklık, üstün detay netliği, tüy dökmeyen yapı.', extraCost: 0 },
      { id: 'mat-cotton', name: 'Organik Pamuk Düz Dokuma', description: 'Nefes alan, hafif, doğal el işçiliği hissi veren dokuma.', extraCost: 120 },
      { id: 'mat-plush', name: 'Mikrofiber Bulut Peluş', description: '12mm hav yüksekliği, ekstra dolgulu ve sıcak zemin konforu.', extraCost: 240 },
    ],
    edgeFinishes: [
      { id: 'edge-fringe', name: 'El Örmesi Ekru Saçaklı Kenar', extraCost: 60 },
      { id: 'edge-overlock', name: 'Güçlendirilmiş Sık Dokuma Overlok', extraCost: 0 },
      { id: 'edge-folded', name: 'Katlamalı Gizli Dikiş Kenar', extraCost: 40 },
    ],
  },
  {
    id: 'prod-mug-01',
    name: 'Artisan Özel Baskılı Seramik Kupa',
    slug: 'ceramic-artisan-coffee-mug',
    category: 'mug',
    tagline: '360° Silindirik Baskı & Bulaşık Makinesinde Yıkanabilir',
    description: 'AAA kalite parlak porselen sırı ile kaplı, canlı renklere sahip ergonomik kupa. Mikrodalga ve bulaşık makinesinde solmayan kalıcı baskı.',
    basePrice: 180,
    currency: 'TRY',
    mockupTemplateUrl: '/mockups/mug-template.svg',
    thumbnailUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    lifestyleImageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=85',
    printWidthCm: 20,
    printHeightCm: 9,
    minDpi: 300,
    isFeatured: true,
    dimensions: [
      { label: 'Standart 330 ml (11 oz)', widthCm: 20, heightCm: 9, priceMultiplier: 1.0 },
      { label: 'Jumbo Latte 450 ml (15 oz)', widthCm: 22, heightCm: 11, priceMultiplier: 1.35 },
    ],
    materials: [
      { id: 'mat-glossy', name: 'Parlak Beyaz Seramik Sır', description: 'Işıltılı seramik parlaklığı ve canlı renk patlaması.', extraCost: 0 },
      { id: 'mat-matte', name: 'Mat Saten Soft-Touch', description: 'Işık yansıtmayan, ipeksi dokunuşlu lüks mat yüzey.', extraCost: 35 },
      { id: 'mat-magic', name: 'Sihirli Isıya Duyarlı Yüzey', description: 'Soğukken siyah, sıcak içecekle tasarımı ortaya çıkarır.', extraCost: 75 },
    ],
  },
  {
    id: 'prod-doormat-01',
    name: 'Dayanıklı Kapı Önü Giriş Paspası',
    slug: 'weatherproof-welcome-doormat',
    category: 'doormat',
    tagline: 'Doğal Hindistan Cevizi Lifi & Ağır Hizmet Kauçuk Taban',
    description: 'Dış ve iç mekan girişleri için tozu, çamuru ve nemi hapseden doğal lifli doku. Ağır kauçuk çerçevesi sayesinde kaymaz ve rüzgardan uçmaz.',
    basePrice: 320,
    currency: 'TRY',
    mockupTemplateUrl: '/mockups/doormat-template.svg',
    thumbnailUrl: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=600&q=80',
    lifestyleImageUrl: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=1200&q=85',
    printWidthCm: 60,
    printHeightCm: 40,
    minDpi: 150,
    isFeatured: true,
    dimensions: [
      { label: '40 x 60 cm (Daire Kapısı Standart)', widthCm: 40, heightCm: 60, priceMultiplier: 1.0 },
      { label: '50 x 80 cm (Villa / Geniş Giriş)', widthCm: 50, heightCm: 80, priceMultiplier: 1.6 },
    ],
    materials: [
      { id: 'mat-coir', name: 'Doğal Hindistan Cevizi Lifi', description: 'Pürüzlü rustik lif dokusu, üstün ayakkabı temizleme gücü.', extraCost: 45 },
      { id: 'mat-nylon', name: 'Alçak Profilli Naylon Kadife', description: 'Kapı altından rahatça geçer, fotoğraf baskısı çok nettir.', extraCost: 0 },
    ],
  },
  {
    id: 'prod-canvas-01',
    name: 'Müze Kalitesinde Gergi Kanvas Tablo',
    slug: 'museum-grade-stretched-canvas',
    category: 'canvas',
    tagline: 'Müze Kalitesinde Pamuklu Kanvas & Çam Ahşap Şasi',
    description: '380g fırınlanmış çam ağacına el ile gerilen %100 pamuklu kanvas kumaş. UV dayanımlı pigment mürekkepler ile 50 yılı aşkın solmama garantisi.',
    basePrice: 450,
    currency: 'TRY',
    mockupTemplateUrl: '/mockups/canvas-template.svg',
    thumbnailUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80',
    lifestyleImageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=85',
    printWidthCm: 50,
    printHeightCm: 70,
    minDpi: 240,
    isFeatured: false,
    dimensions: [
      { label: '30 x 40 cm (Masa / Küçük Duvar)', widthCm: 30, heightCm: 40, priceMultiplier: 1.0 },
      { label: '50 x 70 cm (Salon Odak Parçası)', widthCm: 50, heightCm: 70, priceMultiplier: 1.85 },
      { label: '70 x 100 cm (Galeri Büyük Boyut)', widthCm: 70, heightCm: 100, priceMultiplier: 3.2 },
    ],
    materials: [
      { id: 'mat-canvas-standard', name: 'Pamuklu Mat Arşiv Kanvası', description: 'Parlama yapmayan doğal müze standardı doku.', extraCost: 0 },
      { id: 'mat-canvas-gloss', name: 'Vernikli Parlak Koruma Katmanı', description: 'Derinlik katan sıvı vernik koruması ve parlaklık.', extraCost: 80 },
    ],
  },
  {
    id: 'prod-pillow-01',
    name: 'Özel Tasarım Dekoratif Kırlent',
    slug: 'custom-printed-throw-pillow',
    category: 'pillow',
    tagline: 'İpeksi Kadife Tuşe & Çift Taraflı Canlı Baskı',
    description: 'Gizli fermuarlı, çift taraflı yüksek kaliteli dijital baskılı dekoratif yastık kılıfı. Antibakteriyel silikon elyaf iç dolgusu dahildir.',
    basePrice: 240,
    currency: 'TRY',
    mockupTemplateUrl: '/mockups/pillow-template.svg',
    thumbnailUrl: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=600&q=80',
    lifestyleImageUrl: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1200&q=85',
    printWidthCm: 45,
    printHeightCm: 45,
    minDpi: 150,
    isFeatured: false,
    dimensions: [
      { label: '45 x 45 cm (Standart Kanepe Yastığı)', widthCm: 45, heightCm: 45, priceMultiplier: 1.0 },
      { label: '50 x 50 cm (Geniş Berjer / Yatak)', widthCm: 50, heightCm: 50, priceMultiplier: 1.3 },
    ],
    materials: [
      { id: 'mat-pillow-velvet', name: 'Hollanda Soft Kadife', description: 'Ekstra yumuşak, parlak ve lüks dokunma hissi.', extraCost: 40 },
      { id: 'mat-pillow-linen', name: 'Doğal Dokuma Keten', description: 'Skandinav boho stilinde rustik keten örgü.', extraCost: 0 },
    ],
  },
];
