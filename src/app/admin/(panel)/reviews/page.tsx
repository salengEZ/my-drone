import PageTitle from '@/components/admin/PageTitle';
import ConfirmButton from '@/components/forms/ConfirmButton';
import SubmitButton from '@/components/forms/SubmitButton';
import { StarIcon } from '@/components/icons';
import { createReview, deleteReview, updateReview } from '@/actions/reviewActions';
import { prisma } from '@/lib/prisma';

type ReviewValues = { name: string; role: string; content: string; rating: number; avatarUrl: string | null };

function ReviewFields({ prefix, r }: { prefix: string; r?: ReviewValues }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor={`${prefix}-name`} className="label">
          ชื่อลูกค้า *
        </label>
        <input id={`${prefix}-name`} name="name" required maxLength={100} defaultValue={r?.name} placeholder="เช่น คุณสมชาย" className="input" />
      </div>
      <div>
        <label htmlFor={`${prefix}-role`} className="label">
          อาชีพ / บทบาท *
        </label>
        <input id={`${prefix}-role`} name="role" required maxLength={100} defaultValue={r?.role} placeholder="เช่น ช่างประกอบโดรน" className="input" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${prefix}-content`} className="label">
          ข้อความรีวิว *
        </label>
        <textarea id={`${prefix}-content`} name="content" required maxLength={1000} rows={3} defaultValue={r?.content} className="input resize-y" />
      </div>
      <div>
        <label htmlFor={`${prefix}-rating`} className="label">
          คะแนน
        </label>
        <select id={`${prefix}-rating`} name="rating" defaultValue={r?.rating ?? 5} className="input">
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {'★'.repeat(n)} ({n})
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${prefix}-avatar`} className="label">
          ลิงก์รูปโปรไฟล์ (ไม่บังคับ)
        </label>
        <input id={`${prefix}-avatar`} name="avatarUrl" type="url" maxLength={500} defaultValue={r?.avatarUrl ?? ''} placeholder="https://…" className="input" />
      </div>
    </div>
  );
}

export default async function AdminReviewsPage() {
  const reviews = await prisma.review.findMany({ orderBy: { createdAt: 'asc' } });

  return (
    <>
      <PageTitle title="รีวิวลูกค้า" desc="แสดงในส่วน “ผลงานและรีวิว” บนหน้าเว็บ (สูงสุด 12 รายการแรก)" />

      <section className="panel">
        <h2 className="mb-4 text-lg font-semibold text-charcoal">เพิ่มรีวิวใหม่</h2>
        <form action={createReview} className="space-y-4">
          <ReviewFields prefix="new" />
          <SubmitButton>เพิ่มรีวิว</SubmitButton>
        </form>
      </section>

      <h2 className="mb-3 mt-10 text-lg font-semibold text-charcoal">รีวิวทั้งหมด ({reviews.length})</h2>
      <ul className="space-y-3">
        {reviews.map((r, i) => (
          <li key={r.id} className="panel">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-charcoal">
                  {r.name} <span className="font-normal text-muted">· {r.role}</span>
                </p>
                <div className="mt-1 flex gap-0.5" aria-label={`${r.rating} ดาว`}>
                  {Array.from({ length: 5 }, (_, s) => (
                    <StarIcon key={s} className={`h-4 w-4 ${s < r.rating ? 'text-accent' : 'text-silver/40'}`} />
                  ))}
                </div>
              </div>
              {i >= 12 && <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-muted">ไม่แสดงบนหน้าเว็บ</span>}
            </div>
            <p className="mt-3 text-charcoal">“{r.content}”</p>

            <div className="mt-4 flex flex-wrap items-start gap-2">
              <details className="group w-full">
                <summary className="btn btn-sm inline-flex cursor-pointer list-none border border-line text-charcoal hover:bg-offwhite">
                  แก้ไข
                </summary>
                <form action={updateReview.bind(null, r.id)} className="mt-4 space-y-4 border-t border-line pt-4">
                  <ReviewFields prefix={`r${r.id}`} r={r} />
                  <SubmitButton className="btn-dark btn-sm">บันทึกการแก้ไข</SubmitButton>
                </form>
              </details>
              <form action={deleteReview.bind(null, r.id)}>
                <ConfirmButton message={`ลบรีวิวของ ${r.name}?`}>ลบ</ConfirmButton>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
