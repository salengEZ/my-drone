'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

/** สลับสถานะข้อความติดต่อ: ใหม่ ↔ ติดต่อกลับแล้ว */
export async function setLeadHandled(id: number, handled: boolean) {
  await requireAdmin();
  await prisma.contactLead.update({ where: { id: Number(id) }, data: { handled: Boolean(handled) } });
  revalidatePath('/admin', 'layout');
  revalidatePath('/account');
}

export async function deleteLead(id: number) {
  await requireAdmin();
  await prisma.contactLead.delete({ where: { id: Number(id) } });
  revalidatePath('/admin', 'layout');
  revalidatePath('/account');
}
