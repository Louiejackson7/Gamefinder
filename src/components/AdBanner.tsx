'use client';

import { useEffect } from 'react';

// Replace YOUR_ADSENSE_CLIENT_ID with your actual AdSense publisher ID (ca-pub-XXXXXXXXXXXXXXXX)
const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? 'ca-pub-XXXXXXXXXXXXXXXX';

interface AdBannerProps {
  slot: string;           // The ad unit slot ID from your AdSense dashboard
  format?: 'auto' | 'rectangle' | 'horizontal' | 'vertical';
  fullWidth?: boolean;
  className?: string;
}

export default function AdBanner({ slot, format = 'auto', fullWidth = false, className = '' }: AdBannerProps) {
  useEffect(() => {
    try {
      // Push the ad after mount
      ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
    } catch (_) {}
  }, []);

  if (ADSENSE_CLIENT === 'ca-pub-XXXXXXXXXXXXXXXX') {
    // Placeholder shown in dev / before AdSense is configured
    return (
      <div className={`flex items-center justify-center bg-slate-800/50 border border-slate-700 rounded-lg text-slate-500 text-xs font-medium ${className}`}>
        📢 Ad Slot — configure AdSense client ID
      </div>
    );
  }

  return (
    <div className={className}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={fullWidth ? 'true' : 'false'}
      />
    </div>
  );
}
