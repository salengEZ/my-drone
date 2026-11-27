// ค่าคงที่และฟังก์ชันของร้านค้า — ใช้ได้ทั้งฝั่ง server และ client
// (ห้าม import Prisma Client ในไฟล์นี้ เพราะ component ฝั่ง client ใช้ด้วย)

export const CATEGORIES = ['โดรน', 'อะไหล่'] as const;
export type Category = (typeof CATEGORIES)[number];

export type OrderStatusKey = 'PREPARING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';

export const ORDER_STATUS: Record<OrderStatusKey, { label: string; badge: string }> = {
  PREPARING: { label: 'กำลังเตรียมสินค้า', badge: 'bg-accent-soft text-accent' },
  SHIPPED: { label: 'จัดส่งแล้ว', badge: 'bg-sky-50 text-sky-700' },
  DELIVERED: { label: 'ได้รับสินค้าแล้ว', badge: 'bg-emerald-50 text-emerald-700' },
  CANCELLED: { label: 'ยกเลิก', badge: 'bg-slate-100 text-muted' },
};

export const MAX_QTY = 99;

const baht = new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB', maximumFractionDigits: 0 });
export const formatPrice = (n: number) => baht.format(n);

export const orderNumber = (id: number) => `MD-${String(id).padStart(5, '0')}`;

/** รับเฉพาะลิงก์ https:// หรือไฟล์ใน /public */
export const safeImageUrl = (url: string | null | undefined) => (url && /^(https:\/\/|\/)/.test(url) ? url : null);
