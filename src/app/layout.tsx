import type { Metadata } from 'next';
import './globals.css';
import Script from 'next/script';

// ── Replace with your AdSense publisher ID once approved ──────────────────────
const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? 'ca-pub-XXXXXXXXXXXXXXXX';

export const metadata: Metadata = {
  title: 'GameFinder — Find Where to Watch Any Game Tonight',
  description:
    'Stop flipping between apps. GameFinder instantly shows you which streaming service or channel has every NFL, NBA, MLB, NHL, College, MLS, and EPL game airing today.',
  keywords: ['where to watch sports', 'find sports games', 'NFL streaming', 'NBA streaming', 'sports schedule', 'game finder'],
  openGraph: {
    title: 'GameFinder — Find Where to Watch Any Game Tonight',
    description: 'Instantly find which app or channel has your game — all leagues, zero guessing.',
    type: 'website',
    url: 'https://yourdomain.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GameFinder',
    description: 'Instantly find which app or channel has your game.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* AdSense — only loads once you set your publisher ID */}
        {ADSENSE_CLIENT !== 'ca-pub-XXXXXXXXXXXXXXXX' && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
      </head>
      <body>{children}</body>
    </html>
  );
}
