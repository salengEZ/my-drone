'use client';

import type { ReactNode } from 'react';
import { useFormStatus } from 'react-dom';

/** ปุ่ม submit ที่แสดงสถานะกำลังบันทึก (ใช้ในฟอร์มที่เรียก Server Action) */
export default function SubmitButton({
  children,
  className = 'btn-primary',
  pendingText = 'กำลังบันทึก…',
}: {
  children: ReactNode;
  className?: string;
  pendingText?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={className}>
      {pending ? pendingText : children}
    </button>
  );
}
