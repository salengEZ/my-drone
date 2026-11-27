import PageTitle from '@/components/admin/PageTitle';
import { ChangePasswordForm } from '@/components/forms/AuthForms';

export default function AdminPasswordPage() {
  return (
    <>
      <PageTitle title="เปลี่ยนรหัสผ่านแอดมิน" desc="หลังเปลี่ยน อุปกรณ์อื่นที่ login ค้างไว้จะถูกออกจากระบบทันที" />
      <section className="panel max-w-lg">
        <ChangePasswordForm dark />
      </section>
    </>
  );
}
