import type { ReactNode } from 'react';
import Reveal from './Reveal';

type Props = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: 'center' | 'left';
  dark?: boolean;
};

export default function SectionHeader({ eyebrow, title, lead, align = 'center', dark = false }: Props) {
  return (
    <Reveal className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className={`section-title ${dark ? '!text-white' : ''}`}>{title}</h2>
      {lead && <p className={`section-lead ${dark ? '!text-silver' : ''}`}>{lead}</p>}
    </Reveal>
  );
}
