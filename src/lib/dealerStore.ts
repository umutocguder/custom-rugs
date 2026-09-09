/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import { useState, useEffect, useCallback } from 'react';
import type { DealerAccount, DealerApplication } from '@/types';

const DEALER_SESSION_KEY = 'asanat_active_dealer_session';
const DEALER_APPS_KEY = 'asanat_dealer_applications_v1';
const DEALER_EVENT_NAME = 'asanat_dealer_session_changed';

export const DEMO_DEALERS: (DealerAccount & { password: string })[] = [
  {
    id: 'dlr-01',
    dealerCode: 'BAYI-42001',
    password: 'asanat2026',
    companyName: 'Konya Saray Halı & Mobilya A.Ş.',
    contactPerson: 'Mehmet Çetinkaya',
    phone: '0532 999 42 01',
    email: 'sarayhali42@gmail.com',
    city: 'Konya',
    taxNumber: '4201928374',
    discountRate: 0.35, // %35 Toptan Bayi İskontosu
    status: 'active',
    createdAt: '2026-01-15T10:00:00Z',
  },
  {
    id: 'dlr-02',
    dealerCode: 'BAYI-34015',
    password: 'asanat2026',
    companyName: 'İstanbul Boğaziçi Mimarlık & Dekorasyon',
    contactPerson: 'Selin Aksoy',
    phone: '0533 888 34 15',
    email: 'selin@bogazicimimarlik.com',
    city: 'İstanbul',
    taxNumber: '3409182736',
    discountRate: 0.30, // %30 Toptan Bayi İskontosu
    status: 'active',
    createdAt: '2026-02-20T14:30:00Z',
  },
  {
    id: 'dlr-03',
    dealerCode: 'BAYI-06012',
    password: 'asanat2026',
    companyName: 'Ankara Çankaya Prestij Tasarım',
    contactPerson: 'Murat Güven',
    phone: '0535 777 06 12',
    email: 'murat@cankayatasarim.com',
    city: 'Ankara',
    taxNumber: '0601827364',
    discountRate: 0.25, // %25 Toptan Bayi İskontosu
    status: 'active',
    createdAt: '2026-03-05T09:15:00Z',
  },
];

export function getStoredDealer(): DealerAccount | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(DEALER_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as DealerAccount;
  } catch {
    return null;
  }
}

export function loginDealer(dealerCode: string, password: string): { success: boolean; error?: string; dealer?: DealerAccount } {
  const cleanCode = dealerCode.trim().toUpperCase();
  const cleanPass = password.trim();

  const found = DEMO_DEALERS.find(
    (d) => d.dealerCode === cleanCode && d.password === cleanPass
  );

  if (!found) {
    return { success: false, error: 'Geçersiz Bayi Kodu veya Şifre girdiniz. Lütfen bilgilerinizi kontrol ediniz.' };
  }

  if (found.status !== 'active') {
    return { success: false, error: 'Bayilik hesabınız şu anda aktif değildir. Lütfen merkezimizle iletişime geçiniz.' };
  }

  const { password: _, ...dealerData } = found;
  if (typeof window !== 'undefined') {
    localStorage.setItem(DEALER_SESSION_KEY, JSON.stringify(dealerData));
    window.dispatchEvent(new Event(DEALER_EVENT_NAME));
  }

  return { success: true, dealer: dealerData };
}

export function logoutDealer(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(DEALER_SESSION_KEY);
  window.dispatchEvent(new Event(DEALER_EVENT_NAME));
}

export function getDealerApplications(): DealerApplication[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(DEALER_APPS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as DealerApplication[];
  } catch {
    return [];
  }
}

export function submitDealerApplication(
  app: Omit<DealerApplication, 'id' | 'status' | 'createdAt'>
): DealerApplication {
  const newApp: DealerApplication = {
    ...app,
    id: `app-${Date.now().toString(36)}`,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  const current = getDealerApplications();
  const updated = [newApp, ...current];

  if (typeof window !== 'undefined') {
    localStorage.setItem(DEALER_APPS_KEY, JSON.stringify(updated));
  }

  return newApp;
}

export function useDealer() {
  const [dealer, setDealer] = useState<DealerAccount | null>(() => getStoredDealer());

  const reload = useCallback(() => {
    setDealer(getStoredDealer());
  }, []);

  useEffect(() => {
    reload();

    const handleStorage = (e: StorageEvent) => {
      if (e.key === DEALER_SESSION_KEY) {
        reload();
      }
    };

    const handleCustom = () => {
      reload();
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener(DEALER_EVENT_NAME, handleCustom);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(DEALER_EVENT_NAME, handleCustom);
    };
  }, [reload]);

  return {
    dealer,
    isDealer: !!dealer,
    login: loginDealer,
    logout: logoutDealer,
    reload,
  };
}
