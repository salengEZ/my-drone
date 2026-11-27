import Link from 'next/link';
import ProductImage from './ProductImage';
import AddToCartButton from './AddToCartButton';
import { formatPrice } from '@/lib/shop';

export type ProductCardData = {
  id: number;
  name: string;
  category: string;
  price: number;
  imageUrl: string | null;
  description: string | null;
  inStock: boolean;
};

export default function ProductCard({ p }: { p: ProductCardData }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      <Link href={`/shop/${p.id}`} className="relative block" aria-label={p.name}>
        <ProductImage src={p.imageUrl} alt={p.name} className="aspect-[4/3] transition-transform duration-500 group-hover:scale-[1.03]" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-charcoal backdrop-blur">
          {p.category}
        </span>
        {!p.inStock && (
          <span className="absolute right-3 top-3 rounded-full bg-charcoal/90 px-2.5 py-1 text-xs font-semibold text-white">สินค้าหมด</span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-semibold leading-snug text-charcoal">
          <Link href={`/shop/${p.id}`} className="hover:text-accent">
            {p.name}
          </Link>
        </h3>
        {p.description && <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">{p.description}</p>}
        <p className="mt-auto pt-4 text-xl font-bold text-charcoal tabular-nums">{formatPrice(p.price)}</p>
        <AddToCartButton product={p} className="mt-4" />
      </div>
    </article>
  );
}
