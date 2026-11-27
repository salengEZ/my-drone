import Link from 'next/link';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import AdminNav from '@/components/admin/AdminNav';
import SubmitButton from '@/components/forms/SubmitButton';
import { logout } from '@/actions/authActions';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export const metadata: Metadata = { title: 'ระบบหลังบ้าน | MY DRONE', robots: { index: false } };

/** ทุกหน้าในกลุ่มนี้ต้อง login เป็นแอดมินก่อน */
export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requireAdmin();
  const [newLeads, newOrders] = await Promise.all([
    prisma.contactLead.count({ where: { handled: false } }),
    prisma.order.count({ where: { status: 'PREPARING' } }),
  ]);

  return (
    <div className="min-h-screen bg-offwhite lg:flex">
      <AdminNav newLeads={newLeads} newOrders={newOrders} />
      <main className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:py-10">
        <div className="mx-auto max-w-5xl">{children}</div>
        {/* ปุ่มสำหรับมือถือ (บน Desktop อยู่ใน sidebar) */}
        <div className="mx-auto mt-10 flex max-w-5xl gap-3 border-t border-line pt-6 lg:hidden">
          <Link href="/" target="_blank" className="btn btn-sm border border-line text-charcoal">
            ดูหน้าเว็บ ↗
          </Link>
          <form action={logout}>
            <SubmitButton className="btn btn-sm border border-line text-charcoal" pendingText="กำลังออก…">
              ออกจากระบบ
            </SubmitButton>
          </form>
        </div>
      </main>
    </div>
  );
}
