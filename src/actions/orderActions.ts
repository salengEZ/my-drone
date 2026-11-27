'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { getCurrentUser, requireAdmin } from '@/lib/auth';
import { MAX_QTY, type OrderStatusKey } from '@/lib/shop';

export type PlaceOrderInput = {
  items: { productId: number; quantity: number }[];
  name: string;
  phone: string;
  address: string;
  note?: string;
};

export type PlaceOrderResult = { ok: true; orderId: number } | { ok: false; error: string; needLogin?: boolean };

const PHONE_RE = /^[0-9+\-\s()]{8,20}$/;
const STATUSES: OrderStatusKey[] = ['PREPARING', 'SHIPPED', 'DELIVERED', 'CANCELLED'];

function refresh() {
  revalidatePath('/admin', 'layout');
  revalidatePath('/account');
  revalidatePath('/orders/[id]', 'page');
}

/** สั่งซื้อ (ทดลอง) — คำนวณราคาใหม่จากฐานข้อมูลเสมอ ไม่เชื่อราคาจากตะกร้าฝั่ง browser */
export async function placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'กรุณาเข้าสู่ระบบก่อนสั่งซื้อ', needLogin: true };

  const name = String(input?.name ?? '').trim().slice(0, 100);
  const phone = String(input?.phone ?? '').trim().slice(0, 20);
  const address = String(input?.address ?? '').trim().slice(0, 500);
  const note = String(input?.note ?? '').trim().slice(0, 500);
  if (!name) return { ok: false, error: 'กรุณากรอกชื่อผู้รับ' };
  if (!PHONE_RE.test(phone)) return { ok: false, error: 'กรุณากรอกเบอร์โทรให้ถูกต้อง' };
  if (address.length < 10) return { ok: false, error: 'กรุณากรอกที่อยู่จัดส่งให้ครบถ้วน' };

  // รวมรายการซ้ำ + ตรวจจำนวน
  const qtyById = new Map<number, number>();
  for (const it of Array.isArray(input?.items) ? input.items.slice(0, 50) : []) {
    const id = Number(it?.productId);
    const qty = Math.floor(Number(it?.quantity));
    if (!Number.isInteger(id) || id <= 0 || !Number.isFinite(qty) || qty <= 0) continue;
    qtyById.set(id, Math.min(MAX_QTY, (qtyById.get(id) ?? 0) + qty));
  }
  if (qtyById.size === 0) return { ok: false, error: 'ตะกร้าว่าง' };

  const products = await prisma.product.findMany({ where: { id: { in: [...qtyById.keys()] } } });
  if (products.length !== qtyById.size) return { ok: false, error: 'มีสินค้าบางรายการถูกลบไปแล้ว กรุณาตรวจสอบตะกร้า' };
  const outOfStock = products.filter((p) => !p.inStock);
  if (outOfStock.length) return { ok: false, error: `สินค้าหมด: ${outOfStock.map((p) => p.name).join(', ')}` };

  const items = products.map((p) => ({
    productId: p.id,
    name: p.name,
    price: p.price,
    imageUrl: p.imageUrl,
    quantity: qtyById.get(p.id)!,
  }));
  const total = items.reduce((sum, it) => sum + it.price * it.quantity, 0);

  const order = await prisma.order.create({
    data: {
      userId: user.id,
      total,
      shippingName: name,
      shippingPhone: phone,
      shippingAddress: address,
      note: note || null,
      items: { create: items },
    },
  });

  refresh();
  return { ok: true, orderId: order.id };
}

/** ลูกค้ายกเลิกคำสั่งซื้อของตัวเองได้ ระหว่างที่ยัง "กำลังเตรียมสินค้า" */
export async function cancelOrder(orderId: number) {
  const user = await getCurrentUser();
  if (!user) return;
  await prisma.order.updateMany({
    where: { id: Number(orderId), userId: user.id, status: 'PREPARING' },
    data: { status: 'CANCELLED' },
  });
  refresh();
}

/** แอดมินเปลี่ยนสถานะคำสั่งซื้อ */
export async function setOrderStatus(orderId: number, fd: FormData) {
  await requireAdmin();
  const status = String(fd.get('status')) as OrderStatusKey;
  if (!STATUSES.includes(status)) throw new Error('สถานะไม่ถูกต้อง');
  await prisma.order.update({ where: { id: Number(orderId) }, data: { status } });
  refresh();
}
