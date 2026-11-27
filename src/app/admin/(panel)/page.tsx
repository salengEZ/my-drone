import Link from 'next/link';
import PageTitle from '@/components/admin/PageTitle';
import OrderStatusBadge from '@/components/shop/OrderStatusBadge';
import { prisma } from '@/lib/prisma';
import { formatDateTime } from '@/lib/format';
import { formatPrice, orderNumber } from '@/lib/shop';

export default async function AdminDashboard() {
  const [customers, preparing, sales, products, newLeads, recentOrders, recentLeads] = await Promise.all([
    prisma.user.count({ where: { role: 'CUSTOMER' } }),
    prisma.order.count({ where: { status: 'PREPARING' } }),
    prisma.order.aggregate({ where: { status: { not: 'CANCELLED' } }, _sum: { total: true }, _count: true }),
    prisma.product.count(),
    prisma.contactLead.count({ where: { handled: false } }),
    prisma.order.findMany({ orderBy: { createdAt: 'desc' }, take: 5, include: { user: { select: { name: true } } } }),
    prisma.contactLead.findMany({ orderBy: { createdAt: 'desc' }, take: 5 }),
  ]);

  const stats = [
    { label: 'คำสั่งซื้อรอเตรียมสินค้า', value: preparing, href: '/admin/orders?status=PREPARING', highlight: preparing > 0 },
    { label: `ยอดขาย (${sales._count} คำสั่งซื้อ)`, value: formatPrice(sales._sum.total ?? 0), href: '/admin/orders' },
    { label: 'ลูกค้าที่สมัครสมาชิก', value: customers, href: '/admin/customers' },
    { label: 'สินค้า / ข้อความใหม่', value: `${products} / ${newLeads}`, href: '/admin/products', highlight: newLeads > 0 },
  ];

  return (
    <>
      <PageTitle title="ภาพรวม" desc="สรุปข้อมูลของเว็บ MY DRONE" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className={`panel transition hover:-translate-y-0.5 hover:shadow-card-hover ${s.highlight ? '!border-accent/40' : ''}`}
          >
            <p className="text-sm text-muted">{s.label}</p>
            <p className={`mt-2 text-2xl font-bold tabular-nums ${s.highlight ? 'text-accent' : 'text-charcoal'}`}>{s.value}</p>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <section className="panel">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-charcoal">คำสั่งซื้อล่าสุด</h2>
            <Link href="/admin/orders" className="text-sm font-semibold text-accent hover:text-accent-dark">
              ดูทั้งหมด →
            </Link>
          </div>
          {recentOrders.length === 0 ? (
            <p className="mt-4 text-muted">ยังไม่มีคำสั่งซื้อ</p>
          ) : (
            <ul className="mt-4 divide-y divide-line">
              {recentOrders.map((o) => (
                <li key={o.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                  <div>
                    <Link href={`/orders/${o.id}`} className="font-medium text-charcoal hover:text-accent">
                      {orderNumber(o.id)}
                    </Link>
                    <p className="text-sm text-muted">
                      {o.user.name} · {formatDateTime(o.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold tabular-nums">{formatPrice(o.total)}</span>
                    <OrderStatusBadge status={o.status} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="panel">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-charcoal">ข้อความติดต่อล่าสุด</h2>
            <Link href="/admin/leads" className="text-sm font-semibold text-accent hover:text-accent-dark">
              ดูทั้งหมด →
            </Link>
          </div>
          {recentLeads.length === 0 ? (
            <p className="mt-4 text-muted">ยังไม่มีข้อความ</p>
          ) : (
            <ul className="mt-4 divide-y divide-line">
              {recentLeads.map((l) => (
                <li key={l.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                  <div className="min-w-0">
                    <p className="font-medium text-charcoal">{l.name}</p>
                    <p className="truncate text-sm text-muted">{l.message || l.phone || l.email}</p>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-muted">{formatDateTime(l.createdAt)}</span>
                    {!l.handled && <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent">ใหม่</span>}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
