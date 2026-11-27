'use client';

import { useId, useState } from 'react';
import type { FaqItem } from '@/lib/content';

export default function FAQAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <div className="divide-y divide-silver/40 border-y border-silver/40">
      {items.map((f, i) => {
        const isOpen = open === i;
        const btnId = `${uid}-q${i}`;
        const panelId = `${uid}-a${i}`;
        return (
          <div key={f.id}>
            <h3>
              <button
                type="button"
                id={btnId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left text-base font-semibold text-charcoal transition-colors hover:text-accent md:text-lg"
              >
                <span>{f.question}</span>
                <span
                  className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                    isOpen ? 'border-accent bg-accent text-white' : 'border-silver/60 text-charcoal group-hover:border-accent group-hover:text-accent'
                  }`}
                  aria-hidden="true"
                >
                  {/* สัญลักษณ์ + / − หมุนเมื่อเปิด-ปิด */}
                  <span className={`absolute h-0.5 w-3.5 rounded bg-current transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  <span className={`absolute h-3.5 w-0.5 rounded bg-current transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            >
              <div className="overflow-hidden">
                <p className="pb-6 pr-4 leading-relaxed text-muted md:pr-14">{f.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
