'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '../Logo';
import SubmitButton from '../forms/SubmitButton';
import { logout } from '@/actions/authActions';

const links = [
  { href: '/admin', label: 'ภาพรวม' },
  { href: '/admin/orders', label: 'คำสั่งซื้อ' },
  { href: '/admin/products', label: 'สินค้า' },
  { href: '/admin/customers', label: 'ลูกค้า' },
  { href: '/admin/leads', label: 'ข้อความติดต่อ' },
  { href: '/admin/reviews', label: 'รีวิว' },
  { href: '/admin/faq', label: 'FAQ' },
  { href: '/admin/password', label: 'เปลี่ยนรหัสผ่าน' },
];

export default function AdminNav({ newLeads, newOrders }: { newLeads: number; newOrders: number }) {
  const pathname = usePathname();

  return (
    <aside className="bg-charcoal text-slate-200 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col">
      <div className="flex items-center justify-between px-4 py-4 lg:px-6 lg:py-6">
        <Link href="/admin" aria-label="หน้าแรกระบบหลังบ้าน">
          <Logo variant="light" showTagline={false} />
        </Link>
        <span className="rounded-full bg-accent px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
          Admin
        </span>
      </div>

      <nav aria-label="เมนูหลังบ้าน" className="no-scrollbar overflow-x-auto px-2 pb-3 lg:flex-1 lg:px-3">
        <ul className="flex gap-1 lg:flex-col">
          {links.map((l) => {
            const active = l.href === '/admin' ? pathname === '/admin' : pathname.startsWith(l.href);
            return (
              <li key={l.href} className="shrink-0">
                <Link
                  href={l.href}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between gap-3 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active ? 'bg-white/10 text-white' : 'hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {l.label}
                  {l.href === '/admin/leads' && newLeads > 0 && (
                    <span className="rounded-full bg-accent px-2 text-xs font-bold text-white">{newLeads}</span>
                  )}
                  {l.href === '/admin/orders' && newOrders > 0 && (
                    <span className="rounded-full bg-accent px-2 text-xs font-bold text-white" title="คำสั่งซื้อที่รอเตรียมสินค้า">
                      {newOrders}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="hidden space-y-2 border-t border-white/10 p-4 lg:block">
        <Link href="/" target="_blank" className="block rounded-lg px-3 py-2 text-sm hover:bg-white/5 hover:text-white">
          ดูหน้าเว็บ ↗
        </Link>
        <form action={logout}>
          <SubmitButton className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-white/5 hover:text-white" pendingText="กำลังออก…">
            ออกจากระบบ
          </SubmitButton>
        </form>
      </div>
    </aside>
  );
}
