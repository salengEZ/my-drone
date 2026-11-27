import SectionHeader from './SectionHeader';
import ReviewsCarousel from './ReviewsCarousel';
import Reveal from './Reveal';
import { getReviews } from '@/actions/reviewActions';

/** Server Component — ดึงรีวิวจาก PostgreSQL ผ่าน Prisma */
export default async function Reviews() {
  const reviews = await getReviews();

  return (
    <section id="reviews" className="section relative overflow-hidden bg-offwhite">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-[28rem] w-[28rem] rounded-full bg-slate-300/50 blur-3xl" />
      </div>

      <div className="container-x relative">
        <SectionHeader
          eyebrow="ผลงานและรีวิว"
          title="เสียงจากลูกค้าที่ไว้วางใจเรา"
          lead="ทั้งเกษตรกร ช่างประกอบ นักบิน และวิศวกร เลือกใช้ MY DRONE"
        />
        <p className="mt-3 text-center text-xs text-muted">* รีวิวตัวอย่างสำหรับเว็บไซต์ต้นแบบ</p>
        <Reveal className="mt-14">
          <ReviewsCarousel reviews={reviews} />
        </Reveal>
      </div>
    </section>
  );
}
