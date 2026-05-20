import React from 'react';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CookieConsent from '@/components/CookieConsent';
import '@/styles/globals.css';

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
  title: 'AATITHYA360 | Luxury Travel, Bespoke Tours & Palatial Resorts India',
  description:
    'AATITHYA360 is India\'s premier travel platform offering Heritage Palace Expeditions, Spa Wellness Retreats, custom group itineraries, boutique hotel bookings, and authentic regional content curated by expert authors.',
  metadataBase: new URL('https://aatithya360.com'),
  keywords: ['luxury tours', 'heritage hotels', 'custom itineraries', 'group travel', 'Rajasthan palaces', 'Kerala backwaters', 'luxury travel India'],
  openGraph: {
    title: 'AATITHYA360 | Luxury Travel & Group Experiences',
    description: 'Immersive regional itineraries, palatial hospitality, and curated group expeditions.',
    url: 'https://aatithya360.com',
    siteName: 'AATITHYA360',
    images: [
      {
        url: '/logo.png',
        width: 800,
        height: 800,
        alt: 'AATITHYA360 Premium Luxury Emblem',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AATITHYA360 | Luxury Travel & Bespoke Tours',
    description: 'Premium regional itineraries and palatial hospitality suites.',
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <head>
        <link rel="icon" href="/logo.png" />
      </head>
      <body className="font-sans antialiased bg-background text-foreground flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
