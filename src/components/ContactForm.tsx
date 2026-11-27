'use client';

import { useActionState } from 'react';
import { createContactLead, type ContactState } from '@/actions/contactActions';
import { CheckIcon } from './icons';

const initialState: ContactState = { status: 'idle', message: '' };

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(createContactLead, initialState);

  if (state.status === 'success') {
    return (
      <div role="status" className="mt-6 flex items-start gap-3 rounded-2xl bg-white/10 p-5 text-white">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent">
          <CheckIcon className="h-4 w-4" strokeWidth={3} />
        </span>
        <p className="leading-relaxed">{state.message}</p>
      </div>
    );
  }

  const f = state.fields;

  return (
    <form action={formAction} className="mt-6 space-y-3">
      <div>
        <label htmlFor="cf-name" className="sr-only">
          ชื่อ
        </label>
        <input id="cf-name" name="name" required maxLength={100} placeholder="ชื่อ *" autoComplete="name" defaultValue={f?.name} className="field" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-phone" className="sr-only">
            เบอร์โทร
          </label>
          <input id="cf-phone" name="phone" type="tel" maxLength={20} placeholder="เบอร์โทร" autoComplete="tel" defaultValue={f?.phone} className="field" />
        </div>
        <div>
          <label htmlFor="cf-email" className="sr-only">
            อีเมล
          </label>
          <input id="cf-email" name="email" type="email" maxLength={150} placeholder="อีเมล" autoComplete="email" defaultValue={f?.email} className="field" />
        </div>
      </div>
      <div>
        <label htmlFor="cf-message" className="sr-only">
          รายละเอียด
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={3}
          maxLength={1000}
          placeholder="สนใจสินค้า / บริการอะไร (ไม่บังคับ)"
          defaultValue={f?.message}
          className="field resize-none"
        />
      </div>

      {/* honeypot กันบอท */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {state.status === 'error' && (
        <p role="alert" className="rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-200">
          {state.message}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn-primary w-full">
        {pending ? 'กำลังส่ง…' : 'ส่งข้อมูล'}
      </button>
      <p className="text-center text-xs text-silver/80">ข้อมูลของคุณใช้เพื่อการติดต่อกลับเท่านั้น</p>
    </form>
  );
}
