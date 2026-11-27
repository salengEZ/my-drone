import { PrismaClient } from '@prisma/client';

// Prisma Client Singleton — ป้องกันการสร้าง client ซ้ำทุกครั้งที่ Hot Reload ในโหมด dev
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

/** true เมื่อมีการตั้งค่า DATABASE_URL — ถ้าไม่มี หน้าเว็บจะใช้ข้อมูลสำรองแทน */
export const hasDatabase = () => Boolean(process.env.DATABASE_URL);
