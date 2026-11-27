'use client';

import { useState } from 'react';
import ProductImage from '../shop/ProductImage';

/** ช่องใส่ลิงก์รูป + พรีวิวทันทีที่วางลิงก์ */
export default function ImageUrlField({ id, defaultValue }: { id: string; defaultValue?: string | null }) {
  const [url, setUrl] = useState(defaultValue ?? '');
  return (
    <div className="grid gap-3 sm:grid-cols-[1fr_140px] sm:items-end">
      <div>
        <label htmlFor={id} className="label">
          ลิงก์รูปภาพ
        </label>
        <input
          id={id}
          name="imageUrl"
          type="url"
          maxLength={1000}
          value={url}
          onChange={(e) => setUrl(e.target.value.trim())}
          placeholder="https://images.unsplash.com/…"
          className="input"
        />
        <p className="mt-1 text-xs text-muted">คลิกขวาที่รูปบนเว็บไหนก็ได้ → “คัดลอกที่อยู่รูปภาพ” แล้ววางที่นี่ (ต้องขึ้นต้นด้วย https://)</p>
      </div>
      {/* key เปลี่ยนตาม url เพื่อรีเซ็ตสถานะ “รูปเสีย” เมื่อวางลิงก์ใหม่ */}
      <ProductImage key={url} src={url || null} alt="พรีวิวรูปสินค้า" className="aspect-[4/3] w-full rounded-xl border border-line" />
    </div>
  );
}
