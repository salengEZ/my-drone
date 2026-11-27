// จำกัดการเดารหัสผ่าน: ผิดครบ 5 ครั้งใน 15 นาที → ล็อก 15 นาที
// เก็บในหน่วยความจำของเซิร์ฟเวอร์ (เพียงพอสำหรับเซิร์ฟเวอร์เครื่องเดียว)

type Entry = { fails: number; first: number; lockedUntil: number };

const MAX_FAILS = 5;
const WINDOW_MS = 15 * 60 * 1000;
const store = new Map<string, Entry>();

/** คืนจำนวนนาทีที่ยังถูกล็อก (0 = ไม่ถูกล็อก) */
export function lockedMinutes(key: string): number {
  const e = store.get(key);
  if (!e) return 0;
  const now = Date.now();
  if (e.lockedUntil > now) return Math.ceil((e.lockedUntil - now) / 60000);
  if (now - e.first > WINDOW_MS) store.delete(key);
  return 0;
}

export function recordFail(key: string) {
  const now = Date.now();
  let e = store.get(key);
  if (!e || now - e.first > WINDOW_MS) e = { fails: 0, first: now, lockedUntil: 0 };
  e.fails += 1;
  if (e.fails >= MAX_FAILS) e.lockedUntil = now + WINDOW_MS;
  store.set(key, e);
}

export function clearFails(key: string) {
  store.delete(key);
}
