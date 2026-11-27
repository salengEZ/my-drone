'use client';

import Link from 'next/link';
import { useCart } from './CartProvider';

/** ปุ่มตะกร้าบนเมนู พร้อมจำนวนสินค้า */
export default function CartButton({ dark, onClick }: { dark: boolean; onClick?: () => void }) {
  const { count, ready } = useCart();
  return (
    <Link
      href="/cart"
      onClick={onClick}
      aria-label={`ตะกร้าสินค้า${ready && count ? ` (${count} ชิ้น)` : ''}`}
      className={`relative grid h-11 w-11 place-items-center rounded-xl transition-colors ${
        dark ? 'text-white hover:bg-white/10' : 'text-charcoal hover:bg-charcoal/5'
      }`}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20.5 8H6.2" />
        <circle cx="9.5" cy="19.5" r="1.3" />
        <circle cx="17" cy="19.5" r="1.3" />
      </svg>
      {ready && count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold text-white tabular-nums">
          {count > 99 ? '99+' : count}
        </span>
      )}
    </Link>
  );
}
