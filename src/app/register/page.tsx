import Link from 'next/link';
import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import AuthShell from '@/components/AuthShell';
import { RegisterForm } from '@/components/forms/AuthForms';
import { getCurrentUser } from '@/lib/auth';

export const metadata: Metadata = { title: 'สมัครสมาชิก | MY DRONE', robots: { index: false } };

const safe = (n?: string) => (n && /^\/(?![/\\])/.test(n) ? n : undefined);

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safe((await searchParams).next);
  const user = await getCurrentUser();
  if (user) redirect(next ?? (user.role === 'ADMIN' ? '/admin' : '/account'));

  return (
    <AuthShell title="สมัครสมาชิก" subtitle="สั่งซื้อสินค้าและติดตามสถานะได้ในที่เดียว">
      <RegisterForm next={next} />
      <p className="mt-6 text-center text-sm text-muted">
        มีบัญชีอยู่แล้ว?{' '}
        <Link
          href={next ? `/login?next=${encodeURIComponent(next)}` : '/login'}
          className="font-semibold text-accent hover:text-accent-dark"
        >
          เข้าสู่ระบบ
        </Link>
      </p>
    </AuthShell>
  );
}
