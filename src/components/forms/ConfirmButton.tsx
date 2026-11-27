'use client';

import type { ReactNode } from 'react';
import { useFormStatus } from 'react-dom';

/** ปุ่ม submit ที่ถามยืนยันก่อน (ใช้กับการลบ) */
export default function ConfirmButton({
  message,
  children,
  className = 'btn btn-sm border border-red-200 text-red-600 hover:bg-red-50',
}: {
  message: string;
  children: ReactNode;
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={className}
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
    >
      {pending ? 'กำลังลบ…' : children}
    </button>
  );
}
