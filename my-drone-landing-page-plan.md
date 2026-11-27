# แผนโครงสร้าง Landing Page — MY DRONE

> **AIRCRAFT PARTS & UAV COMPONENTS**
> จำหน่ายโดรนสำเร็จรูป ผลิตภัณฑ์ ชิ้นส่วน อะไหล่ ในการผลิต ประกอบ อากาศยานไร้คนขับประเภทต่างๆ

![Brand Identity](C:/Users/ACER/.gemini/antigravity/brain/1c08549a-eab1-4150-ae60-a46beb106ce6/brand-identity.jpg)

---

## 1. โครงสร้างเว็บไซต์ (Site Architecture)

เว็บไซต์เป็นแบบ **Full-Stack Next.js App** ที่มี Landing Page เป็นหน้าหลัก พร้อมระบบจัดการข้อมูลผ่าน Prisma ORM + PostgreSQL

```mermaid
flowchart TD
    A["Next.js App"] --> B["Landing Page (หน้าหลัก)"]
    A --> C["API / Server Actions"]
    C --> D["Prisma ORM"]
    D --> E["PostgreSQL Database"]
    
    B --> B1["Navigation Bar"]
    B --> B2["Hero Section"]
    B --> B3["Pain Points"]
    B --> B4["Features"]
    B --> B5["Services"]
    B --> B6["Process"]
    B --> B7["Reviews"]
    B --> B8["FAQ"]
    B --> B9["CTA Section"]
    B --> B10["Footer"]
```

### Tech Stack
| เทคโนโลยี | หน้าที่ |
|---|---|
| **Next.js** | Framework หลัก (App Router, Server Components, Server Actions) |
| **Prisma ORM** | จัดการฐานข้อมูล, Data Model |
| **PostgreSQL** | ฐานข้อมูลหลัก (เก็บข้อมูลสินค้า, รีวิว, FAQ ฯลฯ) |
| **CSS** (Tailwind CSS หรือ CSS Modules) | จัดรูปแบบ Responsive Design |
| **TypeScript** | ภาษาหลัก ตาม Next.js Convention |

---

## 2. สรุป Section ทั้งหมด (10 Sections)

| # | Section | ชื่อไทย |
|---|---------|---------|
| 1 | **Navigation Bar** | เมนูนำทางด้านบน |
| 2 | **Hero Section** | ส่วนแนะนำหลัก |
| 3 | **Pain Points** | ปัญหาของลูกค้า |
| 4 | **Features** | จุดเด่นของสินค้า/บริการ |
| 5 | **Services** | รายละเอียดบริการ |
| 6 | **Process** | ขั้นตอนการทำงาน |
| 7 | **Reviews** | ผลงาน/รีวิวลูกค้า |
| 8 | **FAQ** | คำถามที่พบบ่อย |
| 9 | **CTA Section** | ส่วนกระตุ้นการตัดสินใจ |
| 10 | **Footer** | ส่วนท้ายเว็บไซต์ |

---

## 3. อธิบายหน้าที่ของแต่ละ Section

### 3.1 — Navigation Bar (เมนูนำทางด้านบน)
- **หน้าที่:** นำทางผู้ใช้ไปยัง Section ต่างๆ ด้วย Smooth Scroll
- **องค์ประกอบ:**
  - โลโก้ MY DRONE (ซ้ายบน) — ใช้ SVG โลโก้จากภาพ Brand Identity
  - เมนูลิงก์: หน้าแรก | สินค้า | บริการ | ผลงาน | คำถาม | ติดต่อเรา
  - ปุ่ม CTA: **"ติดต่อผ่าน LINE"** (สี Warm Amber `#EA580C`)
  - Hamburger Menu สำหรับ Mobile
- **พฤติกรรม:** Sticky Navigation — แถบเมนูติดอยู่ด้านบนเสมอเมื่อเลื่อนหน้า เปลี่ยนสีพื้นหลังเป็น Slate Charcoal เมื่อเลื่อนลง

