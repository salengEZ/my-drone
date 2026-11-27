import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { createHash, randomBytes } from 'node:crypto';
import type { Role } from '@prisma/client';
import { prisma } from './prisma';

const COOKIE = 'md_session';
const TTL_MS: Record<Role, number> = {
  ADMIN: 12 * 60 * 60 * 1000, // แอดมิน: 12 ชั่วโมง
  CUSTOMER: 30 * 24 * 60 * 60 * 1000, // ลูกค้า: 30 วัน
};

const sha256 = (token: string) => createHash('sha256').update(token).digest('hex');

export type SessionUser = {
  id: number;
  email: string;
  name: string;
  phone: string | null;
  role: Role;
  createdAt: Date;
};

/** สร้าง session ใหม่ + ตั้ง cookie (เรียกได้เฉพาะใน Server Action) */
export async function createSession(userId: number, role: Role) {
  const token = randomBytes(32).toString('base64url');
  const expiresAt = new Date(Date.now() + TTL_MS[role]);
  await prisma.session.deleteMany({ where: { userId, expiresAt: { lt: new Date() } } });
  await prisma.session.create({ data: { id: sha256(token), userId, expiresAt } });
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    expires: expiresAt,
  });
}

async function currentSessionId(): Promise<string | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  return token ? sha256(token) : null;
}

/** ผู้ใช้ที่ login อยู่ (หรือ null) — cache ไว้ต่อ 1 request */
export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const id = await currentSessionId();
  if (!id) return null;
  const session = await prisma.session.findUnique({
    where: { id },
    include: { user: { select: { id: true, email: true, name: true, phone: true, role: true, createdAt: true } } },
  });
  if (!session || session.expiresAt.getTime() < Date.now()) return null;
  return session.user;
});

export async function destroySession() {
  const jar = await cookies();
  const id = await currentSessionId();
  if (id) await prisma.session.deleteMany({ where: { id } });
  jar.delete(COOKIE);
}

/** ออกจากระบบทุกอุปกรณ์ ยกเว้นอุปกรณ์ปัจจุบัน (ใช้หลังเปลี่ยนรหัสผ่าน) */
export async function deleteOtherSessions(userId: number) {
  const id = await currentSessionId();
  await prisma.session.deleteMany({ where: { userId, ...(id ? { NOT: { id } } : {}) } });
}

export async function requireCustomer(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) redirect('/login');
  if (user.role === 'ADMIN') redirect('/admin');
  return user;
}

export async function requireAdmin(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) redirect('/login');
  if (user.role !== 'ADMIN') redirect('/account');
  return user;
}
