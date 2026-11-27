'use client';

import { useEffect, useState } from 'react';
import { ChatIcon } from './icons';
import { LINE_URL } from '@/lib/site';

/** Sticky CTA Bar ด้านล่าง — แสดงเฉพาะมือถือ หลังเลื่อนผ่าน Hero */
export default function StickyLineBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      inert={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 md:hidden ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
        <ChatIcon className="h-5 w-5" />
        ปรึกษาฟรีผ่าน LINE
      </a>
    </div>
  );
}