### 3.2 — Hero Section (ส่วนแนะนำหลัก)
- **หน้าที่:** สร้างความประทับใจแรก สื่อสารว่าธุรกิจทำอะไร ขายอะไร
- **องค์ประกอบ:**
  - Headline: **"โดรนและอะไหล่ครบวงจร สำหรับทุกภารกิจการบิน"**
  - Sub-headline: จำหน่ายโดรนสำเร็จรูปทุกประเภท พร้อมชิ้นส่วน อะไหล่ และบริการประกอบอากาศยานไร้คนขับ ครบจบในที่เดียว
  - ปุ่ม CTA หลัก: **"ดูสินค้าทั้งหมด"** (Warm Amber)
  - ปุ่ม CTA รอง: **"ปรึกษาผู้เชี่ยวชาญ"** (Outline / Slate)
  - ภาพประกอบ: ภาพโดรนสำเร็จรูปหลายประเภท (เกษตร, สำรวจ, FPV, ถ่ายภาพ)
- **ขนาดพื้นที่:** Full viewport height (100vh) สร้างความน่าสนใจทันที

### 3.3 — Pain Points (ปัญหาของลูกค้า)
- **หน้าที่:** ทำให้ผู้เข้าชมรู้สึกเข้าใจ ("เราเข้าใจปัญหาของคุณ") เพื่อสร้าง Empathy ก่อนนำเสนอ Solution
- **องค์ประกอบ:** แสดง 4 ปัญหาหลักในรูปแบบ Card + Icon
  - **หาโดรนและอะไหล่ที่ตรงรุ่นไม่เจอ** — ต้องสั่งจากหลายเจ้า เสียเวลา เปรียบเทียบยาก
  - **ราคาแพง ไม่มีตัวเลือก** — ราคาไม่ตรง คุณภาพไม่สม่ำเสมอ ไม่มั่นใจในสินค้า
  - **รอนาน ส่งช้า** — สั่งของแล้วไม่รู้ว่าเมื่อไหร่จะได้ ไม่มีระบบติดตาม
  - **ไม่มีคนให้คำปรึกษา** — ไม่แน่ใจว่าโดรนรุ่นไหนเหมาะ หรืออะไหล่ตัวไหนเข้ากับรุ่นที่ต้องการ
- **สไตล์:** พื้นหลังสีอ่อน Off-White `#F8FAFC` พร้อม Icon สี Slate

### 3.4 — Features (จุดเด่นของสินค้า/บริการ)
- **หน้าที่:** นำเสนอจุดเด่นที่ตอบโจทย์ปัญหาข้างต้นโดยตรง
- **องค์ประกอบ:** แสดง 6 จุดเด่นในรูปแบบ Grid Card
  - **โดรนสำเร็จรูปหลากหลายประเภท** — โดรนเกษตร, โดรนสำรวจ, โดรน FPV, โดรนถ่ายภาพมุมสูง พร้อมใช้งาน
  - **อะไหล่ครบ ทุกรุ่น ทุกยี่ห้อ** — มอเตอร์, ESC, FC, ใบพัด, เฟรม, แบตเตอรี่ และอื่นๆ
  - **คุณภาพมาตรฐาน ราคายุติธรรม** — คัดสรรจากผู้ผลิตชั้นนำ การันตีคุณภาพ
  - **จัดส่งรวดเร็ว ทั่วไทย** — ส่งภายใน 1-3 วันทำการ พร้อมระบบติดตามพัสดุ
  - **ทีมช่างให้คำปรึกษาฟรี** — ผู้เชี่ยวชาญพร้อมแนะนำเรื่องสเปกและการเลือกซื้อ
  - **รับประกันสินค้า** — มั่นใจในทุกชิ้นส่วนและโดรนทุกลำ
- **สไตล์:** Grid 2-3 คอลัมน์ (Desktop), 1 คอลัมน์ (Mobile) พร้อม Hover Animation

