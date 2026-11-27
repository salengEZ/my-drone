import SectionHeader from './SectionHeader';
import FAQAccordion from './FAQAccordion';
import Reveal from './Reveal';
import { ChatIcon } from './icons';
import { getFaqs } from '@/actions/faqActions';
import { LINE_URL } from '@/lib/site';

/** Server Component — ดึง FAQ จาก PostgreSQL ผ่าน Prisma */
export default async function FAQ() {
  const faqs = await getFaqs();

  return (
    <section id="faq" className="section bg-offwhite">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <SectionHeader
            align="left"
            eyebrow="คำถามที่พบบ่อย"
            title="มีคำถาม? เรามีคำตอบ"
            lead="รวมคำถามที่ลูกค้าถามบ่อยที่สุด ถ้ายังไม่เจอสิ่งที่สงสัย ทักมาถามทีมงานได้ทันที"
          />
          <Reveal delay={120}>
            <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
              <ChatIcon className="h-5 w-5" />
              ถามทีมงานผ่าน LINE
            </a>
          </Reveal>
        </div>
        <Reveal delay={100}>
          <FAQAccordion items={faqs} />
        </Reveal>
      </div>
    </section>
  );
}
