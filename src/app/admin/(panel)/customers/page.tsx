import PageTitle from '@/components/admin/PageTitle';
import { prisma } from '@/lib/prisma';
import { formatDate } from '@/lib/format';

export default async function AdminCustomersPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = '' } = await searchParams;
  const query = q.trim().slice(0, 100);

  const customers = await prisma.user.findMany({
    where: {
      role: 'CUSTOMER',
      ...(query
        ? {
            OR: [
              { name: { contains: query, mode: 'insensitive' } },
              { email: { contains: query, mode: 'insensitive' } },
              { phone: { contains: query } },
            ],
          }
        : {}),
    },
    orderBy: { createdAt: 'desc' },
    take: 500,
    select: { id: true, name: true, email: true, phone: true, createdAt: true, _count: { select: { leads: true } } },
  });

  return (
    <>
      <PageTitle title="ฐานข้อมูลลูกค้า" desc={`ลูกค้าที่สมัครสมาชิก ${customers.length} คน${query ? ` (ค้นหา “${query}”)` : ''}`} />

      <form className="mb-5 flex gap-2" role="search">
        <label htmlFor="q" className="sr-only">
          ค้นหาลูกค้า
        </label>
        <input id="q" name="q" defaultValue={query} placeholder="ค้นหาชื่อ อีเมล หรือเบอร์โทร" className="input max-w-md" />
        <button type="submit" className="btn-dark btn-sm !px-5">
          ค้นหา
        </button>
      </form>

      <div className="panel overflow-x-auto !p-0">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-line bg-offwhite text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-5 py-3 font-semibold">ชื่อ</th>
              <th className="px-5 py-3 font-semibold">อีเมล</th>
              <th className="px-5 py-3 font-semibold">เบอร์โทร</th>
              <th className="px-5 py-3 text-right font-semibold">ข้อความ</th>
              <th className="px-5 py-3 font-semibold">สมัครเมื่อ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {customers.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-muted">
                  {query ? 'ไม่พบลูกค้าที่ตรงกับคำค้นหา' : 'ยังไม่มีลูกค้าสมัครสมาชิก'}
                </td>
              </tr>
            ) : (
              customers.map((c) => (
                <tr key={c.id} className="hover:bg-offwhite/60">
                  <td className="px-5 py-3 font-medium text-charcoal">{c.name}</td>
                  <td className="px-5 py-3">
                    <a href={`mailto:${c.email}`} className="text-charcoal hover:text-accent">
                      {c.email}
                    </a>
                  </td>
                  <td className="px-5 py-3">
                    {c.phone ? (
                      <a href={`tel:${c.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-accent">
                        {c.phone}
                      </a>
                    ) : (
                      <span className="text-silver">—</span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-right tabular-nums">{c._count.leads}</td>
                  <td className="px-5 py-3 text-muted">{formatDate(c.createdAt)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