### 3.5 — Services (รายละเอียดบริการ)
- **หน้าที่:** อธิบายบริการหลักอย่างละเอียด เพื่อให้ลูกค้าเข้าใจว่าเราทำอะไรได้บ้าง
- **องค์ประกอบ:** แสดง 4 บริการหลัก แต่ละบริการมีรูป + หัวข้อ + รายละเอียด
  - **จำหน่ายโดรนสำเร็จรูป** — โดรนเกษตรพ่นปุ๋ย, โดรนสำรวจพื้นที่, โดรนถ่ายภาพมุมสูง, โดรน FPV แข่งขัน พร้อมใช้งานทันที มีหลายรุ่นให้เลือก
  - **จำหน่ายอะไหล่และชิ้นส่วน** — จำหน่ายปลีก-ส่ง ครบทุกหมวด ตั้งแต่มอเตอร์ ใบพัด บอร์ดควบคุม แบตเตอรี่ ไปจนถึงเฟรมคาร์บอน
  - **บริการประกอบโดรนตามสเปก** — ระบุความต้องการ เราออกแบบและประกอบให้ตรงจุด ทดสอบก่อนส่งมอบ
  - **ให้คำปรึกษาด้านเทคนิคและบริการ B2B** — ทีมวิศวกรพร้อมให้คำแนะนำด้านสเปก ความเข้ากัน และการบำรุงรักษา รวมถึงบริการสำหรับหน่วยงาน สถาบัน หรือธุรกิจที่ต้องการสั่งจำนวนมาก พร้อมใบเสนอราคา
- **สไตล์:** Layout สลับซ้าย-ขวา (Zigzag) ระหว่างรูปกับข้อความ

### 3.6 — Process (ขั้นตอนการทำงาน)
- **หน้าที่:** แสดงขั้นตอนที่ชัดเจน ทำให้ลูกค้ามั่นใจว่าง่ายไม่ยุ่งยาก
- **องค์ประกอบ:** 4 ขั้นตอนแบบ Timeline/Stepper
  1. **เลือกสินค้า / แจ้งสเปก** — เลือกโดรนหรืออะไหล่จากแคตตาล็อก หรือแจ้งรุ่นและความต้องการที่ต้องการ
  2. **ปรึกษาผ่าน LINE** — ทีมงานตรวจสอบสต็อกและยืนยันราคา พร้อมแนะนำสินค้าที่เหมาะสม
  3. **ชำระเงินและจัดส่ง** — โอนเงินผ่านช่องทางที่สะดวก จัดส่งทั่วไทย พร้อมเลขติดตามพัสดุ
  4. **รับสินค้า พร้อมรับประกัน** — ตรวจสอบสินค้าก่อนใช้งาน พร้อมรับประกันคุณภาพและบริการหลังการขาย
- **สไตล์:** Step แนวนอน (Desktop) / แนวตั้ง (Mobile) มีเส้นเชื่อมระหว่างขั้นตอน, หมายเลขวงกลมสี Warm Amber

### 3.7 — Reviews (ผลงาน / รีวิวลูกค้า)
- **หน้าที่:** สร้างความน่าเชื่อถือ (Social Proof) ด้วยรีวิวจากลูกค้าจริง
- **องค์ประกอบ:**
  - Carousel / Slider แสดงรีวิว 4-6 รายการ
  - แต่ละรีวิวมี: ชื่อลูกค้า, ภาพ avatar, คำรีวิว, ดาวให้คะแนน
  - ตัวอย่างรีวิว:
    - *"ซื้อโดรนเกษตรพ่นปุ๋ย ใช้งานจริงได้ทันที ประหยัดแรงงานไปเยอะมาก"* — คุณประสิทธิ์, เจ้าของสวนลำไย
    - *"สั่งมอเตอร์ Brushless มา 10 ตัว ส่งไว คุณภาพดีมาก ราคาถูกกว่าที่อื่น"* — คุณสมชาย, ช่างประกอบโดรน
    - *"ปรึกษาเรื่องสเปกบอร์ด FC ทีมงานตอบไว ให้คำแนะนำละเอียดมากครับ"* — คุณวิทยา, นักบินโดรน FPV
    - *"สั่งชิ้นส่วนสำหรับโดรนสำรวจ ครบทุกอย่าง ไม่ต้องวิ่งหาหลายเจ้า"* — คุณสมหญิง, วิศวกรสำรวจ
