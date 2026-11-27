import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Inter, Prompt } from 'next/font/google';
import CartProvider from '@/components/shop/CartProvider';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const prompt = Prompt({
  subsets: ['thai', 'latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-prompt',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MY DRONE — โดรนและอะไหล่ครบวงจร | Aircraft Parts & UAV Components',
  description:
    'จำหน่ายโดรนสำเร็จรูปทุกประเภท พร้อมชิ้นส่วน อะไหล่ และบริการประกอบอากาศยานไร้คนขับ ครบจบในที่เดียว ปรึกษาฟรีผ่าน LINE',
  keywords: ['โดรน', 'อะไหล่โดรน', 'โดรนเกษตร', 'โดรน FPV', 'โดรนสำรวจ', 'UAV', 'ประกอบโดรน'],
  openGraph: {
    title: 'MY DRONE — โดรนและอะไหล่ครบวงจร',
    description: 'จำหน่ายโดรนสำเร็จรูป ชิ้นส่วน อะไหล่ และบริการประกอบอากาศยานไร้คนขับ',
    locale: 'th_TH',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#1E293B',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="th" className={`${inter.variable} ${prompt.variable}`}>
      <body className="font-sans antialiased">
        <noscript>
          <style>{'.reveal{opacity:1;transform:none}'}</style>
        </noscript>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
