'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { createHash, timingSafeEqual } from 'node:crypto';
import { Prisma, type Role } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { createSession, deleteOtherSessions, destroySession, getCurrentUser } from '@/lib/auth';
import { dummyVerify, hashPassword, MAX_PASSWORD, MIN_PASSWORD, verifyPassword } from '@/lib/password';
import { clearFails, lockedMinutes, recordFail } from '@/lib/rateLimit';

export type FormState = {
  error?: string;
  success?: string;
  values?: Record<string, string>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9+\-\s()]{8,20}$/;

const text = (fd: FormData, key: string, max = 200) => String(fd.get(key) ?? '').trim().slice(0, max);
const raw = (fd: FormData, key: string) => String(fd.get(key) ?? '');
const homeFor = (role: Role) => (role === 'ADMIN' ? '/admin' : '/account');

/** หน้าที่จะกลับไปหลัง login (รับเฉพาะ path ภายในเว็บ กัน open redirect) */
function safeNext(fd: FormData): string | null {
  const next = String(fd.get('next') ?? '');
  return /^\/(?![/\\])[\w\-/?=&.%]*$/.test(next) ? next : null;
}

async function clientIp() {
  const h = await headers();
  return h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'local';
}

function passwordProblem(password: string, confirm: string): string | null {
  if (password.length < MIN_PASSWORD) return `รหัสผ่านต้องมีอย่างน้อย ${MIN_PASSWORD} ตัวอักษร`;
  if (password.length > MAX_PASSWORD) return 'รหัสผ่านยาวเกินไป';
  if (password !== confirm) return 'รหัสผ่านทั้งสองช่องไม่ตรงกัน';
  return null;
}

/** เทียบรหัสแอดมินกับ ADMIN_SIGNUP_CODE ใน .env แบบเวลาคงที่ */
function isAdminCode(code: string): boolean {
  const expected = process.env.ADMIN_SIGNUP_CODE;
  if (!expected) return false;
  const a = createHash('sha256').update(code).digest();
  const b = createHash('sha256').update(expected).digest();
  return timingSafeEqual(a, b);
}

/** สมัครสมาชิก — ถ้าใส่รหัสแอดมินถูก บัญชีจะเป็นแอดมิน */
export async function register(_prev: FormState, fd: FormData): Promise<FormState> {
  const name = text(fd, 'name', 100);
  const email = text(fd, 'email', 150).toLowerCase();
  const phone = text(fd, 'phone', 20);
  const adminCode = raw(fd, 'adminCode').trim().slice(0, 200);
  const values = { name, email, phone };

  if (!name) return { error: 'กรุณากรอกชื่อ', values };
  if (!EMAIL_RE.test(email)) return { error: 'รูปแบบอีเมลไม่ถูกต้อง', values };
  if (phone && !PHONE_RE.test(phone)) return { error: 'รูปแบบเบอร์โทรไม่ถูกต้อง', values };
  const problem = passwordProblem(raw(fd, 'password'), raw(fd, 'confirm'));
  if (problem) return { error: problem, values };

  let role: Role = 'CUSTOMER';
  if (adminCode) {
    const key = `admincode:${await clientIp()}`;
    const mins = lockedMinutes(key);
    if (mins) return { error: `ใส่รหัสแอดมินผิดหลายครั้งเกินไป กรุณารอ ${mins} นาที`, values };
    if (!isAdminCode(adminCode)) {
      recordFail(key);
      return { error: 'รหัสแอดมินไม่ถูกต้อง (ถ้าเป็นลูกค้าทั่วไป ให้เว้นช่องนี้ว่างไว้)', values };
    }
    clearFails(key);
    role = 'ADMIN';
  }

  let userId: number;
  try {
    const user = await prisma.user.create({
      data: { name, email, phone: phone || null, passwordHash: await hashPassword(raw(fd, 'password')), role },
    });
    userId = user.id;
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
      return { error: 'อีเมลนี้ถูกใช้สมัครแล้ว', values };
    }
    console.error('[register]', err);
    return { error: 'สมัครสมาชิกไม่สำเร็จ กรุณาลองใหม่', values };
  }

  await createSession(userId, role);
  redirect(safeNext(fd) ?? homeFor(role));
}

/** เข้าสู่ระบบ (ลูกค้าและแอดมินใช้หน้าเดียวกัน) */
export async function login(_prev: FormState, fd: FormData): Promise<FormState> {
  const email = text(fd, 'email', 150).toLowerCase();
  const password = raw(fd, 'password').slice(0, MAX_PASSWORD);
  const key = `login:${await clientIp()}`;

  const mins = lockedMinutes(key);
  if (mins) return { error: `ใส่รหัสผิดหลายครั้งเกินไป กรุณารอ ${mins} นาที`, values: { email } };

  const user = await prisma.user.findUnique({ where: { email } });
  const ok = user ? await verifyPassword(password, user.passwordHash) : await dummyVerify(password);

  if (!user || !ok) {
    recordFail(key);
    return { error: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง', values: { email } };
  }

  clearFails(key);
  await createSession(user.id, user.role);
  redirect(safeNext(fd) ?? homeFor(user.role));
}

export async function logout() {
  await destroySession();
  redirect('/');
}

export async function updateProfile(_prev: FormState, fd: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) redirect('/login');

  const name = text(fd, 'name', 100);
  const phone = text(fd, 'phone', 20);
  if (!name) return { error: 'กรุณากรอกชื่อ' };
  if (phone && !PHONE_RE.test(phone)) return { error: 'รูปแบบเบอร์โทรไม่ถูกต้อง' };

  await prisma.user.update({ where: { id: user.id }, data: { name, phone: phone || null } });
  revalidatePath('/account');
  revalidatePath('/admin', 'layout');
  return { success: 'บันทึกข้อมูลแล้ว' };
}

export async function changePassword(_prev: FormState, fd: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) redirect('/login');

  const full = await prisma.user.findUnique({ where: { id: user.id } });
  if (!full || !(await verifyPassword(raw(fd, 'current').slice(0, MAX_PASSWORD), full.passwordHash))) {
    return { error: 'รหัสผ่านปัจจุบันไม่ถูกต้อง' };
  }
  const next = raw(fd, 'password');
  const problem = passwordProblem(next, raw(fd, 'confirm'));
  if (problem) return { error: problem };

  await prisma.user.update({ where: { id: user.id }, data: { passwordHash: await hashPassword(next) } });
  await deleteOtherSessions(user.id);
  return { success: 'เปลี่ยนรหัสผ่านแล้ว อุปกรณ์อื่นที่ login ไว้จะถูกออกจากระบบ' };
}