- **สไตล์:** Card แบบ Glassmorphism เบาๆ พร้อมลูกศรเลื่อนซ้าย-ขวา
- **Database:** ดึงข้อมูลรีวิวจาก PostgreSQL ผ่าน Prisma

### 3.8 — FAQ (คำถามที่พบบ่อย)
- **หน้าที่:** ตอบข้อสงสัยที่ลูกค้ามักถามซ้ำ ลดภาระการตอบคำถาม
- **องค์ประกอบ:** Accordion (กดเปิด-ปิด) 6 คำถาม
  - สั่งซื้อโดรนหรืออะไหล่อย่างไร?
  - โดรนแต่ละประเภทเหมาะกับการใช้งานแบบไหน?
  - จัดส่งกี่วัน? มีค่าส่งเท่าไหร่?
  - รับประกันสินค้าหรือไม่? ครอบคลุมอะไรบ้าง?
  - ไม่แน่ใจว่าโดรนรุ่นไหนเหมาะกับงาน หรืออะไหล่ตัวไหนเข้ากับโดรนรุ่นที่ใช้ ทำอย่างไร?
  - รับประกอบโดรนตามสเปกหรือไม่? ใช้เวลากี่วัน?
- **สไตล์:** พื้นหลัง Off-White, เส้นแบ่งสีเงิน, สัญลักษณ์ +/- หมุนเมื่อเปิด-ปิด
- **Database:** ดึงข้อมูล FAQ จาก PostgreSQL ผ่าน Prisma

### 3.9 — CTA Section (ส่วนกระตุ้นการตัดสินใจ)
- **หน้าที่:** ปิดการขาย กระตุ้นให้ผู้เข้าชมติดต่อผ่าน LINE ทันที
- **องค์ประกอบ:**
  - Headline: **"พร้อมเริ่มต้นโปรเจกต์โดรนของคุณหรือยัง?"**
  - Sub-headline: *"ไม่ว่าจะซื้อโดรนสำเร็จรูป เลือกอะไหล่ หรือสั่งประกอบตามสเปก ทีมผู้เชี่ยวชาญพร้อมให้คำปรึกษาฟรี ตอบไวภายใน 5 นาที"*
  - ปุ่ม CTA ขนาดใหญ่: **"แอดไลน์ @mydrone"** (Warm Amber `#EA580C`, ใหญ่กว่าปกติ)
  - หรือ QR Code LINE Official
- **สไตล์:** พื้นหลังสี Slate Charcoal `#1E293B`, ตัวหนังสือสีขาว, ปุ่มสี Amber โดดเด่นสุด

### 3.10 — Footer (ส่วนท้ายเว็บไซต์)
- **หน้าที่:** แสดงข้อมูลติดต่อ ลิงก์สำคัญ และเพิ่มความน่าเชื่อถือ
- **องค์ประกอบ:**
  - โลโก้ MY DRONE + คำอธิบายสั้นๆ
  - คอลัมน์ลิงก์: สินค้า | บริการ | เกี่ยวกับเรา | นโยบาย
  - ข้อมูลติดต่อ: LINE, Email, เบอร์โทร
  - Social Media Icons
  - Copyright: © 2026 MY DRONE — All Rights Reserved
- **สไตล์:** พื้นหลังสี Slate Charcoal `#1E293B`, ตัวหนังสือสี Cool Silver `#94A3B8`

---

## 4. ไฟล์ที่จะสร้าง

### โครงสร้างโฟลเดอร์ (Next.js App Router + Prisma)

