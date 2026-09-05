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

test('Rug dimensions and area calculation', () => {
  const widthCm = 120;
  const lengthCm = 180;
  const areaM2 = (widthCm * lengthCm) / 10000;
  assert.strictEqual(areaM2, 2.16);
});

test('Custom rug pricing formula validation', () => {
  const basePricePerM2 = 450;
  const areaM2 = 2;
  const customPrintFee = 150;
  const totalPrice = (basePricePerM2 * areaM2) + customPrintFee;
  assert.strictEqual(totalPrice, 1050);
});
