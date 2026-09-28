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
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://custom-rugs.vercel.app'),
  title: 'Custom Rugs | Kişiye Özel Baskılı Halı, Kilim ve Merch Atölyesi',
  description: 'Kendi fotoğrafınızı veya özel tasarımınızı yükleyin; halı, kilim, seramik kupa, kapı paspası ve kanvas tabloya 300 DPI kalitesinde basalım. 11hopem güvencesiyle.',
  keywords: ['custom rugs', 'özel tasarım halı', 'baskılı kilim', 'kişiye özel halı', 'print on demand', 'halı tasarım stüdyosu'],
  authors: [{ name: '11hopem Software Ltd. Şti.', url: 'https://11hopem-software.vercel.app' }],
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' }
    ],
    shortcut: '/favicon.ico',
    apple: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    siteName: 'Custom Rugs Atelier',
    title: 'Custom Rugs | Kişiye Özel Baskılı Halı & Tasarım Atölyesi',
    description: 'Kişiselleştirilebilir halı, kilim, kupa ve özel tasarım print-on-demand ürünler.',
    url: 'https://custom-rugs.vercel.app',
    images: [{ url: '/og-image.png', width: 512, height: 512, alt: 'Custom Rugs Logo' }],
    locale: 'tr_TR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom Rugs | Kişiye Özel Baskılı Halı & Tasarım Atölyesi',
    description: 'Kişiselleştirilebilir halı ve özel tasarım print-on-demand platformu.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Store',
    'name': 'Custom Rugs Atelier',
    'description': 'Kişiye özel baskılı halı, kilim ve tasarım ürünleri atölyesi.',
    'url': 'https://custom-rugs.vercel.app',
    'logo': 'https://custom-rugs.vercel.app/favicon.svg',
    'image': 'https://custom-rugs.vercel.app/og-image.png',
    'priceRange': '₺₺',
  };

  return (
    <html lang="tr" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased selection:bg-amber-200 selection:text-amber-950 font-sans bg-[#FAF7F2] text-stone-900 min-h-screen">
        <CartProvider>
          <AppShell>{children}</AppShell>
        </CartProvider>
      </body>
    </html>
  );
}
