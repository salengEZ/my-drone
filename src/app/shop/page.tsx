import Link from 'next/link';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/shop/ProductCard';
import { prisma } from '@/lib/prisma';
import { CATEGORIES } from '@/lib/shop';

export const metadata: Metadata = {
  title: 'ร้านค้า — โดรนและอะไหล่ | MY DRONE',
  description: 'เลือกซื้อโดรนสำเร็จรูปและอะไหล่โดรนครบทุกหมวด',
};

export const dynamic = 'force-dynamic';

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const active = (CATEGORIES as readonly string[]).includes(category ?? '') ? category : undefined;

  const products = await prisma.product.findMany({
    where: active ? { category: active } : {},
    orderBy: [{ inStock: 'desc' }, { category: 'asc' }, { id: 'asc' }],
    select: { id: true, name: true, category: true, price: true, imageUrl: true, description: true, inStock: true },
  });

  const tabs = [{ key: undefined, label: 'ทั้งหมด' }, ...CATEGORIES.map((c) => ({ key: c as string, label: c }))];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-offwhite px-6 pb-24 pt-28 md:pt-32">
        <div className="container-x">
          <span className="eyebrow">MY DRONE SHOP</span>
          <h1 className="section-title">ร้านค้าโดรนและอะไหล่</h1>
          <p className="section-lead max-w-2xl">
            เลือกสินค้าใส่ตะกร้าแล้วสั่งซื้อได้เลย —{' '}
            <span className="font-medium text-accent">ระบบสั่งซื้อทดลอง ไม่มีการตัดเงินจริง</span>
          </p>

          <nav className="mt-8 flex flex-wrap gap-2" aria-label="หมวดหมู่สินค้า">
            {tabs.map((t) => {
              const on = t.key === active;
              return (
                <Link
                  key={t.label}
                  href={t.key ? `/shop?category=${encodeURIComponent(t.key)}` : '/shop'}
                  aria-current={on ? 'page' : undefined}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                    on ? 'bg-charcoal text-white' : 'border border-line bg-white text-charcoal hover:border-charcoal/30'
                  }`}
                >
                  {t.label}
                </Link>
              );
            })}
          </nav>

          {products.length === 0 ? (
            <p className="mt-12 rounded-2xl border border-dashed border-line bg-white p-12 text-center text-muted">
              ยังไม่มีสินค้าในหมวดนี้
            </p>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
