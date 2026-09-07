/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import AppShell from '@/components/layout/AppShell';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Artisan Rugs & Custom Merch | Kişiye Özel Baskı ve Halı Platformu',
  description: 'Kendi fotoğrafınızı veya tasarımınızı yükleyin; halı, seramik kupa, kapı paspası ve kanvas tabloya 300 DPI kalitesinde basalım. 11hopem güvencesiyle.',
  authors: [{ name: '11hopem (11 Hopem Software Ltd. Şti.)', url: 'https://11hopem-software.vercel.app' }],
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://custom-rugs.vercel.app'),
  openGraph: {
    title: 'Artisan Rugs & Custom Print-on-Demand',
    description: 'Kişiselleştirilebilir halı, kupa ve özel tasarım ürünler',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body className="antialiased selection:bg-amber-200 selection:text-amber-950 font-sans bg-[#FAF7F2] text-stone-900 min-h-screen">
        <CartProvider>
          <AppShell>{children}</AppShell>
        </CartProvider>
      </body>
    </html>
  );
}
