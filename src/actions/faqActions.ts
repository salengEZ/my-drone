'use server';

import { revalidatePath } from 'next/cache';
import { prisma, hasDatabase } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { fallbackFaqs, type FaqItem } from '@/lib/content';

function parse(fd: FormData) {
  const question = String(fd.get('question') ?? '').trim().slice(0, 300);
  const answer = String(fd.get('answer') ?? '').trim().slice(0, 3000);
  const n = Math.round(Number(fd.get('sortOrder')));
  const sortOrder = Number.isFinite(n) ? n : 0;
  if (!question || !answer) throw new Error('กรุณากรอกคำถามและคำตอบ');
  return { question, answer, sortOrder };
}

function refresh() {
  revalidatePath('/');
  revalidatePath('/admin', 'layout');
}

/** READ — ใช้ใน FAQ section (ถ้าเชื่อม DB ไม่ได้ จะใช้ข้อมูลสำรอง) */
export async function getFaqs(): Promise<FaqItem[]> {
  if (!hasDatabase()) return fallbackFaqs;
  try {
    const rows = await prisma.fAQ.findMany({ orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }] });
    return rows.length > 0 ? rows : fallbackFaqs;
  } catch (err) {
    console.error('[getFaqs] ใช้ข้อมูลสำรองแทน:', err);
    return fallbackFaqs;
  }
}

/** CREATE — แอดมินเท่านั้น */
export async function createFaq(fd: FormData) {
  await requireAdmin();
  await prisma.fAQ.create({ data: parse(fd) });
  refresh();
}

/** UPDATE — แอดมินเท่านั้น */
export async function updateFaq(id: number, fd: FormData) {
  await requireAdmin();
  await prisma.fAQ.update({ where: { id: Number(id) }, data: parse(fd) });
  refresh();
}

/** DELETE — แอดมินเท่านั้น */
export async function deleteFaq(id: number) {
  await requireAdmin();
  await prisma.fAQ.delete({ where: { id: Number(id) } });
  refresh();
}
