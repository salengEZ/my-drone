'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import CartButton from './shop/CartButton';
import { ChatIcon, CloseIcon, MenuIcon, UserIcon } from './icons';
import { LINE_URL } from '@/lib/site';

// ใช้ "/#..." เพื่อให้ลิงก์ทำงานได้จากทุกหน้า (เช่น หน้าร้านค้า) ไม่ใช่แค่หน้าแรก
const links = [
  { href: '/#home', label: 'หน้าแรก' },
  { href: '/shop', label: 'ร้านค้า' },
  { href: '/#services', label: 'บริการ' },
  { href: '/#reviews', label: 'ผลงาน' },
  { href: '/#faq', label: 'คำถาม' },
  { href: '/#contact', label: 'ติดต่อเรา' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Sticky: โปร่งใสเมื่ออยู่บนสุด → Slate Charcoal เมื่อเลื่อนลง
  const dark = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        dark ? 'bg-charcoal/95 shadow-lg shadow-charcoal-deep/20 backdrop-blur' : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between px-4 sm:px-6 md:h-20" aria-label="เมนูหลัก">
        <a href="/#home" aria-label="MY DRONE — กลับหน้าแรก" onClick={() => setOpen(false)}>
          <Logo variant={dark ? 'light' : 'dark'} />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`rounded-lg px-3 py-2 text-[15px] font-medium transition-colors ${
                  dark
                    ? 'text-slate-200 hover:bg-white/10 hover:text-white'
                    : 'text-charcoal/80 hover:bg-charcoal/5 hover:text-charcoal'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {/* /account จะพาไปหน้า login อัตโนมัติถ้ายังไม่ได้เข้าสู่ระบบ */}
          <Link
            href="/account"
            className={`hidden items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors md:inline-flex ${
              dark ? 'text-slate-200 hover:bg-white/10 hover:text-white' : 'text-charcoal/80 hover:bg-charcoal/5 hover:text-charcoal'
            }`}
          >
            <UserIcon className="h-4 w-4" />
            เข้าสู่ระบบ
          </Link>
          <a
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden !px-4 !py-2.5 text-sm sm:inline-flex"
          >
            <ChatIcon className="h-4 w-4" />
            ติดต่อผ่าน LINE
          </a>
          <CartButton dark={dark} onClick={() => setOpen(false)} />
          <button
            type="button"
            className={`grid h-11 w-11 place-items-center rounded-xl transition-colors lg:hidden ${
              dark ? 'text-white hover:bg-white/10' : 'text-charcoal hover:bg-charcoal/5'
            }`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'ปิดเมนู' : 'เปิดเมนู'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {/* Hamburger Menu (Mobile / Tablet) */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`overflow-hidden transition-[max-height] duration-300 lg:hidden ${open ? 'max-h-[85vh]' : 'max-h-0'}`}
      >
        <ul className="space-y-1 border-t border-white/10 px-4 pb-6 pt-3">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 text-base font-medium text-slate-100 hover:bg-white/10"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <Link
              href="/account"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-3 text-base font-medium text-slate-100 hover:bg-white/10"
            >
              <UserIcon className="h-5 w-5" />
              เข้าสู่ระบบ / บัญชีของฉัน
            </Link>
          </li>
          <li className="pt-3">
            <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
              <ChatIcon className="h-5 w-5" />
              ติดต่อผ่าน LINE
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
