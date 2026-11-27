'use server';

import { revalidatePath } from 'next/cache';
import { prisma, hasDatabase } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export type ContactFields = { name: string; phone: string; email: string; message: string };

export type ContactState = {
  status: 'idle' | 'success' | 'error';
  message: string;
  fields?: ContactFields;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9+\-\s()]{8,20}$/;

/** CREATE — บันทึกข้อมูลผู้ติดต่อจากฟอร์มใน CTA Section */
export async function createContactLead(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const get = (key: string) => String(formData.get(key) ?? '').trim();

  // ช่องดักบอท (ผู้ใช้จริงมองไม่เห็นช่องนี้)
  if (get('company')) return { status: 'success', message: 'ขอบคุณที่ติดต่อเรา' };

  const fields: ContactFields = {
    name: get('name').slice(0, 100),
    phone: get('phone').slice(0, 30),
    email: get('email').slice(0, 150),
    message: get('message').slice(0, 1000),
  };

  if (!fields.name) return { status: 'error', message: 'กรุณากรอกชื่อ', fields };
  if (!fields.phone && !fields.email)
    return { status: 'error', message: 'กรุณากรอกเบอร์โทรหรืออีเมลอย่างน้อยหนึ่งช่อง', fields };
  if (fields.phone && !PHONE_RE.test(fields.phone))
    return { status: 'error', message: 'รูปแบบเบอร์โทรไม่ถูกต้อง', fields };
  if (fields.email && !EMAIL_RE.test(fields.email))
    return { status: 'error', message: 'รูปแบบอีเมลไม่ถูกต้อง', fields };

  if (!hasDatabase()) {
    return { status: 'error', message: 'ระบบรับข้อมูลยังไม่พร้อมใช้งาน กรุณาติดต่อผ่าน LINE', fields };
  }

  try {
    // ถ้าลูกค้า login อยู่ ผูกข้อความกับบัญชี เพื่อดูประวัติได้ที่ /account
    const user = await getCurrentUser().catch(() => null);
    await prisma.contactLead.create({
      data: {
        name: fields.name,
        phone: fields.phone || null,
        email: fields.email || null,
        message: fields.message || null,
        source: 'landing-page',
        userId: user?.role === 'CUSTOMER' ? user.id : null,
      },
    });
    revalidatePath('/admin', 'layout');
    if (user) revalidatePath('/account');
    return { status: 'success', message: 'ขอบคุณที่ติดต่อเรา ทีมงานจะติดต่อกลับโดยเร็วที่สุด' };
  } catch (err) {
    console.error('[createContactLead]', err);
    return { status: 'error', message: 'บันทึกข้อมูลไม่สำเร็จ กรุณาลองใหม่ หรือติดต่อผ่าน LINE', fields };
  }
}
