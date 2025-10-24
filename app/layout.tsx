import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import type { ReactNode } from 'react';

const inter = Inter({ subsets: ['latin'] });

const siteUrl = 'https://www.nextmind.co.nz';
const siteTitle = 'AI Automation for NZ Businesses | nextMind';
const siteDescription =
  'nextMind builds and maintains AI-powered automations for New Zealand businesses. Reclaim hours from admin, reporting, and customer communication with a free automation audit.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: '%s | nextMind'
  },
  description: siteDescription,
  applicationName: 'nextMind',
  keywords: [
    'AI automation New Zealand',
    'automation agency NZ',
    'n8n experts',
    'workflow automation',
    'nextMind'
  ],
  alternates: {
    canonical: siteUrl
  },
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: 'nextMind',
    locale: 'en_NZ',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription
  },
  category: 'technology'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
