import Reveal from './Reveal';
import { ArrowRightIcon, ChatIcon, CheckIcon, DroneIcon } from './icons';
import { LINE_URL } from '@/lib/site';

const highlights = ['ส่งไว 1-3 วันทำการ', 'ปรึกษาสเปกฟรี', 'รับประกันสินค้า'];

const droneTypes = [
  { label: 'โดรนเกษตร', pos: 'left-0 top-[8%]', anim: 'motion-safe:animate-float' },
  { label: 'โดรนสำรวจ', pos: 'right-0 top-[16%]', anim: 'motion-safe:animate-float-slow' },
  { label: 'โดรน FPV', pos: 'left-[2%] bottom-[16%]', anim: 'motion-safe:animate-float-slow' },
  { label: 'โดรนถ่ายภาพ', pos: 'right-[3%] bottom-[7%]', anim: 'motion-safe:animate-float' },
];

export default function HeroSection() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden bg-white pt-16 md:pt-20">
      <div className="blueprint-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-40 top-1/4 h-[480px] w-[480px] rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative grid items-center gap-10 px-6 py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
        <div>
          <Reveal>
            <span className="eyebrow">Aircraft Parts &amp; UAV Components</span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 text-[2.35rem] font-bold leading-[1.25] text-charcoal sm:text-5xl lg:text-[3.35rem]">
              โดรนและอะไหล่ครบวงจร <span className="text-accent">สำหรับทุกภารกิจการบิน</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              จำหน่ายโดรนสำเร็จรูปทุกประเภท พร้อมชิ้นส่วน อะไหล่ และบริการประกอบอากาศยานไร้คนขับ ครบจบในที่เดียว
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="/shop" className="btn-primary btn-lg">
                ดูสินค้าทั้งหมด
                <ArrowRightIcon className="h-5 w-5" />
              </a>
              <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="btn-outline btn-lg">
                <ChatIcon className="h-5 w-5" />
                ปรึกษาผู้เชี่ยวชาญ
              </a>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-6">
              {highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-sm font-medium text-charcoal/80">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-accent-soft text-accent">
                    <CheckIcon className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <div className="relative mx-auto aspect-square w-full max-w-[520px]">
            <HeroDrone />
            {droneTypes.map((d) => (
              <div
                key={d.label}
                className={`absolute ${d.pos} ${d.anim} flex items-center gap-2 rounded-xl border border-line bg-white/90 px-3 py-2 text-sm font-semibold text-charcoal shadow-card backdrop-blur sm:px-4 sm:py-2.5`}
              >
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-charcoal text-white">
                  <DroneIcon className="h-4 w-4" />
                </span>
                {d.label}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** ภาพประกอบโดรนแบบ Flat Vector Geometric (ใบพัดหมุน) */
function HeroDrone() {
  const rotors: Array<[number, number]> = [
    [92, 98],
    [308, 98],
    [92, 302],
    [308, 302],
  ];
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="ภาพประกอบโดรน 4 ใบพัด">
      {/* blueprint guides */}
      <g fill="none" stroke="#CBD5E1" strokeWidth={1}>
        <circle cx={200} cy={200} r={178} strokeDasharray="3 7" />
        <circle cx={200} cy={200} r={128} stroke="#E2E8F0" />
        <path d="M200 8v384M8 200h384" stroke="#E2E8F0" strokeDasharray="2 6" />
      </g>

      {/* arms */}
      <g stroke="#1E293B" strokeWidth={14} strokeLinecap="round">
        <path d="M168 168 92 98M232 168l76-70M168 232l-76 70M232 232l76 70" />
      </g>
      <g stroke="#334155" strokeWidth={4} strokeLinecap="round">
        <path d="M168 168 92 98M232 168l76-70M168 232l-76 70M232 232l76 70" />
      </g>

      {/* rotors */}
      {rotors.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={54} fill="#94A3B8" fillOpacity={0.12} />
          <circle cx={x} cy={y} r={54} fill="none" stroke="#94A3B8" strokeOpacity={0.35} strokeDasharray="2 5" />
          <g className="motion-safe:animate-spin-fast" style={{ transformOrigin: `${x}px ${y}px` }}>
            <ellipse cx={x} cy={y} rx={50} ry={5.5} fill="#64748B" fillOpacity={0.75} />
            <ellipse cx={x} cy={y} rx={5.5} ry={50} fill="#64748B" fillOpacity={0.35} />
          </g>
          <circle cx={x} cy={y} r={14} fill="#1E293B" />
          <circle cx={x} cy={y} r={5} fill="#94A3B8" />
        </g>
      ))}

      {/* landing legs */}
      <g stroke="#94A3B8" strokeWidth={5} strokeLinecap="round" fill="none">
        <path d="M172 246 158 290h-18M228 246l14 44h18" />
      </g>

      {/* body */}
      <rect x={146} y={150} width={108} height={100} rx={36} fill="#FFFFFF" stroke="#1E293B" strokeWidth={6} />
      <path
        d="M178 220v-40l22 22 22-22v40"
        fill="none"
        stroke="#1E293B"
        strokeWidth={7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M210 214l13 13" stroke="#EA580C" strokeWidth={7} strokeLinecap="round" />

      {/* camera gimbal */}
      <rect x={184} y={252} width={32} height={22} rx={8} fill="#1E293B" />
      <circle cx={200} cy={263} r={6} fill="#0F172A" stroke="#94A3B8" strokeWidth={2} />
      <circle cx={202} cy={261} r={1.6} fill="#FFFFFF" />

      {/* status LED */}
      <circle cx={200} cy={164} r={4} fill="#EA580C" />
    </svg>
  );
}