```
saleng website/
├── package.json                    # Dependencies & Scripts
├── next.config.js                  # Next.js Configuration
├── tsconfig.json                   # TypeScript Configuration
├── tailwind.config.ts              # Tailwind CSS Configuration
├── postcss.config.js               # PostCSS Configuration
├── .env                            # DATABASE_URL (PostgreSQL)
│
├── prisma/
│   └── schema.prisma               # Data Model (Drone, Product, Review, FAQ, Contact)
│
├── src/
│   ├── lib/
│   │   └── prisma.ts               # Prisma Client Singleton
│   │
│   ├── actions/
│   │   ├── reviewActions.ts        # CRUD: จัดการรีวิว
│   │   ├── faqActions.ts           # CRUD: จัดการ FAQ
│   │   └── contactActions.ts       # CREATE: บันทึกข้อมูลการติดต่อ
│   │
│   ├── components/
│   │   ├── Navbar.tsx              # เมนูนำทาง + Hamburger Menu
│   │   ├── HeroSection.tsx         # Hero Section
│   │   ├── PainPoints.tsx          # ปัญหาของลูกค้า
│   │   ├── Features.tsx            # จุดเด่นสินค้า/บริการ
│   │   ├── Services.tsx            # รายละเอียดบริการ
│   │   ├── Process.tsx             # ขั้นตอนการทำงาน
│   │   ├── Reviews.tsx             # รีวิวลูกค้า (ดึงจาก DB)
│   │   ├── FAQ.tsx                 # คำถามที่พบบ่อย (ดึงจาก DB)
│   │   ├── CTASection.tsx          # Call to Action
│   │   └── Footer.tsx              # ส่วนท้าย
│   │
│   ├── app/
│   │   ├── layout.tsx              # Root Layout (ฟอนต์, Metadata)
│   │   ├── page.tsx                # หน้า Landing Page หลัก
│   │   └── globals.css             # Global Styles / CSS Variables
│   │
│   └── public/
│       ├── images/                 # รูปภาพประกอบ
│       └── icons/                  # ไอคอน SVG
│
└── README.md                       # คำอธิบายโปรเจกต์
```

### รายละเอียดไฟล์สำคัญ

| ไฟล์ | หน้าที่ | ประเภท |
|------|---------|--------|
| `prisma/schema.prisma` | กำหนด Data Model: `Drone`, `Product`, `Review`, `FAQ`, `ContactLead` | Database Schema |
| `src/lib/prisma.ts` | สร้าง Prisma Client Singleton ป้องกัน Hot Reload สร้างซ้ำ | Utility |
| `src/actions/*.ts` | Server Actions สำหรับ CRUD ข้อมูลใน DB | Backend Logic |
| `src/components/*.tsx` | React Components แต่ละ Section | UI Components |
| `src/app/page.tsx` | รวม Components ทั้งหมดเป็นหน้า Landing Page | Page |
| `src/app/globals.css` | CSS Variables, Tailwind Directives, Custom Animations | Styles |
| `.env` | เก็บ `DATABASE_URL` สำหรับเชื่อม PostgreSQL | Config |

### Prisma Data Model (Preview)

```prisma
model Drone {
  id          Int      @id @default(autoincrement())
  name        String
  type        String   // เกษตร, สำรวจ, FPV, ถ่ายภาพ, ขนส่ง ฯลฯ
  description String?
  specs       String?  // สเปกย่อ เช่น ระยะบิน, น้ำหนักบรรทุก
  price       Float
  imageUrl    String?
  inStock     Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Product {
  id          Int      @id @default(autoincrement())
  name        String
  category    String   // มอเตอร์, ESC, FC, ใบพัด, เฟรม, แบตเตอรี่ ฯลฯ
  description String?
  price       Float
  imageUrl    String?
  inStock     Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Review {
  id         Int      @id @default(autoincrement())
  name       String
  role       String
  content    String
  rating     Int      @default(5)
  avatarUrl  String?
  createdAt  DateTime @default(now())
}

model FAQ {
  id       Int     @id @default(autoincrement())
  question String
  answer   String
  sortOrder Int    @default(0)
}

model ContactLead {
  id        Int      @id @default(autoincrement())
  name      String
  email     String?
  phone     String?
  message   String?
  source    String   @default("landing-page")
  createdAt DateTime @default(now())
}
```

> [!NOTE]
> เพิ่ม Model **Drone** แยกจาก **Product** เพื่อรองรับข้อมูลโดรนสำเร็จรูปที่มีสเปกเฉพาะ (ประเภท, ระยะบิน, น้ำหนักบรรทุก) แยกจากอะไหล่ทั่วไป

---

## 5. สรุป Design Direction

