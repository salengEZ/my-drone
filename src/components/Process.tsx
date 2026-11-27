import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import { ChatIcon, ClipboardIcon, ShieldCheckIcon, TruckIcon, type IconType } from './icons';

const steps: { icon: IconType; title: string; desc: string }[] = [
  {
    icon: ClipboardIcon,
    title: 'เลือกสินค้า / แจ้งสเปก',
    desc: 'เลือกโดรนหรืออะไหล่จากแคตตาล็อก หรือแจ้งรุ่นและความต้องการที่ต้องการ',
  },
  {
    icon: ChatIcon,
    title: 'ปรึกษาผ่าน LINE',
    desc: 'ทีมงานตรวจสอบสต็อกและยืนยันราคา พร้อมแนะนำสินค้าที่เหมาะสม',
  },
  {
    icon: TruckIcon,
    title: 'ชำระเงินและจัดส่ง',
    desc: 'โอนเงินผ่านช่องทางที่สะดวก จัดส่งทั่วไทย พร้อมเลขติดตามพัสดุ',
  },
  {
    icon: ShieldCheckIcon,
    title: 'รับสินค้า พร้อมรับประกัน',
    desc: 'ตรวจสอบสินค้าก่อนใช้งาน พร้อมรับประกันคุณภาพและบริการหลังการขาย',
  },
];

export default function Process() {
  return (
    <section id="process" className="section bg-white">
      <div className="container-x">
        <SectionHeader
          eyebrow="ขั้นตอนการสั่งซื้อ"
          title="ง่ายๆ เพียง 4 ขั้นตอน"
          lead="ไม่ต้องกรอกฟอร์มยุ่งยาก ทักไลน์มาคุยกับทีมงานได้เลย"
        />

        <div className="relative mt-16">
          {/* เส้นเชื่อม: แนวนอนบน Desktop */}
          <div
            className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-0.5 bg-gradient-to-r from-accent/60 via-silver/50 to-accent/60 md:block"
            aria-hidden="true"
          />
          {/* เส้นเชื่อม: แนวตั้งบน Mobile */}
          <div className="absolute bottom-7 left-7 top-7 w-0.5 bg-silver/40 md:hidden" aria-hidden="true" />

        <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <Reveal delay={i * 120} className="flex gap-5 md:flex-col md:items-center md:text-center">
                <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full bg-accent text-xl font-bold text-white ring-8 ring-white">
                  {i + 1}
                </span>
                <div className="pt-1 md:pt-0">
                  <span className="mb-3 hidden h-10 w-10 place-items-center rounded-xl bg-slate-100 text-charcoal md:mx-auto md:mt-6 md:grid">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-semibold text-charcoal">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{s.desc}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}
