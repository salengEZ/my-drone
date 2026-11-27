import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import { ArrowRightIcon, ClockIcon, HelpChatIcon, PriceTagIcon, SearchIcon, type IconType } from './icons';

const pains: { icon: IconType; title: string; desc: string }[] = [
  {
    icon: SearchIcon,
    title: 'หาโดรนและอะไหล่ที่ตรงรุ่นไม่เจอ',
    desc: 'ต้องสั่งจากหลายเจ้า เสียเวลา เปรียบเทียบยาก',
  },
  {
    icon: PriceTagIcon,
    title: 'ราคาแพง ไม่มีตัวเลือก',
    desc: 'ราคาไม่ตรง คุณภาพไม่สม่ำเสมอ ไม่มั่นใจในสินค้า',
  },
  {
    icon: ClockIcon,
    title: 'รอนาน ส่งช้า',
    desc: 'สั่งของแล้วไม่รู้ว่าเมื่อไหร่จะได้ ไม่มีระบบติดตาม',
  },
  {
    icon: HelpChatIcon,
    title: 'ไม่มีคนให้คำปรึกษา',
    desc: 'ไม่แน่ใจว่าโดรนรุ่นไหนเหมาะ หรืออะไหล่ตัวไหนเข้ากับรุ่นที่ต้องการ',
  },
];

export default function PainPoints() {
  return (
    <section id="pain-points" className="section bg-offwhite">
      <div className="container-x">
        <SectionHeader
          eyebrow="ปัญหาที่พบบ่อย"
          title="เคยเจอปัญหาเหล่านี้ไหม?"
          lead="คนทำงานกับโดรน ไม่ว่าจะเป็นเกษตรกร ช่าง หรือนักบิน มักเจอปัญหาเดียวกัน และเราเข้าใจดี"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pains.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <article className="card h-full">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-slate-100 text-charcoal">
                  <p.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold leading-snug text-charcoal">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{p.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <a
            href="#products"
            className="group inline-flex items-center gap-2 font-semibold text-charcoal transition-colors hover:text-accent"
          >
            MY DRONE แก้ปัญหาเหล่านี้ได้อย่างไร
            <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
