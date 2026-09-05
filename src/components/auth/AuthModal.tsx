/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

'use client';

import React, { useState } from 'react';
import { X, Mail, Lock, User, Sparkles, CheckCircle2, ShieldAlert } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';
import { saveLocalUser, type LocalUser } from '@/lib/supabase/mockStore';
import { logger } from '@/lib/logger';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      if (isSupabaseConfigured && supabase) {
        if (mode === 'register') {
          const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
              data: { full_name: name },
            },
          });
          if (error) throw error;
          logger.audit('USER_REGISTER_SUPABASE', `User registered via Supabase: ${email}`, {
            userId: data.user?.id,
          });
        } else {
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
          });
          if (error) throw error;
          logger.audit('USER_LOGIN_SUPABASE', `User logged in via Supabase: ${email}`, {
            userId: data.user?.id,
          });
        }
      } else {
        const localUser: LocalUser = {
          id: 'usr-' + Math.random().toString(36).substring(2, 9),
          email,
          name: name || email.split('@')[0],
          role: email.includes('admin') || email.includes('operator') ? 'operator' : 'customer',
        };
        saveLocalUser(localUser);
        logger.info('USER_LOGIN_LOCAL', `User signed in via local storage fallback: ${email}`, {
          userId: localUser.id,
        });
      }

      onSuccess?.();
      onClose();
      window.location.reload();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Giriş yapılamadı, lütfen tekrar deneyin.';
      setErrorMsg(msg);
      logger.error('AUTH_ERROR', msg);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = (role: 'customer' | 'operator') => {
    const demoUser: LocalUser = {
      id: role === 'operator' ? 'usr-op-01' : 'usr-cust-01',
      email: role === 'operator' ? 'operator@11hopem.com' : 'demo.musteri@example.com',
      name: role === 'operator' ? 'Atölye Operatörü' : 'Deneme Müşteri',
      role,
    };
    saveLocalUser(demoUser);
    logger.info('AUTH_QUICK_LOGIN', `Quick login as ${role}`, { userId: demoUser.id });
    onSuccess?.();
    onClose();
    window.location.reload();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-2xl border border-stone-200 bg-white p-6 shadow-2xl sm:p-8">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
          aria-label="Kapat"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-6 text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-900">
            <Sparkles className="h-5 w-5" />
          </div>
          <h2 className="mt-3 text-xl font-bold text-stone-900">
            {mode === 'login' ? 'Tekrar Hoş Geldiniz' : 'Yeni Hesap Oluştur'}
          </h2>
          <p className="mt-1 text-xs text-stone-500">
            Tasarımlarınızı kaydetmek ve siparişlerinizi takip etmek için giriş yapın.
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-stone-700">Ad Soyad</label>
              <div className="relative mt-1">
                <User className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ahmet Yılmaz"
                  className="w-full rounded-xl border border-stone-300 py-2 pl-9 pr-3 text-sm focus:border-amber-700 focus:outline-none focus:ring-1 focus:ring-amber-700"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-stone-700">E-Posta Adresi</label>
            <div className="relative mt-1">
              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ornek@alanadi.com"
                className="w-full rounded-xl border border-stone-300 py-2 pl-9 pr-3 text-sm focus:border-amber-700 focus:outline-none focus:ring-1 focus:ring-amber-700"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700">Şifre</label>
            <div className="relative mt-1">
              <Lock className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-stone-300 py-2 pl-9 pr-3 text-sm focus:border-amber-700 focus:outline-none focus:ring-1 focus:ring-amber-700"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-stone-900 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-stone-800 disabled:opacity-50"
          >
            {loading ? 'İşleniyor...' : mode === 'login' ? 'Giriş Yap' : 'Hesabımı Aç'}
          </button>
        </form>

        <div className="mt-4 flex items-center justify-between text-xs text-stone-500">
          <span>
            {mode === 'login' ? 'Hesabınız yok mu?' : 'Zaten hesabınız var mı?'}
          </span>
          <button
            onClick={() => {
              setMode(mode === 'login' ? 'register' : 'login');
              setErrorMsg(null);
            }}
            className="font-semibold text-amber-800 hover:underline"
          >
            {mode === 'login' ? 'Kayıt Olun' : 'Giriş Yapın'}
          </button>
        </div>

        <div className="mt-6 border-t border-stone-200 pt-4">
          <p className="text-center text-[11px] font-medium text-stone-400">Hızlı Test Girişi (Geliştirici & Operatör Modu)</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button
              onClick={() => handleQuickLogin('customer')}
              className="rounded-lg border border-stone-200 bg-stone-50 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100"
            >
              Müşteri Girişi
            </button>
            <button
              onClick={() => handleQuickLogin('operator')}
              className="rounded-lg border border-amber-200 bg-amber-50 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100"
            >
              Atölye Operatörü
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
