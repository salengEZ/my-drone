import Link from 'next/link';
import PageTitle from '@/components/admin/PageTitle';
import ConfirmButton from '@/components/forms/ConfirmButton';
import SubmitButton from '@/components/forms/SubmitButton';
import { deleteLead, setLeadHandled } from '@/actions/adminActions';
import { prisma } from '@/lib/prisma';
import { formatDateTime } from '@/lib/format';

const tabs = [
  { key: 'all', label: 'ทั้งหมด' },
  { key: 'new', label: 'รอติดต่อกลับ' },
  { key: 'done', label: 'ติดต่อกลับแล้ว' },
] as const;

export default async function AdminLeadsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status = 'all' } = await searchParams;
  const where = status === 'new' ? { handled: false } : status === 'done' ? { handled: true } : {};

  const leads = await prisma.contactLead.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    take: 500,
    include: { user: { select: { email: true } } },
  });

  return (
    <>
      <PageTitle title="ข้อความติดต่อ" desc="ข้อมูลจากฟอร์ม “ให้เราติดต่อกลับ” บนหน้าเว็บ" />

      <nav className="mb-5 flex flex-wrap gap-2" aria-label="กรองตามสถานะ">
        {tabs.map((t) => (
          <Link
            key={t.key}
            href={t.key === 'all' ? '/admin/leads' : `/admin/leads?status=${t.key}`}
            aria-current={status === t.key ? 'page' : undefined}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              status === t.key ? 'bg-charcoal text-white' : 'border border-line bg-white text-charcoal hover:border-charcoal/30'
            }`}
          >
            {t.label}
          </Link>
        ))}
      </nav>

      {leads.length === 0 ? (
        <div className="panel text-center text-muted">ไม่มีข้อความในหมวดนี้</div>
      ) : (
        <ul className="space-y-3">
          {leads.map((l) => (
            <li key={l.id} className={`panel ${l.handled ? '' : '!border-l-4 !border-l-accent'}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-charcoal">
                    {l.name}
                    {l.user && (
                      <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-muted">
                        สมาชิก: {l.user.email}
                      </span>
                    )}
                  </p>
                  <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    {l.phone && (
                      <a href={`tel:${l.phone.replace(/[^0-9+]/g, '')}`} className="text-charcoal hover:text-accent">
                        📞 {l.phone}
                      </a>
                    )}
                    {l.email && (
                      <a href={`mailto:${l.email}`} className="text-charcoal hover:text-accent">
                        ✉ {l.email}
                      </a>
                    )}
                  </p>
                </div>
                <span className="text-sm text-muted">{formatDateTime(l.createdAt)}</span>
              </div>

              {l.message && <p className="mt-3 whitespace-pre-line rounded-lg bg-offwhite p-3 text-charcoal">{l.message}</p>}

              <div className="mt-4 flex flex-wrap gap-2">
                <form action={setLeadHandled.bind(null, l.id, !l.handled)}>
                  <SubmitButton
                    className={`btn btn-sm ${l.handled ? 'border border-line text-charcoal hover:bg-offwhite' : 'bg-emerald-600 text-white hover:bg-emerald-700'}`}
                  >
                    {l.handled ? 'ย้อนเป็น “รอติดต่อกลับ”' : '✓ ติดต่อกลับแล้ว'}
                  </SubmitButton>
                </form>
                <form action={deleteLead.bind(null, l.id)}>
                  <ConfirmButton message={`ลบข้อความของ ${l.name}?`}>ลบ</ConfirmButton>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
