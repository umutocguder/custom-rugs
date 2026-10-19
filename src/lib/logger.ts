/**
 * Created by 11Hopem
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import type { LogLevel, StructuredLog } from '@/types';
import { FIREBASE_ECOSYSTEM_CONFIG } from '../telemetry/firebaseConfig';

const SENSITIVE_KEYS = new Set([
  'password',
  'token',
  'authorization',
  'secret',
  'apikey',
  'api_key',
  'cardnumber',
  'cvv',
  'cvc',
  'pin',
  'tckn',
  'credit_card',
]);

const TCKN_REGEX = /\b[1-9]\d{10}\b/g;
const CREDIT_CARD_REGEX = /\b(?:\d{4}[ -]?){3}\d{4}\b/g;
const BEARER_REGEX = /Bearer\s+[A-Za-z0-9\-._~+/]+=*/gi;

export function generateCorrelationId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'cid-' + Math.random().toString(36).substring(2, 11) + '-' + Date.now().toString(36);
}

export function sanitizeMetadata(data: unknown): unknown {
  if (data === null || data === undefined) {
    return data;
  }

  if (typeof data === 'string') {
    return data
      .replace(BEARER_REGEX, 'Bearer ***REDACTED***')
      .replace(CREDIT_CARD_REGEX, '***CARD_REDACTED***')
      .replace(TCKN_REGEX, '***TCKN_REDACTED***');
  }

  if (Array.isArray(data)) {
    return data.map((item) => sanitizeMetadata(item));
  }

  if (typeof data === 'object') {
    const sanitized: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(data as Record<string, unknown>)) {
      const lowerKey = key.toLowerCase();
      if (SENSITIVE_KEYS.has(lowerKey)) {
        sanitized[key] = '***REDACTED***';
      } else {
        sanitized[key] = sanitizeMetadata(value);
      }
    }
    return sanitized;
  }

  return data;
}

export function toFirestoreFields(obj: Record<string, unknown>): Record<string, unknown> {
  const fields: Record<string, unknown> = {};
  if (!obj || typeof obj !== 'object') return fields;

  for (const [key, val] of Object.entries(obj)) {
    if (val === undefined || val === null) {
      fields[key] = { nullValue: null };
    } else if (typeof val === 'boolean') {
      fields[key] = { booleanValue: val };
    } else if (typeof val === 'number') {
      if (Number.isInteger(val)) {
        fields[key] = { integerValue: String(val) };
      } else {
        fields[key] = { doubleValue: val };
      }
    } else if (typeof val === 'string') {
      fields[key] = { stringValue: val.substring(0, 1000) };
    } else if (typeof val === 'object') {
      try {
        fields[key] = { stringValue: JSON.stringify(val).substring(0, 1000) };
      } catch {
        fields[key] = { stringValue: '[Circular/Unserializable]' };
      }
    }
  }
  return fields;
}

export class StructuredLogger {
  private serviceName: string;
  public inMemoryBuffer: StructuredLog[] = [];
  public offlineQueue: Array<{ url: string; payload: unknown }> = [];

  constructor(serviceName: string = 'custom-rugs-platform') {
    this.serviceName = serviceName;

    if (typeof window !== 'undefined') {
      window.addEventListener('online', () => {
        this.flushOfflineQueue();
      });
    }
  }

  public log(
    level: LogLevel,
    action: string,
    message: string,
    options: {
      correlationId?: string;
      userId?: string;
      ipAddress?: string;
      durationMs?: number;
      metadata?: Record<string, unknown>;
    } = {}
  ): StructuredLog {
    const entry: StructuredLog = {
      timestamp: new Date().toISOString(),
      level,
      correlationId: options.correlationId || generateCorrelationId(),
      action,
      message: typeof message === 'string' ? (sanitizeMetadata(message) as string) : message,
      userId: options.userId,
      ipAddress: options.ipAddress,
      durationMs: options.durationMs,
      metadata: options.metadata ? (sanitizeMetadata(options.metadata) as Record<string, unknown>) : undefined,
    };

    this.inMemoryBuffer.push(entry);
    if (this.inMemoryBuffer.length > 100) {
      this.inMemoryBuffer.shift();
    }

    const output = JSON.stringify({
      service: this.serviceName,
      ...entry,
    });

    if (level === 'ERROR' || level === 'SECURITY') {
      console.error(output);
    } else if (level === 'WARN') {
      console.warn(output);
    } else {
      console.log(output);
    }

    this.dispatchToFirestore(entry);

    return entry;
  }

  private dispatchToFirestore(entry: StructuredLog): void {
    if (typeof fetch === 'undefined' || !FIREBASE_ECOSYSTEM_CONFIG.apiKey) {
      return;
    }

    try {
      const collection = entry.level === 'SECURITY' ? 'security_audit_logs' : (entry.level === 'ERROR' ? 'app_logs' : 'telemetry_logs');
      const firestoreUrl = `${FIREBASE_ECOSYSTEM_CONFIG.firestoreBaseUrl}/${collection}?key=${FIREBASE_ECOSYSTEM_CONFIG.apiKey}`;
      const payload = {
        fields: toFirestoreFields({
          event: `${collection.toUpperCase()}_${entry.level}`,
          timestamp: entry.timestamp,
          projectId: FIREBASE_ECOSYSTEM_CONFIG.projectId,
          appId: FIREBASE_ECOSYSTEM_CONFIG.appId,
          appName: this.serviceName,
          logLevel: entry.level,
          action: entry.action,
          message: entry.message,
          correlationId: entry.correlationId,
          metadata: entry.metadata
        })
      };

      fetch(firestoreUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true
      }).catch(() => {
        this.offlineQueue.push({ url: firestoreUrl, payload });
      });
    } catch (_) {}
  }

  public flushOfflineQueue(): void {
    if (typeof fetch === 'undefined' || this.offlineQueue.length === 0) return;
    const items = [...this.offlineQueue];
    this.offlineQueue = [];
    for (const item of items) {
      fetch(item.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item.payload),
        keepalive: true
      }).catch(() => {
        this.offlineQueue.push(item);
      });
    }
  }

  public info(action: string, message: string, options?: Parameters<StructuredLogger['log']>[3]): StructuredLog {
    return this.log('INFO', action, message, options);
  }

  public warn(action: string, message: string, options?: Parameters<StructuredLogger['log']>[3]): StructuredLog {
    return this.log('WARN', action, message, options);
  }

  public error(action: string, message: string, options?: Parameters<StructuredLogger['log']>[3]): StructuredLog {
    return this.log('ERROR', action, message, options);
  }

  public security(action: string, message: string, options?: Parameters<StructuredLogger['log']>[3]): StructuredLog {
    return this.log('SECURITY', action, message, options);
  }

  public audit(action: string, message: string, options?: Parameters<StructuredLogger['log']>[3]): StructuredLog {
    return this.log('AUDIT', action, message, options);
  }

  public startTimer(): () => number {
    const start = Date.now();
    return () => Date.now() - start;
  }
}

export const logger = new StructuredLogger();
