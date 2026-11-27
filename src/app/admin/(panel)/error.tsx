'use client';

export default function AdminError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="panel text-center">
      <h1 className="text-xl font-bold text-charcoal">เกิดข้อผิดพลาด</h1>
      <p className="mt-2 text-muted">
        {process.env.NODE_ENV === 'development' ? error.message : 'ทำรายการไม่สำเร็จ กรุณาตรวจสอบข้อมูลแล้วลองใหม่'}
      </p>
      <button type="button" onClick={reset} className="btn-dark mt-6">
        ลองใหม่
      </button>
    </div>
  );
}
