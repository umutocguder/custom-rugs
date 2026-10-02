/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { PRODUCTS } from './mockData.ts';
import { DEMO_DEALERS } from './dealerStore.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../..');

export const DATA_DIR = path.join(ROOT_DIR, 'data');
export const BACKUP_DIR = path.join(DATA_DIR, 'backups');
export const LATEST_BACKUP_PATH = path.join(BACKUP_DIR, 'custom_rugs_latest_backup.json');
export const CHECKSUM_LOG_PATH = path.join(BACKUP_DIR, 'custom_rugs_checksums.json');
export const MIGRATIONS_DIR = path.join(ROOT_DIR, 'supabase', 'migrations');

export function createRugBackup(customProducts = null, customDealers = null) {
  const products = customProducts || PRODUCTS;
  const dealers = customDealers || DEMO_DEALERS;

  let schemaContent = '';
  const schemaFile = path.join(MIGRATIONS_DIR, '20260905000000_initial_schema.sql');
  if (fs.existsSync(schemaFile)) {
    schemaContent = fs.readFileSync(schemaFile, 'utf-8');
  }

  const payload = {
    version: '1.0.0',
    platform: 'Custom Rugs & Artisan POD',
    timestamp: new Date().toISOString(),
    counts: {
      products: products.length,
      dealers: dealers.length
    },
    catalog: products,
    dealers: dealers.map(d => ({
      id: d.id,
      dealerCode: d.dealerCode,
      companyName: d.companyName,
      contactPerson: d.contactPerson,
      city: d.city,
      discountRate: d.discountRate,
      status: d.status
    })),
    schema: {
      available: !!schemaContent,
      length: schemaContent.length,
      sha256: schemaContent ? crypto.createHash('sha256').update(schemaContent).digest('hex') : null
    }
  };

  const rawJson = JSON.stringify(payload, null, 2);

  if (!fs.existsSync(BACKUP_DIR)) {
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
  }

  const sha256 = crypto.createHash('sha256').update(rawJson).digest('hex');
  const dateStr = new Date().toISOString().replace(/[:.]/g, '-');
  const timestampedPath = path.join(BACKUP_DIR, `custom_rugs_backup_${dateStr}.json`);

  fs.writeFileSync(timestampedPath, rawJson, 'utf-8');
  fs.writeFileSync(LATEST_BACKUP_PATH, rawJson, 'utf-8');

  const metadata = {
    timestamp: new Date().toISOString(),
    productsCount: products.length,
    dealersCount: dealers.length,
    sha256,
    fileSize: Buffer.byteLength(rawJson, 'utf-8'),
    backupFile: path.basename(timestampedPath),
    latestBackupFile: path.basename(LATEST_BACKUP_PATH)
  };

  let checksumLog = [];
  if (fs.existsSync(CHECKSUM_LOG_PATH)) {
    try {
      checksumLog = JSON.parse(fs.readFileSync(CHECKSUM_LOG_PATH, 'utf-8'));
      if (!Array.isArray(checksumLog)) checksumLog = [];
    } catch {
      checksumLog = [];
    }
  }

  checksumLog.unshift(metadata);
  if (checksumLog.length > 30) checksumLog = checksumLog.slice(0, 30);
  fs.writeFileSync(CHECKSUM_LOG_PATH, JSON.stringify(checksumLog, null, 2), 'utf-8');

  return metadata;
}

export function verifyRugBackupIntegrity() {
  if (!fs.existsSync(LATEST_BACKUP_PATH)) return false;

  try {
    const raw = fs.readFileSync(LATEST_BACKUP_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return !!(
      Array.isArray(parsed.catalog) &&
      parsed.catalog.length > 0 &&
      Array.isArray(parsed.dealers) &&
      parsed.dealers.length > 0
    );
  } catch {
    return false;
  }
}

export function restoreRugFromBackup() {
  if (!fs.existsSync(LATEST_BACKUP_PATH)) {
    throw new Error('Latest backup file does not exist');
  }

  const raw = fs.readFileSync(LATEST_BACKUP_PATH, 'utf-8');
  const parsed = JSON.parse(raw);

  if (!parsed.catalog || !Array.isArray(parsed.catalog)) {
    throw new Error('Corrupted or invalid rug backup');
  }

  return {
    catalog: parsed.catalog,
    dealers: parsed.dealers,
    schema: parsed.schema
  };
}
