import Reveal from './Reveal';
import ContactForm from './ContactForm';
import { ChatIcon } from './icons';
import { LINE_ID, LINE_URL } from '@/lib/site';

export default function CTASection() {
  return (
    <section id="contact" className="section relative overflow-hidden bg-charcoal">
      <div className="blueprint-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.3fr_1fr]">
        <div className="text-center lg:text-left">
          <Reveal>
            <h2 className="text-3xl font-bold leading-snug text-white md:text-[2.75rem] md:leading-tight">
              พร้อมเริ่มต้นโปรเจกต์โดรนของคุณหรือยัง?
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-slate-300 lg:mx-0">
              ไม่ว่าจะซื้อโดรนสำเร็จรูป เลือกอะไหล่ หรือสั่งประกอบตามสเปก ทีมผู้เชี่ยวชาญพร้อมให้คำปรึกษาฟรี
              ตอบไวภายใน 5 นาที
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-10 flex flex-col items-center gap-8 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-10 py-5 text-xl shadow-[0_18px_40px_-12px_rgba(234,88,12,0.8)]"
              >
                <ChatIcon className="h-7 w-7" />
                แอดไลน์ {LINE_ID}
              </a>
              <div className="flex items-center gap-4">
                <span className="text-sm text-silver">หรือ</span>
                <figure className="flex items-center gap-3 rounded-2xl bg-white p-2.5 pr-4">
                  {/* วาง QR Code จริงของ LINE OA ที่ public/images/line-qr.svg (หรือเปลี่ยนเป็น .png) */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/line-qr.svg" alt={`QR Code LINE Official ${LINE_ID}`} className="h-20 w-20" />
                  <figcaption className="text-left text-xs leading-snug text-muted">
                    สแกนเพื่อ
                    <br />
                    <span className="font-semibold text-charcoal">เพิ่มเพื่อน LINE</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur md:p-8">
            <h3 className="text-xl font-semibold text-white">ให้เราติดต่อกลับ</h3>
            <p className="mt-1 text-sm text-silver">ฝากชื่อและช่องทางติดต่อไว้ ทีมงานจะติดต่อกลับโดยเร็ว</p>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
