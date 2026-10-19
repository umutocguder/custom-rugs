/**
 * Created by 11Hopem
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import test from 'node:test';
import assert from 'node:assert';
import { sanitizeMetadata, toFirestoreFields, StructuredLogger } from '../src/lib/logger.ts';
import { FIREBASE_ECOSYSTEM_CONFIG } from '../src/telemetry/firebaseConfig.ts';

test('FIREBASE_ECOSYSTEM_CONFIG has valid project credentials', () => {
  assert.strictEqual(FIREBASE_ECOSYSTEM_CONFIG.projectId, 'hopem-software-cloud');
  assert.strictEqual(FIREBASE_ECOSYSTEM_CONFIG.account, 'umutocgdr@gmail.com');
});

test('Sanitizer redacts passwords, TCKN and payment tokens', () => {
  const payload = {
    userId: 'usr-123',
    password: 'supersecretpassword123',
    token: 'jwt-bearer-xyz',
    credit_card: '4543-1234-5678-9012',
    productName: 'Living Room Rug',
    userTckn: '12345678901',
    note: 'Customer with TCKN 23456789012 called'
  };

  const clean = sanitizeMetadata(payload);
  assert.strictEqual(clean.userId, 'usr-123');
  assert.strictEqual(clean.productName, 'Living Room Rug');
  assert.strictEqual(clean.password, '***REDACTED***');
  assert.strictEqual(clean.token, '***REDACTED***');
  assert.strictEqual(clean.credit_card, '***REDACTED***');
  assert.strictEqual(clean.userTckn.includes('REDACTED'), true);
  assert.strictEqual(clean.note.includes('***TCKN_REDACTED***'), true);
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

test('toFirestoreFields maps types to Firestore REST format', () => {
  const sample = {
    sku: 'RUG-001',
    width: 200,
    price: 1450.5,
    custom: true,
    deleted: null
  };
  const fields = toFirestoreFields(sample);
  assert.strictEqual(fields.sku.stringValue, 'RUG-001');
  assert.strictEqual(fields.width.integerValue, '200');
  assert.strictEqual(fields.price.doubleValue, 1450.5);
  assert.strictEqual(fields.custom.booleanValue, true);
  assert.strictEqual(fields.deleted.nullValue, null);
});

test('StructuredLogger records events into inMemoryBuffer', () => {
  const logger = new StructuredLogger('rugs-test');
  const log = logger.info('CART_ADD', 'Product added to bag', { metadata: { rugId: 'r1' } });
  assert.strictEqual(log.action, 'CART_ADD');
  assert.strictEqual(log.level, 'INFO');
  assert.strictEqual(logger.inMemoryBuffer.length, 1);
});
