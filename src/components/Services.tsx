import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import { ArrowRightIcon, BriefcaseIcon, CheckIcon, DroneIcon, PackageIcon, WrenchIcon, type IconType } from './icons';
import { LINE_URL } from '@/lib/site';

const services: { icon: IconType; title: string; desc: string; points: string[]; tags: string[] }[] = [
  {
    icon: DroneIcon,
    title: 'จำหน่ายโดรนสำเร็จรูป',
    desc: 'โดรนเกษตรพ่นปุ๋ย, โดรนสำรวจพื้นที่, โดรนถ่ายภาพมุมสูง, โดรน FPV แข่งขัน พร้อมใช้งานทันที มีหลายรุ่นให้เลือก',
    points: ['พร้อมบินทันทีที่ได้รับ', 'แนะนำรุ่นให้ตรงกับลักษณะงาน', 'มีหลายรุ่นหลายระดับราคา'],
    tags: ['Agriculture', 'Survey', 'Aerial Photo', 'FPV Racing'],
  },
  {
    icon: PackageIcon,
    title: 'จำหน่ายอะไหล่และชิ้นส่วน',
    desc: 'จำหน่ายปลีก-ส่ง ครบทุกหมวด ตั้งแต่มอเตอร์ ใบพัด บอร์ดควบคุม แบตเตอรี่ ไปจนถึงเฟรมคาร์บอน',
    points: ['ขายปลีกและขายส่ง', 'ตรวจสอบความเข้ากันกับรุ่นที่ใช้', 'จัดส่งพร้อมเลขติดตามพัสดุ'],
    tags: ['Brushless Motor', 'ESC', 'Flight Controller', 'Carbon Frame', 'LiPo'],
  },
  {
    icon: WrenchIcon,
    title: 'บริการประกอบโดรนตามสเปก',
    desc: 'ระบุความต้องการ เราออกแบบและประกอบให้ตรงจุด ทดสอบก่อนส่งมอบ',
    points: ['ออกแบบตามโจทย์และงบประมาณ', 'ประกอบโดยทีมช่างผู้เชี่ยวชาญ', 'ทดสอบการบินก่อนส่งมอบทุกลำ'],
    tags: ['Custom Build', 'Tuning', 'Flight Test'],
  },
  {
    icon: BriefcaseIcon,
    title: 'ให้คำปรึกษาด้านเทคนิคและบริการ B2B',
    desc: 'ทีมวิศวกรพร้อมให้คำแนะนำด้านสเปก ความเข้ากัน และการบำรุงรักษา รวมถึงบริการสำหรับหน่วยงาน สถาบัน หรือธุรกิจที่ต้องการสั่งจำนวนมาก พร้อมใบเสนอราคา',
    points: ['ปรึกษาสเปกและการบำรุงรักษา', 'รองรับหน่วยงานและสถาบันการศึกษา', 'ออกใบเสนอราคาสำหรับสั่งจำนวนมาก'],
    tags: ['Engineering', 'Maintenance', 'Bulk Order', 'Quotation'],
  },
];

export default function Services() {
  return (
    <section id="services" className="section bg-offwhite">
      <div className="container-x">
        <SectionHeader
          eyebrow="บริการของเรา"
          title="บริการครบวงจร ตั้งแต่ซื้อ จนถึงประกอบ"
          lead="เลือกบริการที่ตรงกับความต้องการ หรือผสมหลายบริการเข้าด้วยกันก็ได้"
        />

        <div className="mt-16 space-y-16 md:space-y-24">
          {services.map((s, i) => (
            <article
              key={s.title}
              className={`flex flex-col items-center gap-8 md:gap-14 ${i % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'}`}
            >
              <Reveal className="w-full md:w-1/2">
                <ServiceVisual icon={s.icon} tags={s.tags} index={i} />
              </Reveal>
              <Reveal className="w-full md:w-1/2" delay={120}>
                <span className="text-sm font-semibold tracking-[0.14em] text-accent">บริการที่ 0{i + 1}</span>
                <h3 className="mt-2 text-2xl font-bold leading-snug text-charcoal md:text-3xl">{s.title}</h3>
                <p className="mt-4 leading-relaxed text-muted md:text-lg">{s.desc}</p>
                <ul className="mt-6 space-y-3">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-charcoal/85">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-charcoal text-white">
                        <CheckIcon className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
                <a
                  href={LINE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-7 inline-flex items-center gap-2 font-semibold text-accent hover:text-accent-dark"
                >
                  สอบถามบริการนี้ผ่าน LINE
                  <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </a>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceVisual({ icon: Icon, tags, index }: { icon: IconType; tags: string[]; index: number }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-charcoal shadow-card-hover">
      <div className="blueprint-grid-dark absolute inset-0" aria-hidden="true" />
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" aria-hidden="true" />
      <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full border border-white/10" aria-hidden="true" />
      <div className="absolute -bottom-24 -left-10 h-56 w-56 rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />

      <span className="absolute left-6 top-5 font-mono text-sm tracking-[0.3em] text-silver">0{index + 1}</span>

      <div className="absolute inset-0 grid place-items-center">
        <div className="relative">
          <div className="absolute inset-0 -m-6 rounded-full border border-dashed border-white/15" aria-hidden="true" />
          <div className="grid h-24 w-24 place-items-center rounded-2xl bg-accent text-white shadow-[0_20px_40px_-12px_rgba(234,88,12,0.6)] md:h-28 md:w-28">
            <Icon className="h-12 w-12 md:h-14 md:w-14" strokeWidth={1.5} />
          </div>
        </div>
      </div>

      <ul className="absolute inset-x-5 bottom-5 flex flex-wrap gap-2">
        {tags.map((t) => (
          <li key={t} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200 backdrop-blur">
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
