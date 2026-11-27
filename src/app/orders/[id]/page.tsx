import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductImage from '@/components/shop/ProductImage';
import OrderStatusBadge from '@/components/shop/OrderStatusBadge';
import ConfirmButton from '@/components/forms/ConfirmButton';
import { CheckIcon } from '@/components/icons';
import { cancelOrder } from '@/actions/orderActions';
import { getCurrentUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { formatDateTime } from '@/lib/format';
import { formatPrice, ORDER_STATUS, orderNumber } from '@/lib/shop';

export const metadata: Metadata = { title: 'คำสั่งซื้อ | MY DRONE', robots: { index: false } };

const STEPS = ['PREPARING', 'SHIPPED', 'DELIVERED'] as const;

export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ new?: string }>;
}) {
  const { id } = await params;
  const isNew = (await searchParams).new === '1';
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=/orders/${encodeURIComponent(id)}`);

  const orderId = Number(id);
  const order = Number.isInteger(orderId)
    ? await prisma.order.findUnique({ where: { id: orderId }, include: { items: true } })
    : null;
  // ลูกค้าดูได้เฉพาะคำสั่งซื้อของตัวเอง (แอดมินดูได้ทุกรายการ)
  if (!order || (order.userId !== user.id && user.role !== 'ADMIN')) notFound();

  const stepIndex = STEPS.indexOf(order.status as (typeof STEPS)[number]);
  const cancelled = order.status === 'CANCELLED';

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-offwhite px-6 pb-24 pt-28 md:pt-32">
        <div className="container-x max-w-3xl">
          {isNew && (
            <div role="status" className="mb-6 flex items-start gap-3 rounded-2xl bg-emerald-50 p-5 text-emerald-800">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-600 text-white">
                <CheckIcon className="h-4 w-4" strokeWidth={3} />
              </span>
              <div>
                <p className="font-semibold">สั่งซื้อสำเร็จ!</p>
                <p className="text-sm">ร้านได้รับคำสั่งซื้อแล้ว และกำลังเตรียมสินค้าให้คุณ</p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm text-muted">คำสั่งซื้อ</p>
              <h1 className="text-3xl font-bold text-charcoal">{orderNumber(order.id)}</h1>
              <p className="mt-1 text-sm text-muted">สั่งเมื่อ {formatDateTime(order.createdAt)}</p>
            </div>
            <OrderStatusBadge status={order.status} />
          </div>

          {/* ขั้นตอนสถานะ */}
          <section className="panel mt-6" aria-label="สถานะคำสั่งซื้อ">
            {cancelled ? (
              <p className="text-center font-semibold text-muted">คำสั่งซื้อนี้ถูกยกเลิกแล้ว</p>
            ) : (
              <>
                <ol className="grid grid-cols-3 gap-2">
                  {STEPS.map((s, i) => {
                    const done = i <= stepIndex;
                    return (
                      <li key={s} className="flex flex-col items-center text-center">
                        <span
                          className={`grid h-10 w-10 place-items-center rounded-full text-sm font-bold ${
                            done ? 'bg-accent text-white' : 'bg-slate-100 text-silver'
                          } ${i === stepIndex ? 'ring-4 ring-accent/20' : ''}`}
                        >
                          {i < stepIndex ? <CheckIcon className="h-5 w-5" strokeWidth={2.5} /> : i + 1}
                        </span>
                        <span className={`mt-2 text-xs font-medium sm:text-sm ${done ? 'text-charcoal' : 'text-muted'}`}>
                          {ORDER_STATUS[s].label}
                        </span>
                      </li>
                    );
                  })}
                </ol>
                {order.status === 'PREPARING' && (
                  <p className="mt-5 rounded-xl bg-accent-soft p-4 text-center text-sm text-accent">
                    📦 ร้านกำลังเตรียมสินค้าของคุณ เมื่อจัดส่งแล้วสถานะจะเปลี่ยนให้อัตโนมัติ
                  </p>
                )}
              </>
            )}
          </section>

          <section className="panel mt-6">
            <h2 className="font-semibold text-charcoal">รายการสินค้า</h2>
            <ul className="mt-4 divide-y divide-line">
              {order.items.map((it) => (
                <li key={it.id} className="flex items-center gap-4 py-3">
                  <ProductImage src={it.imageUrl} alt={it.name} className="h-14 w-16 shrink-0 rounded-lg" />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-charcoal">{it.name}</p>
                    <p className="text-sm text-muted tabular-nums">
                      {formatPrice(it.price)} × {it.quantity}
                    </p>
                  </div>
                  <p className="font-semibold tabular-nums">{formatPrice(it.price * it.quantity)}</p>
                </li>
              ))}
            </ul>
            <div className="mt-2 flex justify-between border-t border-line pt-4 text-lg font-bold">
              <span>ยอดรวม</span>
              <span className="tabular-nums">{formatPrice(order.total)}</span>
            </div>
          </section>

          <section className="panel mt-6">
            <h2 className="font-semibold text-charcoal">จัดส่งถึง</h2>
            <p className="mt-2 text-charcoal">
              {order.shippingName} · {order.shippingPhone}
            </p>
            <p className="mt-1 whitespace-pre-line text-muted">{order.shippingAddress}</p>
            {order.note && <p className="mt-3 text-sm text-muted">หมายเหตุ: {order.note}</p>}
          </section>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href={user.role === 'ADMIN' ? '/admin/orders' : '/account'} className="btn-dark">
              {user.role === 'ADMIN' ? '← กลับไปหน้าคำสั่งซื้อ' : 'ดูคำสั่งซื้อทั้งหมด'}
            </Link>
            <Link href="/shop" className="btn border border-line bg-white text-charcoal">
              เลือกซื้อสินค้าต่อ
            </Link>
            {order.status === 'PREPARING' && order.userId === user.id && (
              <form action={cancelOrder.bind(null, order.id)} className="ml-auto">
                <ConfirmButton message="ยืนยันยกเลิกคำสั่งซื้อนี้?">ยกเลิกคำสั่งซื้อ</ConfirmButton>
              </form>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
