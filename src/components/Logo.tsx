type LogoProps = {
  /** dark = ใช้บนพื้นสว่าง, light = ใช้บนพื้น Slate Charcoal */
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  className?: string;
};

/** โลโก้ MY DRONE — โดรน 4 ใบพัดล้อมโมโนแกรม M พร้อมจุดเน้นสี Amber (อ้างอิงจาก Brand Identity) */
export default function Logo({ variant = 'dark', showTagline = true, className = '' }: LogoProps) {
  const stroke = variant === 'light' ? '#FFFFFF' : '#1E293B';
  const sub = variant === 'light' ? 'text-silver' : 'text-muted';
  const rotors: Array<[number, number]> = [
    [12, 15],
    [52, 15],
    [12, 49],
    [52, 49],
  ];

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        className="h-10 w-10 shrink-0"
        fill="none"
        stroke={stroke}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20 23 13 16M44 23l7-7M20 41l-7 7M44 41l7 7" />
        {rotors.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={2.6} fill={stroke} stroke="none" />
            <path d={i % 2 === 0 ? `M${x - 8} ${y - 3}L${x + 8} ${y + 3}` : `M${x - 8} ${y + 3}L${x + 8} ${y - 3}`} strokeWidth={2} />
          </g>
        ))}
        <rect x={17} y={20} width={30} height={24} rx={12} />
        <path d="M25 37V27l7 7 7-7v10" />
        <path d="M34 36.5 38 40.5" stroke="#EA580C" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`text-lg font-bold tracking-[0.06em] ${variant === 'light' ? 'text-white' : 'text-charcoal'}`}>
          MY DRONE
        </span>
        {showTagline && (
          <span className={`mt-1 hidden text-[9px] font-medium tracking-[0.18em] sm:block ${sub}`}>
            AIRCRAFT PARTS &amp; UAV COMPONENTS
          </span>
        )}
      </span>
    </span>
  );
}
