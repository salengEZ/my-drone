'use client';

import { useActionState } from 'react';
import { changePassword, login, register, updateProfile, type FormState } from '@/actions/authActions';
import Field from './Field';
import FormMessage from './FormMessage';

const empty: FormState = {};

export function LoginForm({ next }: { next?: string }) {
  const [state, action, pending] = useActionState(login, empty);
  return (
    <form action={action} className="space-y-4">
      {next && <input type="hidden" name="next" value={next} />}
      <Field label="อีเมล" name="email" type="email" autoComplete="email" required defaultValue={state.values?.email} />
      <Field label="รหัสผ่าน" name="password" type="password" autoComplete="current-password" required />
      <FormMessage state={state} />
      <button type="submit" disabled={pending} className="btn-primary w-full">
        {pending ? 'กำลังเข้าสู่ระบบ…' : 'เข้าสู่ระบบ'}
      </button>
    </form>
  );
}

export function RegisterForm({ next }: { next?: string }) {
  const [state, action, pending] = useActionState(register, empty);
  const v = state.values;
  return (
    <form action={action} className="space-y-4">
      {next && <input type="hidden" name="next" value={next} />}
      <Field label="ชื่อ-นามสกุล *" name="name" autoComplete="name" required maxLength={100} defaultValue={v?.name} />
      <Field label="อีเมล *" name="email" type="email" autoComplete="email" required maxLength={150} defaultValue={v?.email} />
      <Field label="เบอร์โทร" name="phone" type="tel" autoComplete="tel" maxLength={20} defaultValue={v?.phone} />
      <Field
        label="รหัสผ่าน *"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        minLength={8}
        hint="อย่างน้อย 8 ตัวอักษร"
      />
      <Field label="ยืนยันรหัสผ่าน *" name="confirm" type="password" autoComplete="new-password" required minLength={8} />

      <details className="rounded-xl border border-line bg-offwhite px-4 py-3 open:pb-4">
        <summary className="cursor-pointer text-sm font-medium text-muted">สำหรับเจ้าหน้าที่ / แอดมิน</summary>
        <div className="mt-3">
          <Field
            label="รหัสแอดมิน"
            name="adminCode"
            type="password"
            autoComplete="off"
            hint="ใส่เฉพาะผู้ดูแลระบบ — ลูกค้าทั่วไปเว้นว่างไว้"
          />
        </div>
      </details>

      <FormMessage state={state} />
      <button type="submit" disabled={pending} className="btn-primary w-full">
        {pending ? 'กำลังสมัคร…' : 'สมัครสมาชิก'}
      </button>
    </form>
  );
}

export function ProfileForm({ email, name, phone }: { email: string; name: string; phone: string | null }) {
  const [state, action, pending] = useActionState(updateProfile, empty);
  return (
    <form action={action} className="space-y-4">
      <Field label="อีเมล" name="email-readonly" id="p-email" value={email} disabled readOnly />
      <Field label="ชื่อ-นามสกุล" name="name" id="p-name" required maxLength={100} defaultValue={name} autoComplete="name" />
      <Field label="เบอร์โทร" name="phone" id="p-phone" type="tel" maxLength={20} defaultValue={phone ?? ''} autoComplete="tel" />
      <FormMessage state={state} />
      <button type="submit" disabled={pending} className="btn-primary">
        {pending ? 'กำลังบันทึก…' : 'บันทึกข้อมูล'}
      </button>
    </form>
  );
}

export function ChangePasswordForm({ dark = false }: { dark?: boolean }) {
  const [state, action, pending] = useActionState(changePassword, empty);
  return (
    <form action={action} className="space-y-4">
      <Field label="รหัสผ่านปัจจุบัน" name="current" id="cp-current" type="password" autoComplete="current-password" required />
      <Field
        label="รหัสผ่านใหม่"
        name="password"
        id="cp-new"
        type="password"
        autoComplete="new-password"
        required
        minLength={8}
        hint="อย่างน้อย 8 ตัวอักษร ยิ่งยาวยิ่งปลอดภัย"
      />
      <Field label="ยืนยันรหัสผ่านใหม่" name="confirm" id="cp-confirm" type="password" autoComplete="new-password" required minLength={8} />
      <FormMessage state={state} />
      <button type="submit" disabled={pending} className={dark ? 'btn-dark' : 'btn-primary'}>
        {pending ? 'กำลังบันทึก…' : 'เปลี่ยนรหัสผ่าน'}
      </button>
    </form>
  );
}
