'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, StarIcon } from './icons';
import type { ReviewItem } from '@/lib/content';

const LEADING_VOWELS = /^[เแโใไ]/;

function initials(name: string) {
  const n = name.replace(/^คุณ\s*/, '').trim();
  if (!n) return '?';
  return LEADING_VOWELS.test(n) ? n.slice(0, 2) : n.charAt(0);
}

export default function ReviewsCarousel({ reviews }: { reviews: ReviewItem[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = track.current;
    update();
    el?.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el?.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('li');
    const step = card ? card.getBoundingClientRect().width + 24 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <div>
      <ul
        ref={track}
        className="no-scrollbar -mx-6 flex snap-x snap-mandatory scroll-px-6 gap-6 overflow-x-auto px-6 pb-6 pt-2"
        aria-label="รีวิวจากลูกค้า"
      >
        {reviews.map((r) => (
          <li key={r.id} className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
            <figure className="glass-card flex h-full flex-col">
              <div className="flex gap-1 text-accent" aria-label={`ให้คะแนน ${r.rating} จาก 5 ดาว`} role="img">
                {Array.from({ length: 5 }, (_, i) => (
                  <StarIcon key={i} className={`h-5 w-5 ${i < r.rating ? 'text-accent' : 'text-silver/40'}`} />
                ))}
              </div>
              <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-charcoal">“{r.content}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-charcoal/10 pt-5">
                {r.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={r.avatarUrl} alt="" className="h-11 w-11 rounded-full object-cover" />
                ) : (
                  <span
                    className="grid h-11 w-11 place-items-center rounded-full bg-charcoal text-base font-semibold text-white"
                    aria-hidden="true"
                  >
                    {initials(r.name)}
                  </span>
                )}
                <span>
                  <span className="block font-semibold text-charcoal">{r.name}</span>
                  <span className="block text-sm text-muted">{r.role}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex justify-center gap-3">
        <button
          type="button"
          onClick={() => scroll(-1)}
          disabled={!canPrev}
          aria-label="รีวิวก่อนหน้า"
          className="grid h-12 w-12 place-items-center rounded-full border border-charcoal/15 bg-white text-charcoal shadow-card transition hover:border-accent hover:text-accent disabled:opacity-40 disabled:hover:border-charcoal/15 disabled:hover:text-charcoal"
        >
          <ChevronLeftIcon />
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          disabled={!canNext}
          aria-label="รีวิวถัดไป"
          className="grid h-12 w-12 place-items-center rounded-full border border-charcoal/15 bg-white text-charcoal shadow-card transition hover:border-accent hover:text-accent disabled:opacity-40 disabled:hover:border-charcoal/15 disabled:hover:text-charcoal"
        >
          <ChevronRightIcon />
        </button>
      </div>
    </div>
  );
}
