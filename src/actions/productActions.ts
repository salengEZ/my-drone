'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { CATEGORIES, safeImageUrl } from '@/lib/shop';

function parse(fd: FormData) {
  const get = (k: string, max: number) => String(fd.get(k) ?? '').trim().slice(0, max);
  const name = get('name', 150);
  const category = get('category', 50);
  const price = Number(get('price', 20));
  if (!name) throw new Error('กรุณากรอกชื่อสินค้า');
  if (!(CATEGORIES as readonly string[]).includes(category)) throw new Error('หมวดหมู่ไม่ถูกต้อง');
  if (!Number.isFinite(price) || price < 0 || price > 10_000_000) throw new Error('ราคาไม่ถูกต้อง');
  return {
    name,
    category,
    price: Math.round(price * 100) / 100,
    imageUrl: safeImageUrl(get('imageUrl', 1000)),
    description: get('description', 2000) || null,
    specs: get('specs', 2000) || null,
    inStock: fd.get('inStock') === 'on',
  };
}

function refresh() {
  revalidatePath('/shop', 'layout');
  revalidatePath('/admin', 'layout');
}

export async function createProduct(fd: FormData) {
  await requireAdmin();
  await prisma.product.create({ data: parse(fd) });
  refresh();
}

export async function updateProduct(id: number, fd: FormData) {
  await requireAdmin();
  await prisma.product.update({ where: { id: Number(id) }, data: parse(fd) });
  refresh();
}

/** ลบสินค้า — คำสั่งซื้อเก่ายังเก็บชื่อ/ราคา/รูปไว้ครบ */
export async function deleteProduct(id: number) {
  await requireAdmin();
  await prisma.product.delete({ where: { id: Number(id) } });
  refresh();
}
