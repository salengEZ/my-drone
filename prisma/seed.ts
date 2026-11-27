import { PrismaClient } from '@prisma/client';
import { fallbackReviews, fallbackFaqs, sampleProducts } from '../src/lib/content';

const prisma = new PrismaClient();

// ใส่ข้อมูลเริ่มต้นเฉพาะตารางที่ยังว่าง — รันซ้ำได้โดยไม่ลบหรือซ้ำข้อมูลเดิม
async function main() {
  // บัญชีแอดมินไม่ได้สร้างที่นี่ — สมัครที่ /register แล้วใส่รหัสแอดมิน (ADMIN_SIGNUP_CODE)

  if ((await prisma.product.count()) === 0) {
    await prisma.product.createMany({ data: sampleProducts });
    console.log(`✔ seeded ${sampleProducts.length} products`);
  } else {
    console.log('• products มีข้อมูลอยู่แล้ว ข้าม');
  }

  if ((await prisma.review.count()) === 0) {
    await prisma.review.createMany({
      data: fallbackReviews.map(({ name, role, content, rating, avatarUrl }) => ({
        name,
        role,
        content,
        rating,
        avatarUrl,
      })),
    });
    console.log(`✔ seeded ${fallbackReviews.length} reviews`);
  } else {
    console.log('• reviews มีข้อมูลอยู่แล้ว ข้าม');
  }

  if ((await prisma.fAQ.count()) === 0) {
    await prisma.fAQ.createMany({
      data: fallbackFaqs.map(({ question, answer, sortOrder }) => ({ question, answer, sortOrder })),
    });
    console.log(`✔ seeded ${fallbackFaqs.length} FAQs`);
  } else {
    console.log('• FAQ มีข้อมูลอยู่แล้ว ข้าม');
  }
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
