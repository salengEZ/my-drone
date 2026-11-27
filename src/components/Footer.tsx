import Logo from './Logo';
import { ChatIcon, FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, YoutubeIcon } from './icons';
import { CONTACT, LINE_ID, LINE_URL, SOCIAL } from '@/lib/site';

const columns = [
  {
    title: 'ร้านค้า',
    links: [
      { label: 'สินค้าทั้งหมด', href: '/shop' },
      { label: 'โดรนสำเร็จรูป', href: '/shop?category=โดรน' },
      { label: 'อะไหล่และชิ้นส่วน', href: '/shop?category=อะไหล่' },
      { label: 'ตะกร้าสินค้า', href: '/cart' },
      { label: 'คำสั่งซื้อของฉัน', href: '/account' },
    ],
  },
  {
    title: 'บริการ',
    links: [
      { label: 'จำหน่ายโดรนสำเร็จรูป', href: '/#services' },
      { label: 'อะไหล่ปลีก-ส่ง', href: '/#services' },
      { label: 'ประกอบโดรนตามสเปก', href: '/#services' },
      { label: 'บริการ B2B', href: '/#services' },
    ],
  },
  {
    title: 'เกี่ยวกับเรา',
    links: [
      { label: 'ขั้นตอนการสั่งซื้อ', href: '/#process' },
      { label: 'รีวิวลูกค้า', href: '/#reviews' },
      { label: 'ติดต่อเรา', href: '/#contact' },
    ],
  },
  {
    title: 'นโยบาย',
    links: [
      { label: 'การรับประกันสินค้า', href: '/#faq' },
      { label: 'การจัดส่งสินค้า', href: '/#faq' },
      { label: 'คำถามที่พบบ่อย', href: '/#faq' },
    ],
  },
];

const socials = [
  { label: 'Facebook', href: SOCIAL.facebook, icon: FacebookIcon },
  { label: 'YouTube', href: SOCIAL.youtube, icon: YoutubeIcon },
  { label: 'Instagram', href: SOCIAL.instagram, icon: InstagramIcon },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-charcoal px-6 pb-28 pt-16 text-silver md:pb-10">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo variant="light" />
            <p className="mt-5 max-w-sm leading-relaxed">
              จำหน่ายโดรนสำเร็จรูป ผลิตภัณฑ์ ชิ้นส่วน อะไหล่ ในการผลิต ประกอบ อากาศยานไร้คนขับประเภทต่างๆ
            </p>

            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white">
                  <ChatIcon className="h-5 w-5 text-accent" /> LINE: {LINE_ID}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 hover:text-white">
                  <MailIcon className="h-5 w-5 text-accent" /> {CONTACT.email}
                </a>
              </li>
              <li>
                <a href={CONTACT.phoneHref} className="flex items-center gap-3 hover:text-white">
                  <PhoneIcon className="h-5 w-5 text-accent" /> {CONTACT.phone}
                </a>
              </li>
            </ul>

            <ul className="mt-6 flex gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition hover:border-accent hover:bg-accent hover:text-white"
                  >
                    <s.icon className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav className="grid grid-cols-2 gap-8 sm:grid-cols-4" aria-label="ลิงก์ส่วนท้าย">
            {columns.map((c) => (
              <div key={c.title}>
                <h2 className="text-sm font-semibold uppercase tracking-wider text-white">{c.title}</h2>
                <ul className="mt-4 space-y-3 text-sm">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="transition-colors hover:text-white">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm sm:flex-row">
          <p>
            © 2026 MY DRONE — All Rights Reserved
            <span className="mt-1 block text-xs text-silver/70">
              เว็บไซต์ต้นแบบเพื่อการนำเสนอ — สินค้า รีวิว และช่องทางติดต่อเป็นข้อมูลตัวอย่าง ไม่มีการซื้อขายจริง
            </span>
          </p>
          <p className="tracking-[0.18em] text-xs">AIRCRAFT PARTS &amp; UAV COMPONENTS</p>
        </div>
      </div>
    </footer>
  );
}
