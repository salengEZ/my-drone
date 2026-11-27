'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useCart } from './CartProvider';
import { CheckIcon } from '../icons';
import { MAX_QTY } from '@/lib/shop';

type Props = {
  product: { id: number; name: string; price: number; imageUrl: string | null; inStock: boolean };
  /** แสดงช่องเลือกจำนวน (หน้ารายละเอียดสินค้า) */
  withQuantity?: boolean;
  className?: string;
};

export default function AddToCartButton({ product, withQuantity = false, className = '' }: Props) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 2000);
    return () => clearTimeout(t);
  }, [added]);

  if (!product.inStock) {
    return (
      <button type="button" disabled className={`btn w-full cursor-not-allowed bg-slate-100 text-muted ${className}`}>
        สินค้าหมด
      </button>
    );
  }

  const onAdd = () => {
    add({ productId: product.id, name: product.name, price: product.price, imageUrl: product.imageUrl }, qty);
    setAdded(true);
  };

  return (
    <div className={className}>
      <div className="flex gap-3">
        {withQuantity && (
          <div className="flex items-center rounded-xl border border-line bg-white">
            <button type="button" aria-label="ลดจำนวน" onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-12 w-11 text-lg text-charcoal hover:text-accent">
              −
            </button>
            <input
              aria-label="จำนวน"
              inputMode="numeric"
              value={qty}
              onChange={(e) => {
                const n = parseInt(e.target.value.replace(/\D/g, ''), 10);
                setQty(Number.isFinite(n) ? Math.max(1, Math.min(MAX_QTY, n)) : 1);
              }}
              className="w-10 bg-transparent text-center font-semibold tabular-nums text-charcoal focus:outline-none"
            />
            <button type="button" aria-label="เพิ่มจำนวน" onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))} className="h-12 w-11 text-lg text-charcoal hover:text-accent">
              +
            </button>
          </div>
        )}
        <button type="button" onClick={onAdd} className="btn-primary flex-1">
          {added ? (
            <>
              <CheckIcon className="h-5 w-5" strokeWidth={2.5} /> เพิ่มลงตะกร้าแล้ว
            </>
          ) : (
            'ใส่ตะกร้า'
          )}
        </button>
      </div>
      {added && withQuantity && (
        <p className="mt-3 text-sm text-muted" role="status">
          <Link href="/cart" className="font-semibold text-accent hover:text-accent-dark">
            ไปที่ตะกร้า →
          </Link>
        </p>
      )}
    </div>
  );
}
