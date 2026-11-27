import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import PainPoints from '@/components/PainPoints';
import Features from '@/components/Features';
import Services from '@/components/Services';
import Process from '@/components/Process';
import Reviews from '@/components/Reviews';
import FAQ from '@/components/FAQ';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';
import StickyLineBar from '@/components/StickyLineBar';

// ดึงรีวิว/FAQ จากฐานข้อมูลใหม่ทุก 5 นาที (ISR)
export const revalidate = 300;

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <PainPoints />
        <Features />
        <Services />
        <Process />
        <Reviews />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
      <StickyLineBar />
    </>
  );
}
