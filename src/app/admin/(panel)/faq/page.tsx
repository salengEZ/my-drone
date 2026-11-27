import PageTitle from '@/components/admin/PageTitle';
import ConfirmButton from '@/components/forms/ConfirmButton';
import SubmitButton from '@/components/forms/SubmitButton';
import { createFaq, deleteFaq, updateFaq } from '@/actions/faqActions';
import { prisma } from '@/lib/prisma';

type FaqValues = { question: string; answer: string; sortOrder: number };

function FaqFields({ prefix, f, nextOrder }: { prefix: string; f?: FaqValues; nextOrder?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-[1fr_120px]">
      <div>
        <label htmlFor={`${prefix}-q`} className="label">
          คำถาม *
        </label>
        <input id={`${prefix}-q`} name="question" required maxLength={300} defaultValue={f?.question} className="input" />
      </div>
      <div>
        <label htmlFor={`${prefix}-order`} className="label">
          ลำดับ
        </label>
        <input id={`${prefix}-order`} name="sortOrder" type="number" defaultValue={f?.sortOrder ?? nextOrder ?? 0} className="input" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${prefix}-a`} className="label">
          คำตอบ *
        </label>
        <textarea id={`${prefix}-a`} name="answer" required maxLength={3000} rows={4} defaultValue={f?.answer} className="input resize-y" />
      </div>
    </div>
  );
}

export default async function AdminFaqPage() {
  const faqs = await prisma.fAQ.findMany({ orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }] });
  const nextOrder = (faqs.at(-1)?.sortOrder ?? 0) + 1;

  return (
    <>
      <PageTitle title="คำถามที่พบบ่อย (FAQ)" desc="เรียงตามเลขลำดับจากน้อยไปมาก" />

      <section className="panel">
        <h2 className="mb-4 text-lg font-semibold text-charcoal">เพิ่มคำถามใหม่</h2>
        <form action={createFaq} className="space-y-4">
          <FaqFields prefix="new" nextOrder={nextOrder} />
          <SubmitButton>เพิ่มคำถาม</SubmitButton>
        </form>
      </section>

      <h2 className="mb-3 mt-10 text-lg font-semibold text-charcoal">คำถามทั้งหมด ({faqs.length})</h2>
      <ul className="space-y-3">
        {faqs.map((f) => (
          <li key={f.id} className="panel">
            <p className="font-semibold text-charcoal">
              <span className="mr-2 rounded bg-slate-100 px-1.5 py-0.5 text-xs font-medium tabular-nums text-muted">#{f.sortOrder}</span>
              {f.question}
            </p>
            <p className="mt-2 text-muted">{f.answer}</p>

            <div className="mt-4 flex flex-wrap items-start gap-2">
              <details className="w-full">
                <summary className="btn btn-sm inline-flex cursor-pointer list-none border border-line text-charcoal hover:bg-offwhite">
                  แก้ไข
                </summary>
                <form action={updateFaq.bind(null, f.id)} className="mt-4 space-y-4 border-t border-line pt-4">
                  <FaqFields prefix={`f${f.id}`} f={f} />
                  <SubmitButton className="btn-dark btn-sm">บันทึกการแก้ไข</SubmitButton>
                </form>
              </details>
              <form action={deleteFaq.bind(null, f.id)}>
                <ConfirmButton message="ลบคำถามนี้?">ลบ</ConfirmButton>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
