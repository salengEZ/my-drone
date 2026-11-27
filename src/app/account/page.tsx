import Link from 'next/link';
import type { Metadata } from 'next';
import Logo from '@/components/Logo';
import { ChangePasswordForm, ProfileForm } from '@/components/forms/AuthForms';
import SubmitButton from '@/components/forms/SubmitButton';
import { ChatIcon } from '@/components/icons';
import { logout } from '@/actions/authActions';
import { requireCustomer } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { formatDate, formatDateTime } from '@/lib/format';
import { LINE_URL } from '@/lib/site';
import { formatPrice, orderNumber } from '@/lib/shop';
import OrderStatusBadge from '@/components/shop/OrderStatusBadge';

export const metadata: Metadata = { title: 'บัญชีของฉัน | MY DRONE', robots: { index: false } };

export default async function AccountPage() {
  const user = await requireCustomer();
  const leads = await prisma.contactLead.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: 'desc' },
    take: 50,
  });
  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: 'desc' },
    take: 50,
    include: { _count: { select: { items: true } } },
  });

  return (
    <div className="min-h-screen bg-offwhite">
      <header className="border-b border-line bg-white">
        <div className="container-x flex h-16 items-center justify-between px-4 sm:px-6">
          <Link href="/" aria-label="กลับหน้าแรก">
            <Logo />
          </Link>
          <form action={logout}>
            <SubmitButton className="btn btn-sm border border-line text-charcoal hover:bg-offwhite" pendingText="กำลังออก…">
              ออกจากระบบ
            </SubmitButton>
          </form>
        </div>
      </header>

      <main className="container-x px-4 py-10 sm:px-6">
        <h1 className="text-2xl font-bold text-charcoal md:text-3xl">สวัสดี, {user.name}</h1>
        <p className="mt-1 text-muted">สมาชิกตั้งแต่ {formatDate(user.createdAt)}</p>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-6">
          <section className="panel" aria-labelledby="h-orders">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="h-orders" className="text-lg font-semibold text-charcoal">
                คำสั่งซื้อของฉัน
              </h2>
              <Link href="/shop" className="text-sm font-semibold text-accent hover:text-accent-dark">
                + เลือกซื้อสินค้า
              </Link>
            </div>
            {orders.length === 0 ? (
              <div className="mt-6 rounded-xl border border-dashed border-line p-8 text-center">
                <p className="text-muted">ยังไม่มีคำสั่งซื้อ</p>
                <Link href="/shop" className="btn-primary mt-4">
                  ไปที่ร้านค้า
                </Link>
              </div>
            ) : (
              <ul className="mt-4 divide-y divide-line">
                {orders.map((o) => (
                  <li key={o.id}>
                    <Link href={`/orders/${o.id}`} className="-mx-2 flex flex-wrap items-center justify-between gap-3 rounded-lg px-2 py-3 hover:bg-offwhite">
                      <div>
                        <p className="font-semibold text-charcoal">{orderNumber(o.id)}</p>
                        <p className="text-sm text-muted">
                          {formatDateTime(o.createdAt)} · {o._count.items} รายการ
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold tabular-nums text-charcoal">{formatPrice(o.total)}</span>
                        <OrderStatusBadge status={o.status} />
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="panel" aria-labelledby="h-history">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="h-history" className="text-lg font-semibold text-charcoal">
                ประวัติการติดต่อ
              </h2>
              <Link href="/#contact" className="text-sm font-semibold text-accent hover:text-accent-dark">
                + ส่งข้อความใหม่
              </Link>
            </div>
            {leads.length === 0 ? (
              <div className="mt-6 rounded-xl border border-dashed border-line p-8 text-center">
                <p className="text-muted">ยังไม่มีประวัติการติดต่อ</p>
                <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4">
                  <ChatIcon className="h-5 w-5" /> ปรึกษาผ่าน LINE
                </a>
              </div>
            ) : (
              <ul className="mt-5 divide-y divide-line">
                {leads.map((l) => (
                  <li key={l.id} className="py-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm text-muted">{formatDateTime(l.createdAt)}</span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          l.handled ? 'bg-emerald-50 text-emerald-700' : 'bg-accent-soft text-accent'
                        }`}
                      >
                        {l.handled ? 'ติดต่อกลับแล้ว' : 'รอติดต่อกลับ'}
                      </span>
                    </div>
                    <p className="mt-1.5 whitespace-pre-line text-charcoal">{l.message || '— ไม่ได้ระบุรายละเอียด —'}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
          </div>

          <div className="space-y-6">
            <section className="panel" aria-labelledby="h-profile">
              <h2 id="h-profile" className="mb-5 text-lg font-semibold text-charcoal">
                ข้อมูลส่วนตัว
              </h2>
              <ProfileForm email={user.email} name={user.name} phone={user.phone} />
            </section>
            <section className="panel" aria-labelledby="h-password">
              <h2 id="h-password" className="mb-5 text-lg font-semibold text-charcoal">
                เปลี่ยนรหัสผ่าน
              </h2>
              <ChangePasswordForm />
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
