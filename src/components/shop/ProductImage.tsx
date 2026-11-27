'use client';

import { useState } from 'react';
import { DroneIcon } from '../icons';
import { safeImageUrl } from '@/lib/shop';

/** รูปสินค้าจากลิงก์ภายนอก — ถ้าโหลดไม่ได้จะแสดงไอคอนแทน */
export default function ProductImage({ src, alt, className = '' }: { src: string | null; alt: string; className?: string }) {
  const [broken, setBroken] = useState(false);
  const url = safeImageUrl(src);

  return (
    <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
      {url && !broken ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={url}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setBroken(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="grid h-full w-full place-items-center text-silver" aria-label={alt} role="img">
          <DroneIcon className="h-1/3 w-1/3" strokeWidth={1.25} />
        </div>
      )}
    </div>
  );
}
