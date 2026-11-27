import { redirect } from 'next/navigation';

// แอดมินใช้หน้า login เดียวกับลูกค้าแล้ว — เก็บ URL เดิมไว้ให้ลิงก์เก่ายังใช้ได้
export default function AdminLoginRedirect() {
  redirect('/login');
}
