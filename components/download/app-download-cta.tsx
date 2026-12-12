'use client';

import { useEffect, useState } from 'react';
import { Smartphone } from 'lucide-react';
import { detectDevicePlatform, type DevicePlatform } from '@/lib/device-platform';

export function AppDownloadCta({
  className,
  label = 'Try our app',
  showIcon = true,
}: {
  className?: string;
  label?: string;
  showIcon?: boolean;
}) {
  const [platform, setPlatform] = useState<DevicePlatform>('desktop');

  useEffect(() => {
    setPlatform(detectDevicePlatform());
  }, []);

  const href =
    platform === 'android'
      ? '/download/android'
      : platform === 'ios'
        ? '/download#ios'
        : '/download';

  return (
    <a className={className} href={href} data-platform={platform}>
      {showIcon ? <Smartphone size={15} aria-hidden="true" /> : null}
      <span>{label}</span>
    </a>
  );
}
