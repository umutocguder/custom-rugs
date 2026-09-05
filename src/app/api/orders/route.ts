/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import { NextResponse } from 'next/server';
import { logger } from '@/lib/logger';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';

export async function POST(request: Request) {
  const timer = logger.startTimer();
  try {
    const body = await request.json();
    const { orderNumber, customerName, customerEmail, customerPhone, shippingAddress, items, totalAmount } = body;

    if (!orderNumber || !customerEmail || !items || !Array.isArray(items) || items.length === 0) {
      logger.warn('ORDER_API_VALIDATION_FAILED', 'Missing required order fields', {
        metadata: { body },
      });
      return NextResponse.json({ error: 'Missing required order fields' }, { status: 400 });
    }

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.from('orders').insert({
        order_number: orderNumber,
        customer_name: customerName,
        customer_email: customerEmail,
        customer_phone: customerPhone,
        shipping_address: shippingAddress,
        total_amount: totalAmount,
        currency: 'TRY',
        status: 'preparing_print',
        payment_status: 'paid',
      }).select().single();

      if (error) throw error;

      logger.audit('ORDER_API_CREATED_SUPABASE', `Order ${orderNumber} inserted to Supabase`, {
        durationMs: timer(),
        metadata: { orderId: data.id, orderNumber },
      });

      return NextResponse.json({ success: true, order: data });
    }

    logger.audit('ORDER_API_CREATED_MOCK', `Order ${orderNumber} registered in serverless memory`, {
      durationMs: timer(),
      metadata: { orderNumber, totalAmount, itemsCount: items.length },
    });

    return NextResponse.json({
      success: true,
      order: {
        id: 'ord-' + Math.random().toString(36).substring(2, 9),
        orderNumber,
        customerName,
        customerEmail,
        totalAmount,
        status: 'preparing_print',
        createdAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    logger.error('ORDER_API_ERROR', String(error), {
      durationMs: timer(),
    });
    return NextResponse.json({ error: 'Internal server error processing order' }, { status: 500 });
  }
}
