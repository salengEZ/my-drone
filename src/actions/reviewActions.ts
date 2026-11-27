'use server';

import { revalidatePath } from 'next/cache';
import { prisma, hasDatabase } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { fallbackReviews, type ReviewItem } from '@/lib/content';

/** หน้าเว็บแสดงรีวิวได้สูงสุดกี่รายการ */
const MAX_ON_PAGE = 12;

function parse(fd: FormData) {
  const get = (k: string, max: number) => String(fd.get(k) ?? '').trim().slice(0, max);
  const name = get('name', 100);
  const role = get('role', 100);
  const content = get('content', 1000);
  const r = Math.round(Number(fd.get('rating')));
  const rating = Number.isFinite(r) ? Math.min(5, Math.max(1, r)) : 5;
  const url = get('avatarUrl', 500);
  // รับเฉพาะลิงก์ https หรือไฟล์ใน /public
  const avatarUrl = /^(https:\/\/|\/)/.test(url) ? url : null;
  if (!name || !role || !content) throw new Error('กรุณากรอกชื่อ บทบาท และข้อความรีวิว');
  return { name, role, content, rating, avatarUrl };
}

function refresh() {
  revalidatePath('/');
  revalidatePath('/admin', 'layout');
}

/** READ — ใช้ใน Reviews section (ถ้าเชื่อม DB ไม่ได้ จะใช้ข้อมูลสำรอง) */
export async function getReviews(): Promise<ReviewItem[]> {
  if (!hasDatabase()) return fallbackReviews;
  try {
    const rows = await prisma.review.findMany({ orderBy: { createdAt: 'asc' }, take: MAX_ON_PAGE });
    if (rows.length === 0) return fallbackReviews;
    return rows.map((r) => ({
      id: r.id,
      name: r.name,
      role: r.role,
      content: r.content,
      rating: r.rating,
      avatarUrl: r.avatarUrl,
    }));
  } catch (err) {
    console.error('[getReviews] ใช้ข้อมูลสำรองแทน:', err);
    return fallbackReviews;
  }
}

/** CREATE — แอดมินเท่านั้น */
export async function createReview(fd: FormData) {
  await requireAdmin();
  await prisma.review.create({ data: parse(fd) });
  refresh();
}

/** UPDATE — แอดมินเท่านั้น */
export async function updateReview(id: number, fd: FormData) {
  await requireAdmin();
  await prisma.review.update({ where: { id: Number(id) }, data: parse(fd) });
  refresh();
}

/** DELETE — แอดมินเท่านั้น */
export async function deleteReview(id: number) {
  await requireAdmin();
  await prisma.review.delete({ where: { id: Number(id) } });
  refresh();
}
