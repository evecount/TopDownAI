import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: {
    default: 'TopDownAI | Enterprise Visual Intelligence',
    template: '%s | TopDownAI',
  },
  description: 'Bespoke visual AI engines and high-fidelity datasets for global CPG brands. Engineered in Singapore.',
  metadataBase: new URL('https://topdownfood.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'TopDownAI | Enterprise Visual Intelligence',
    description: 'Proprietary visual data moats for the global food industry.',
    url: 'https://topdownfood.com',
    siteName: 'TopDownAI',
    locale: 'en_SG',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TopDownAI | Enterprise Visual Intelligence',
    description: 'Bespoke visual AI engines for CPG brands.',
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
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn('font-body antialiased')}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
