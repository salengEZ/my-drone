import Link from 'next/link';
import PageTitle from '@/components/admin/PageTitle';
import ImageUrlField from '@/components/admin/ImageUrlField';
import ConfirmButton from '@/components/forms/ConfirmButton';
import SubmitButton from '@/components/forms/SubmitButton';
import ProductImage from '@/components/shop/ProductImage';
import { createProduct, deleteProduct, updateProduct } from '@/actions/productActions';
import { prisma } from '@/lib/prisma';
import { CATEGORIES, formatPrice } from '@/lib/shop';

type ProductValues = {
  name: string;
  category: string;
  price: number;
  imageUrl: string | null;
  description: string | null;
  specs: string | null;
  inStock: boolean;
};

function ProductFields({ prefix, p }: { prefix: string; p?: ProductValues }) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-[1fr_160px_160px]">
        <div>
          <label htmlFor={`${prefix}-name`} className="label">
            ชื่อสินค้า *
          </label>
          <input id={`${prefix}-name`} name="name" required maxLength={150} defaultValue={p?.name} className="input" />
        </div>
        <div>
          <label htmlFor={`${prefix}-cat`} className="label">
            หมวดหมู่
          </label>
          <select id={`${prefix}-cat`} name="category" defaultValue={p?.category ?? CATEGORIES[0]} className="input">
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${prefix}-price`} className="label">
            ราคา (บาท) *
          </label>
          <input id={`${prefix}-price`} name="price" type="number" min={0} step="any" required defaultValue={p?.price} className="input" />
        </div>
      </div>
      <ImageUrlField id={`${prefix}-img`} defaultValue={p?.imageUrl} />
      <div>
        <label htmlFor={`${prefix}-desc`} className="label">
          รายละเอียด
        </label>
        <textarea id={`${prefix}-desc`} name="description" maxLength={2000} rows={2} defaultValue={p?.description ?? ''} className="input resize-y" />
      </div>
      <div>
        <label htmlFor={`${prefix}-specs`} className="label">
          สเปก (บรรทัดละ 1 ข้อ)
        </label>
        <textarea id={`${prefix}-specs`} name="specs" maxLength={2000} rows={3} defaultValue={p?.specs ?? ''} className="input resize-y" />
      </div>
      <label className="flex items-center gap-2 text-sm font-medium text-charcoal">
        <input type="checkbox" name="inStock" defaultChecked={p?.inStock ?? true} className="h-4 w-4 accent-[#EA580C]" />
        มีสินค้าพร้อมขาย
      </label>
    </div>
  );
}

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: [{ category: 'asc' }, { id: 'asc' }],
    include: { _count: { select: { orderItems: true } } },
  });

  return (
    <>
      <PageTitle
        title="สินค้า"
        desc="สินค้าที่แสดงในหน้าร้านค้า — เปลี่ยนรูปได้โดยวางลิงก์รูปใหม่"
        actions={
          <Link href="/shop" target="_blank" className="btn btn-sm border border-line bg-white text-charcoal">
            ดูหน้าร้านค้า ↗
          </Link>
        }
      />

      <details className="panel">
        <summary className="cursor-pointer text-lg font-semibold text-charcoal">+ เพิ่มสินค้าใหม่</summary>
        <form action={createProduct} className="mt-5 space-y-4 border-t border-line pt-5">
          <ProductFields prefix="new" />
          <SubmitButton>เพิ่มสินค้า</SubmitButton>
        </form>
      </details>

      <h2 className="mb-3 mt-10 text-lg font-semibold text-charcoal">สินค้าทั้งหมด ({products.length})</h2>
      <ul className="space-y-3">
        {products.map((p) => (
          <li key={p.id} className="panel">
            <div className="flex gap-4">
              <ProductImage src={p.imageUrl} alt={p.name} className="h-20 w-24 shrink-0 rounded-xl sm:h-24 sm:w-32" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold text-charcoal">{p.name}</p>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-muted">{p.category}</span>
                  {!p.inStock && <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs font-semibold text-red-600">สินค้าหมด</span>}
                </div>
                <p className="mt-1 text-lg font-bold tabular-nums text-charcoal">{formatPrice(p.price)}</p>
                <p className="text-xs text-muted">ถูกสั่งซื้อแล้ว {p._count.orderItems} ครั้ง</p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-start gap-2">
              <details className="w-full">
                <summary className="btn btn-sm inline-flex cursor-pointer list-none border border-line text-charcoal hover:bg-offwhite">
                  แก้ไข / เปลี่ยนรูป
                </summary>
                <form action={updateProduct.bind(null, p.id)} className="mt-4 space-y-4 border-t border-line pt-4">
                  <ProductFields prefix={`p${p.id}`} p={p} />
                  <SubmitButton className="btn-dark btn-sm">บันทึกการแก้ไข</SubmitButton>
                </form>
              </details>
              <form action={deleteProduct.bind(null, p.id)}>
                <ConfirmButton message={`ลบสินค้า “${p.name}”? (คำสั่งซื้อเก่ายังเก็บข้อมูลไว้)`}>ลบ</ConfirmButton>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
