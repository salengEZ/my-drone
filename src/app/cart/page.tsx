import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartView from '@/components/shop/CartView';
import { getCurrentUser } from '@/lib/auth';

export const metadata: Metadata = { title: 'ตะกร้าสินค้า | MY DRONE', robots: { index: false } };

export default async function CartPage() {
  const user = await getCurrentUser();

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-offwhite px-6 pb-24 pt-28 md:pt-32">
        <div className="container-x">
          <h1 className="text-3xl font-bold text-charcoal">ตะกร้าสินค้า</h1>
          <CartView user={user ? { name: user.name, phone: user.phone } : null} />
        </div>
      </main>
      <Footer />
    </>
  );
}
