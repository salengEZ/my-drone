import Link from 'next/link';
import type { ReactNode } from 'react';
import Logo from './Logo';

/** กรอบหน้าสำหรับ login / สมัครสมาชิก */
export default function AuthShell({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <div className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-offwhite px-4 py-12">
      <div className="blueprint-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative w-full max-w-md">
        <Link href="/" className="mb-8 flex justify-center" aria-label="กลับหน้าแรก MY DRONE">
          <Logo />
        </Link>
        <div className="panel !p-7 sm:!p-9">
          <h1 className="text-2xl font-bold text-charcoal">{title}</h1>
          {subtitle && <p className="mt-1 text-muted">{subtitle}</p>}
          <div className="mt-7">{children}</div>
        </div>
        <p className="mt-6 text-center text-sm">
          <Link href="/" className="text-muted hover:text-charcoal">
            ← กลับหน้าแรก
          </Link>
        </p>
      </div>
    </div>
  );
}
