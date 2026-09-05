/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import test from 'node:test';
import assert from 'node:assert';

const PRODUCTS = [
  {
    id: 'prod-rug-01',
    name: 'Artisan Custom Printed Area Rug',
    category: 'rug',
    basePrice: 650,
    dimensions: [
      { label: '80 x 150 cm', widthCm: 80, heightCm: 150, priceMultiplier: 1.0 },
      { label: '120 x 180 cm', widthCm: 120, heightCm: 180, priceMultiplier: 1.8 },
    ],
    materials: [
      { id: 'mat-chenille', name: 'Velvet Chenille Texture', extraCost: 0 },
    ],
  },
  {
    id: 'prod-mug-01',
    name: 'Ceramic Artisan Coffee Mug',
    category: 'mug',
    basePrice: 180,
    dimensions: [
      { label: 'Standard 330 ml', widthCm: 20, heightCm: 9, priceMultiplier: 1.0 },
    ],
    materials: [
      { id: 'mat-glossy', name: 'Glossy Pure White Glaze', extraCost: 0 },
    ],
  },
];

test('Product catalog integrity check', () => {
  for (const product of PRODUCTS) {
    assert.ok(product.id.length > 0, 'Product must have an id');
    assert.ok(product.name.length > 0, 'Product must have a name');
    assert.ok(product.basePrice > 0, 'Base price must be positive');
    assert.ok(product.dimensions.length > 0, 'Product must have at least one dimension');
    assert.ok(product.materials.length > 0, 'Product must have at least one material');
  }
});
