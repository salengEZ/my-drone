import type { InputHTMLAttributes } from 'react';

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  name: string;
  hint?: string;
};

/** ช่องกรอกข้อมูล + label (ส่ง id มาเองเมื่อมีหลายฟอร์มในหน้าเดียวกัน) */
export default function Field({ label, name, hint, id, ...rest }: Props) {
  const fieldId = id ?? `f-${name}`;
  return (
    <div>
      <label htmlFor={fieldId} className="label">
        {label}
      </label>
      <input id={fieldId} name={name} className="input" {...rest} />
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}
