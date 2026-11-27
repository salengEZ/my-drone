import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductImage from '@/components/shop/ProductImage';
import AddToCartButton from '@/components/shop/AddToCartButton';
import { CheckIcon, ShieldCheckIcon, TruckIcon } from '@/components/icons';
import { prisma } from '@/lib/prisma';
import { formatPrice } from '@/lib/shop';

export const dynamic = 'force-dynamic';

async function getProduct(idParam: string) {
  const id = Number(idParam);
  if (!Number.isInteger(id) || id <= 0) return null;
  return prisma.product.findUnique({ where: { id } });
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const p = await getProduct((await params).id);
  return { title: p ? `${p.name} | MY DRONE` : 'ไม่พบสินค้า | MY DRONE', description: p?.description ?? undefined };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const p = await getProduct((await params).id);
  if (!p) notFound();

  const specs = (p.specs ?? '').split('\n').map((s) => s.trim()).filter(Boolean);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-offwhite px-6 pb-24 pt-28 md:pt-32">
        <div className="container-x">
          <nav className="text-sm text-muted" aria-label="breadcrumb">
            <Link href="/shop" className="hover:text-charcoal">
              ร้านค้า
            </Link>
            <span className="mx-2">/</span>
            <Link href={`/shop?category=${encodeURIComponent(p.category)}`} className="hover:text-charcoal">
              {p.category}
            </Link>
          </nav>

          <div className="mt-6 grid gap-10 lg:grid-cols-2">
            <ProductImage src={p.imageUrl} alt={p.name} className="aspect-[4/3] rounded-3xl border border-line shadow-card" />

            <div>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-charcoal ring-1 ring-line">{p.category}</span>
              <h1 className="mt-4 text-3xl font-bold leading-snug text-charcoal">{p.name}</h1>
              <p className="mt-4 text-3xl font-bold text-accent tabular-nums">{formatPrice(p.price)}</p>
              <p className={`mt-2 text-sm font-medium ${p.inStock ? 'text-emerald-700' : 'text-muted'}`}>
                {p.inStock ? '● มีสินค้าพร้อมส่ง' : '● สินค้าหมดชั่วคราว'}
              </p>
              {p.description && <p className="mt-6 leading-relaxed text-muted">{p.description}</p>}

              <AddToCartButton
                product={{ id: p.id, name: p.name, price: p.price, imageUrl: p.imageUrl, inStock: p.inStock }}
                withQuantity
                className="mt-8 max-w-md"
              />

              {specs.length > 0 && (
                <section className="mt-10">
                  <h2 className="font-semibold text-charcoal">สเปกสินค้า</h2>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {specs.map((s) => (
                      <li key={s} className="flex items-start gap-2 rounded-xl bg-white px-4 py-3 text-sm text-charcoal ring-1 ring-line">
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2.5} />
                        {s}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <ul className="mt-8 space-y-2 border-t border-line pt-6 text-sm text-muted">
                <li className="flex items-center gap-2">
                  <TruckIcon className="h-5 w-5 text-charcoal" /> จัดส่งทั่วไทย 1-3 วันทำการ
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheckIcon className="h-5 w-5 text-charcoal" /> รับประกันตามเงื่อนไขผู้ผลิต
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
