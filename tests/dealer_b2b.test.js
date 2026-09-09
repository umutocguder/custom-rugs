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

function calculateDealerWholesalePrice(retailPrice, explicitDealerPrice, discountRate = 0.3) {
  if (explicitDealerPrice && explicitDealerPrice > 0) {
    return explicitDealerPrice;
  }
  return Math.round(retailPrice * (1 - discountRate));
}

function validateDealerAuth(dealerCode, password, accounts) {
  const cleanCode = (dealerCode || '').trim().toUpperCase();
  const cleanPass = (password || '').trim();
  const found = accounts.find((a) => a.dealerCode === cleanCode && a.password === cleanPass);

  if (!found) {
    return { success: false, error: 'INVALID_CREDENTIALS' };
  }
  if (found.status !== 'active') {
    return { success: false, error: 'ACCOUNT_INACTIVE' };
  }
  return { success: true, dealer: found };
}

test('Dealer Wholesale Price: applies explicit dealer price when provided', () => {
  const retailPrice = 1200;
  const explicitDealerPrice = 750;
  const price = calculateDealerWholesalePrice(retailPrice, explicitDealerPrice, 0.35);
  assert.strictEqual(price, 750);
});

test('Dealer Wholesale Price: computes tiered discount rate when no explicit price is set', () => {
  const retailPrice = 1000;
  // Konya Saray Hali 35% discount
  const konyaPrice = calculateDealerWholesalePrice(retailPrice, undefined, 0.35);
  assert.strictEqual(konyaPrice, 650);

  // Istanbul Mimarlik 30% discount
  const istanbulPrice = calculateDealerWholesalePrice(retailPrice, undefined, 0.30);
  assert.strictEqual(istanbulPrice, 700);

  // Ankara Cankaya 25% discount
  const ankaraPrice = calculateDealerWholesalePrice(retailPrice, undefined, 0.25);
  assert.strictEqual(ankaraPrice, 750);
});

test('Dealer Authentication: correctly validates dealer code and password case-insensitively', () => {
  const mockDealers = [
    { dealerCode: 'BAYI-42001', password: 'asanat2026', status: 'active', companyName: 'Konya Saray Halı' },
    { dealerCode: 'BAYI-99999', password: 'secret', status: 'suspended', companyName: 'Suspended Dealer' },
  ];

  // Success with lowercase code input
  const res1 = validateDealerAuth('bayi-42001', 'asanat2026', mockDealers);
  assert.strictEqual(res1.success, true);
  assert.strictEqual(res1.dealer.companyName, 'Konya Saray Halı');

  // Invalid password
  const res2 = validateDealerAuth('BAYI-42001', 'wrongpass', mockDealers);
  assert.strictEqual(res2.success, false);
  assert.strictEqual(res2.error, 'INVALID_CREDENTIALS');

  // Suspended account
  const res3 = validateDealerAuth('BAYI-99999', 'secret', mockDealers);
  assert.strictEqual(res3.success, false);
  assert.strictEqual(res3.error, 'ACCOUNT_INACTIVE');
});
