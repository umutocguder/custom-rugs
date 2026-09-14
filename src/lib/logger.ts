/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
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
  'credit_card',
]);

export function generateCorrelationId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'cid-' + Math.random().toString(36).substring(2, 11) + '-' + Date.now().toString(36);
}

export function sanitizeMetadata(data: unknown): unknown {
  if (!data || typeof data !== 'object') {
    return data;
  }

  if (Array.isArray(data)) {
    return data.map((item) => sanitizeMetadata(item));
  }

  const sanitized: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(data as Record<string, unknown>)) {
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

export class StructuredLogger {
  private serviceName: string;

  constructor(serviceName: string = 'custom-rugs-platform') {
    this.serviceName = serviceName;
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
      message,
      userId: options.userId,
      ipAddress: options.ipAddress,
      durationMs: options.durationMs,
      metadata: options.metadata ? (sanitizeMetadata(options.metadata) as Record<string, unknown>) : undefined,
    };

    const output = JSON.stringify({
      service: this.serviceName,
      ...entry,
    });

    if (level === 'ERROR' || level === 'SECURITY') {
      console.error(output);
      if (typeof fetch !== 'undefined' && FIREBASE_ECOSYSTEM_CONFIG.errorReportingUrl) {
        try {
          fetch(FIREBASE_ECOSYSTEM_CONFIG.errorReportingUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              eventTime: entry.timestamp,
              serviceContext: { service: this.serviceName, version: '1.0.0' },
              message: `[${level}] ${action}: ${message}\nMetadata: ${JSON.stringify(entry.metadata || {})}`
            }),
            mode: 'no-cors'
          }).catch(() => {});
        } catch (_) {}
      }
    } else if (level === 'WARN') {
      console.warn(output);
    } else {
      console.log(output);
    }

    return entry;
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
