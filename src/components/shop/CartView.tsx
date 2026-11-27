'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { useCart } from './CartProvider';
import ProductImage from './ProductImage';
import { placeOrder } from '@/actions/orderActions';
import { formatPrice, MAX_QTY } from '@/lib/shop';

export default function CartView({ user }: { user: { name: string; phone: string | null } | null }) {
  const { items, ready, total, setQty, remove, clear } = useCart();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  if (!ready) return <p className="mt-8 text-muted">กำลังโหลดตะกร้า…</p>;

  if (items.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-line bg-white p-12 text-center">
        <p className="text-lg text-muted">ยังไม่มีสินค้าในตะกร้า</p>
        <Link href="/shop" className="btn-primary mt-6">
          เลือกซื้อสินค้า
        </Link>
      </div>
    );
  }

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setError(null);
    startTransition(async () => {
      const res = await placeOrder({
        items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
        name: String(fd.get('name') ?? ''),
        phone: String(fd.get('phone') ?? ''),
        address: String(fd.get('address') ?? ''),
        note: String(fd.get('note') ?? ''),
      });
      if (res.ok) {
        clear();
        router.push(`/orders/${res.orderId}?new=1`);
      } else if (res.needLogin) {
        router.push('/login?next=/cart');
      } else {
        setError(res.error);
      }
    });
  };

  return (
    <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.5fr_1fr]">
      <ul className="divide-y divide-line rounded-2xl border border-line bg-white shadow-card">
        {items.map((i) => (
          <li key={i.productId} className="flex gap-4 p-4 sm:p-5">
            <Link href={`/shop/${i.productId}`} className="shrink-0">
              <ProductImage src={i.imageUrl} alt={i.name} className="h-20 w-24 rounded-xl sm:h-24 sm:w-32" />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-start justify-between gap-3">
                <Link href={`/shop/${i.productId}`} className="font-semibold leading-snug text-charcoal hover:text-accent">
                  {i.name}
                </Link>
                <button
                  type="button"
                  onClick={() => remove(i.productId)}
                  className="shrink-0 text-sm text-muted hover:text-red-600"
                  aria-label={`ลบ ${i.name} ออกจากตะกร้า`}
                >
                  ลบ
                </button>
              </div>
              <p className="mt-1 text-sm text-muted tabular-nums">{formatPrice(i.price)} / ชิ้น</p>
              <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                <div className="flex items-center rounded-lg border border-line">
                  <button type="button" aria-label="ลดจำนวน" onClick={() => setQty(i.productId, i.quantity - 1)} disabled={i.quantity <= 1} className="h-9 w-9 text-charcoal hover:text-accent disabled:opacity-30">
                    −
                  </button>
                  <span className="w-8 text-center font-semibold tabular-nums" aria-label="จำนวน">
                    {i.quantity}
                  </span>
                  <button type="button" aria-label="เพิ่มจำนวน" onClick={() => setQty(i.productId, i.quantity + 1)} disabled={i.quantity >= MAX_QTY} className="h-9 w-9 text-charcoal hover:text-accent disabled:opacity-30">
                    +
                  </button>
                </div>
                <p className="font-bold text-charcoal tabular-nums">{formatPrice(i.price * i.quantity)}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="panel lg:sticky lg:top-28">
        <div className="flex items-baseline justify-between">
          <span className="text-muted">ยอดรวม</span>
          <span className="text-2xl font-bold text-charcoal tabular-nums">{formatPrice(total)}</span>
        </div>
        <p className="mt-1 text-xs text-muted">ค่าจัดส่งฟรี (ระบบทดลอง)</p>

        {user ? (
          <form onSubmit={onSubmit} className="mt-6 space-y-4 border-t border-line pt-6">
            <h2 className="font-semibold text-charcoal">ที่อยู่จัดส่ง</h2>
            <div>
              <label htmlFor="o-name" className="label">ชื่อผู้รับ *</label>
              <input id="o-name" name="name" required maxLength={100} defaultValue={user.name} autoComplete="name" className="input" />
            </div>
            <div>
              <label htmlFor="o-phone" className="label">เบอร์โทร *</label>
              <input id="o-phone" name="phone" type="tel" required maxLength={20} defaultValue={user.phone ?? ''} autoComplete="tel" className="input" />
            </div>
            <div>
              <label htmlFor="o-address" className="label">ที่อยู่ *</label>
              <textarea id="o-address" name="address" required minLength={10} maxLength={500} rows={3} autoComplete="street-address" placeholder="บ้านเลขที่ ถนน ตำบล อำเภอ จังหวัด รหัสไปรษณีย์" className="input resize-none" />
            </div>
            <div>
              <label htmlFor="o-note" className="label">หมายเหตุ</label>
              <input id="o-note" name="note" maxLength={500} placeholder="ไม่บังคับ" className="input" />
            </div>
            {error && (
              <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </p>
            )}
            <button type="submit" disabled={pending} className="btn-primary btn-lg w-full">
              {pending ? 'กำลังสั่งซื้อ…' : `สั่งซื้อ ${formatPrice(total)}`}
            </button>
            <p className="text-center text-xs text-muted">ระบบสั่งซื้อทดลอง — ไม่มีการตัดเงินจริง</p>
          </form>
        ) : (
          <div className="mt-6 border-t border-line pt-6 text-center">
            <p className="text-sm text-muted">เข้าสู่ระบบเพื่อสั่งซื้อและติดตามสถานะคำสั่งซื้อ</p>
            <Link href="/login?next=/cart" className="btn-primary mt-4 w-full">
              เข้าสู่ระบบเพื่อสั่งซื้อ
            </Link>
            <Link href="/register?next=/cart" className="mt-3 inline-block text-sm font-semibold text-accent hover:text-accent-dark">
              ยังไม่มีบัญชี? สมัครสมาชิก
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
