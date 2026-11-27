import Link from 'next/link';
import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import AuthShell from '@/components/AuthShell';
import { LoginForm } from '@/components/forms/AuthForms';
import { getCurrentUser } from '@/lib/auth';

export const metadata: Metadata = { title: 'เข้าสู่ระบบ | MY DRONE', robots: { index: false } };

const safe = (n?: string) => (n && /^\/(?![/\\])/.test(n) ? n : undefined);

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safe((await searchParams).next);
  const user = await getCurrentUser();
  if (user) redirect(next ?? (user.role === 'ADMIN' ? '/admin' : '/account'));

  return (
    <AuthShell title="เข้าสู่ระบบ" subtitle="สำหรับสมาชิกและผู้ดูแลระบบ MY DRONE">
      {next === '/cart' && (
        <p className="mb-5 rounded-lg bg-accent-soft px-3 py-2 text-sm text-accent">เข้าสู่ระบบเพื่อสั่งซื้อสินค้าในตะกร้า</p>
      )}
      <LoginForm next={next} />
      <p className="mt-6 text-center text-sm text-muted">
        ยังไม่มีบัญชี?{' '}
        <Link
          href={next ? `/register?next=${encodeURIComponent(next)}` : '/register'}
          className="font-semibold text-accent hover:text-accent-dark"
        >
          สมัครสมาชิก
        </Link>
      </p>
    </AuthShell>
  );
}
