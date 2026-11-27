// ข้อมูลติดต่อของร้าน — แก้ไขที่ไฟล์นี้ไฟล์เดียว ทุก Section จะอัปเดตตาม

export const LINE_ID = process.env.NEXT_PUBLIC_LINE_ID || '@mydrone';
export const LINE_URL = `https://line.me/R/ti/p/${encodeURIComponent(LINE_ID)}`;

// TODO: ใส่ข้อมูลจริงก่อนเปิดใช้งาน
export const CONTACT = {
  email: 'contact@mydrone.example',
  phone: '0X-XXXX-XXXX',
  phoneHref: 'tel:', // เช่น 'tel:+66812345678'
};

// TODO: ใส่ลิงก์โซเชียลจริง
export const SOCIAL = {
  facebook: '#',
  youtube: '#',
  instagram: '#',
};
