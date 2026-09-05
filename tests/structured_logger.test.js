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

const SENSITIVE_KEYS = new Set([
  'password',
  'token',
  'authorization',
  'secret',
  'apikey',
  'api_key',
  'cardnumber',
  'cvv',
  'credit_card',
]);

function sanitizeMetadata(data) {
  if (!data || typeof data !== 'object') return data;
  if (Array.isArray(data)) return data.map((item) => sanitizeMetadata(item));

  const sanitized = {};
  for (const [key, value] of Object.entries(data)) {
    const lowerKey = key.toLowerCase();
    if (SENSITIVE_KEYS.has(lowerKey)) {
      sanitized[key] = '***REDACTED***';
    } else if (typeof value === 'object' && value !== null) {
      sanitized[key] = sanitizeMetadata(value);
    } else {
      sanitized[key] = value;
    }
  }
  return sanitized;
}

test('Sanitizer redacts passwords and payment tokens', () => {
  const payload = {
    userId: 'usr-123',
    password: 'supersecretpassword123',
    token: 'jwt-bearer-xyz',
    credit_card: '4543-1234-5678-9012',
    productName: 'Living Room Rug',
  };

  const clean = sanitizeMetadata(payload);
  assert.strictEqual(clean.userId, 'usr-123');
  assert.strictEqual(clean.productName, 'Living Room Rug');
  assert.strictEqual(clean.password, '***REDACTED***');
  assert.strictEqual(clean.token, '***REDACTED***');
  assert.strictEqual(clean.credit_card, '***REDACTED***');
});

test('Sanitizer handles nested metadata objects', () => {
  const nested = {
    user: {
      email: 'customer@example.com',
      apiKey: 'secret_live_key_99',
    },
  };
  const clean = sanitizeMetadata(nested);
  assert.strictEqual(clean.user.email, 'customer@example.com');
  assert.strictEqual(clean.user.apiKey, '***REDACTED***');
});
