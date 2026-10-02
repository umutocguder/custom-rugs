/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {
  createRugBackup,
  verifyRugBackupIntegrity,
  restoreRugFromBackup,
  LATEST_BACKUP_PATH,
  CHECKSUM_LOG_PATH
} from '../src/lib/backupService.js';

test('Custom Rugs Backup: createRugBackup generates verified snapshot and checksums', () => {
  const meta = createRugBackup();
  assert.ok(meta.sha256, 'SHA256 must be present');
  assert.ok(meta.productsCount > 0, 'Products count must be greater than zero');
  assert.ok(meta.dealersCount > 0, 'Dealers count must be greater than zero');
  assert.ok(fs.existsSync(LATEST_BACKUP_PATH), 'Latest backup file must exist');
  assert.ok(fs.existsSync(CHECKSUM_LOG_PATH), 'Checksums log must exist');

  const content = fs.readFileSync(LATEST_BACKUP_PATH, 'utf-8');
  const computedHash = crypto.createHash('sha256').update(content).digest('hex');
  assert.strictEqual(computedHash, meta.sha256, 'SHA256 must match file content');
});

test('Custom Rugs Backup: verifyRugBackupIntegrity validates active backup file', () => {
  const isValid = verifyRugBackupIntegrity();
  assert.strictEqual(isValid, true, 'Backup integrity should be valid');
});

test('Custom Rugs Backup: restoreRugFromBackup parses and returns valid catalog and dealer data', () => {
  const restored = restoreRugFromBackup();
  assert.ok(Array.isArray(restored.catalog), 'Catalog must be an array');
  assert.ok(restored.catalog.length > 0, 'Catalog must not be empty');
  assert.ok(Array.isArray(restored.dealers), 'Dealers must be an array');
  assert.ok(restored.dealers.length > 0, 'Dealers must not be empty');
});
