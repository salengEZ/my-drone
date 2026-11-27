import Link from 'next/link';
import PageTitle from '@/components/admin/PageTitle';
import SubmitButton from '@/components/forms/SubmitButton';
import OrderStatusBadge from '@/components/shop/OrderStatusBadge';
import { setOrderStatus } from '@/actions/orderActions';
import { prisma } from '@/lib/prisma';
import { formatDateTime } from '@/lib/format';
import { formatPrice, ORDER_STATUS, orderNumber, type OrderStatusKey } from '@/lib/shop';

const STATUS_KEYS = Object.keys(ORDER_STATUS) as OrderStatusKey[];

export default async function AdminOrdersPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const active = STATUS_KEYS.includes(status as OrderStatusKey) ? (status as OrderStatusKey) : undefined;

  const [orders, counts] = await Promise.all([
    prisma.order.findMany({
      where: active ? { status: active } : {},
      orderBy: { createdAt: 'desc' },
      take: 300,
      include: { items: true, user: { select: { email: true } } },
    }),
    prisma.order.groupBy({ by: ['status'], _count: true }),
  ]);
  const countOf = (s: OrderStatusKey) => counts.find((c) => c.status === s)?._count ?? 0;

  const tabs: { key?: OrderStatusKey; label: string; n: number }[] = [
    { label: 'ทั้งหมด', n: counts.reduce((a, c) => a + c._count, 0) },
    ...STATUS_KEYS.map((k) => ({ key: k, label: ORDER_STATUS[k].label, n: countOf(k) })),
  ];

  return (
    <>
      <PageTitle title="คำสั่งซื้อ" desc="คำสั่งซื้อใหม่จะเข้ามาที่สถานะ “กำลังเตรียมสินค้า” — เปลี่ยนสถานะได้ทีละรายการ" />

      <nav className="mb-5 flex flex-wrap gap-2" aria-label="กรองตามสถานะ">
        {tabs.map((t) => {
          const on = t.key === active;
          return (
            <Link
              key={t.label}
              href={t.key ? `/admin/orders?status=${t.key}` : '/admin/orders'}
              aria-current={on ? 'page' : undefined}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                on ? 'bg-charcoal text-white' : 'border border-line bg-white text-charcoal hover:border-charcoal/30'
              }`}
            >
              {t.label} <span className="tabular-nums opacity-70">({t.n})</span>
            </Link>
          );
        })}
      </nav>

      {orders.length === 0 ? (
        <div className="panel text-center text-muted">ไม่มีคำสั่งซื้อในหมวดนี้</div>
      ) : (
        <ul className="space-y-3">
          {orders.map((o) => (
            <li key={o.id} className={`panel ${o.status === 'PREPARING' ? '!border-l-4 !border-l-accent' : ''}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="flex flex-wrap items-center gap-2">
                    <Link href={`/orders/${o.id}`} className="text-lg font-bold text-charcoal hover:text-accent">
                      {orderNumber(o.id)}
                    </Link>
                    <OrderStatusBadge status={o.status} />
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {formatDateTime(o.createdAt)} · บัญชี {o.user.email}
                  </p>
                </div>
                <p className="text-xl font-bold tabular-nums text-charcoal">{formatPrice(o.total)}</p>
              </div>

              <ul className="mt-3 space-y-1 rounded-lg bg-offwhite p-3 text-sm">
                {o.items.map((it) => (
                  <li key={it.id} className="flex justify-between gap-3">
                    <span className="text-charcoal">
                      {it.name} <span className="text-muted">× {it.quantity}</span>
                    </span>
                    <span className="tabular-nums text-muted">{formatPrice(it.price * it.quantity)}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-3 text-sm text-charcoal">
                <span className="font-medium">ส่งถึง:</span> {o.shippingName} ·{' '}
                <a href={`tel:${o.shippingPhone.replace(/[^0-9+]/g, '')}`} className="hover:text-accent">
                  {o.shippingPhone}
                </a>
                <br />
                <span className="text-muted">{o.shippingAddress}</span>
                {o.note && <span className="mt-1 block text-muted">หมายเหตุ: {o.note}</span>}
              </p>

              <form action={setOrderStatus.bind(null, o.id)} className="mt-4 flex flex-wrap items-center gap-2">
                <label htmlFor={`st-${o.id}`} className="text-sm font-medium text-charcoal">
                  เปลี่ยนสถานะ
                </label>
                <select id={`st-${o.id}`} name="status" defaultValue={o.status} className="input !w-auto !py-2 text-sm">
                  {STATUS_KEYS.map((k) => (
                    <option key={k} value={k}>
                      {ORDER_STATUS[k].label}
                    </option>
                  ))}
                </select>
                <SubmitButton className="btn-dark btn-sm">บันทึก</SubmitButton>
              </form>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