### แนวคิดหลัก: **Minimalist Precision Hybrid (Slate & Amber)**

| หัวข้อ | รายละเอียด |
|--------|-----------|
| **Concept** | ทันสมัย มืออาชีพ แต่เข้าถึงง่าย — Flat Vector สไตล์ Geometric ที่สะอาดตา |
| **โทนสี** | 60% Off-White/White, 30% Slate Charcoal, 10% Warm Amber |
| **Typography** | ภาษาไทย: **Prompt** / ภาษาอังกฤษ: **Inter** (Sans-serif ทั้งคู่) |
| **Layout** | White Space กว้างขวาง, Padding 24-32px, Grid ที่โปร่ง |
| **CTA** | ปุ่มหลักสี `#EA580C` (Warm Amber) ขอบโค้ง 8-12px, ตัวหนา |
| **Animation** | เบาๆ — Fade In on Scroll, Hover Scale, Smooth Scroll |
| **Responsive** | Mobile-First, Hamburger Menu, Sticky CTA Bar ด้านล่าง |

### Color Palette Summary

```
 ■ #1E293B  Slate Charcoal   — Primary (โลโก้, หัวข้อ)
 ■ #EA580C  Warm Amber       — Accent (ปุ่ม CTA)
 ■ #94A3B8  Cool Silver      — Secondary (เส้น, ไอคอน)
 □ #F8FAFC  Off-White        — Background (พื้นหลัง)
 □ #FFFFFF  Pure White       — Card Background
 ■ #64748B  Slate Gray       — Body Text ย่อย
```

### หลักการออกแบบ

1. **60-30-10 Rule** — พื้นหลังสีขาว (60%), เนื้อหาสีเทาเข้ม (30%), ปุ่ม CTA สี Amber (10%)
2. **White Space is King** — เว้นระยะห่างเพียงพอ ไม่ยัดเยียดข้อมูล อ่านสบายตา
3. **Mobile-First** — ออกแบบสำหรับมือถือก่อน ขยายสำหรับ Desktop
4. **CTA ที่ชัดเจน** — ทุก Section มีทางเชื่อมไปยัง LINE ได้เสมอ
5. **Smooth Interaction** — Scroll Animation, Hover Effects, Accordion ที่ลื่นไหล

### User Flow (เส้นทางผู้ใช้)

```mermaid
flowchart LR
    A["เข้าเว็บ"] --> B["เห็น Hero\n(สนใจโดรน/อะไหล่)"]
    B --> C["เข้าใจปัญหา\n(Pain Points)"]
    C --> D["เห็นจุดเด่น\n(Features)"]
    D --> E["ดูบริการ\n(Services)"]
    E --> F["เข้าใจขั้นตอน\n(Process)"]
    F --> G["มั่นใจจากรีวิว\n(Reviews)"]
    G --> H["คลายข้อสงสัย\n(FAQ)"]
    H --> I["ตัดสินใจ\n(CTA > LINE)"]
    
    style I fill:#EA580C,color:#FFFFFF,stroke:#EA580C
```

---

> [!IMPORTANT]
> ## รอการตรวจสอบ
> แผนนี้ **ยังไม่ได้สร้างไฟล์ใดๆ** รอให้คุณตรวจสอบและยืนยันก่อนเริ่มเขียนโค้ด
>
> **สิ่งที่ต้องตัดสินใจ:**
> 1. โครงสร้าง Section ทั้ง 10 ส่วน ตรงตามที่ต้องการหรือไม่?
> 2. Tech Stack (Next.js + Prisma + PostgreSQL + Tailwind CSS) ตามที่อาจารย์แนะนำ ใช่ไหม?
> 3. เนื้อหาภาษาไทยในแต่ละ Section เหมาะสมหรือไม่? ต้องแก้ไขหรือเพิ่มเติมอะไร?
> 4. Data Model (Drone, Product, Review, FAQ, ContactLead) ครอบคลุมหรือไม่?
> 5. **LINE Official Account ID** — ต้องใช้ LINE ID จริง (เช่น `@mydrone`) เพื่อใส่ในปุ่ม CTA
