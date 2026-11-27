import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import { AwardIcon, ChatIcon, ChipIcon, DroneIcon, ShieldCheckIcon, TruckIcon, UsersIcon, type IconType } from './icons';
import { LINE_URL } from '@/lib/site';

const features: { icon: IconType; title: string; desc: string; tags?: string[] }[] = [
  {
    icon: DroneIcon,
    title: 'โดรนสำเร็จรูปหลากหลายประเภท',
    desc: 'โดรนเกษตร, โดรนสำรวจ, โดรน FPV, โดรนถ่ายภาพมุมสูง พร้อมใช้งาน',
    tags: ['เกษตร', 'สำรวจ', 'FPV', 'ถ่ายภาพ'],
  },
  {
    icon: ChipIcon,
    title: 'อะไหล่ครบ ทุกรุ่น ทุกยี่ห้อ',
    desc: 'มอเตอร์, ESC, FC, ใบพัด, เฟรม, แบตเตอรี่ และอื่นๆ',
    tags: ['Motor', 'ESC', 'FC', 'Frame', 'Battery'],
  },
  {
    icon: AwardIcon,
    title: 'คุณภาพมาตรฐาน ราคายุติธรรม',
    desc: 'คัดสรรจากผู้ผลิตชั้นนำ การันตีคุณภาพ',
  },
  {
    icon: TruckIcon,
    title: 'จัดส่งรวดเร็ว ทั่วไทย',
    desc: 'ส่งภายใน 1-3 วันทำการ พร้อมระบบติดตามพัสดุ',
  },
  {
    icon: UsersIcon,
    title: 'ทีมช่างให้คำปรึกษาฟรี',
    desc: 'ผู้เชี่ยวชาญพร้อมแนะนำเรื่องสเปกและการเลือกซื้อ',
  },
  {
    icon: ShieldCheckIcon,
    title: 'รับประกันสินค้า',
    desc: 'มั่นใจในทุกชิ้นส่วนและโดรนทุกลำ',
  },
];

export default function Features() {
  return (
    <section id="products" className="section bg-white">
      <div className="container-x">
        <SectionHeader
          eyebrow="ทำไมต้อง MY DRONE"
          title={
            <>
              ครบทุกอย่างที่ต้องใช้ <span className="text-accent">ในที่เดียว</span>
            </>
          }
          lead="ตั้งแต่โดรนพร้อมบิน ไปจนถึงน็อตตัวเล็กที่สุด เราคัดสรรและดูแลให้ตั้งแต่ก่อนซื้อจนหลังการขาย"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 90}>
              <article className="card group h-full transition duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-card-hover">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft text-accent transition-transform duration-300 group-hover:scale-110">
                  <f.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-charcoal">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{f.desc}</p>
                {f.tags && (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {f.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-line bg-offwhite px-2.5 py-1 text-xs font-medium text-charcoal/70"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex flex-col items-center gap-3 text-center">
          <p className="text-muted">อยากรู้ว่ามีรุ่นที่ต้องการในสต็อกไหม?</p>
          <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <ChatIcon className="h-5 w-5" />
            เช็คสต็อกและราคาผ่าน LINE
          </a>
        </Reveal>
      </div>
    </section>
  );
}
