# เอกสารนำเสนอโปรเจกต์  
## Portfolio Website — Wuttichai Jitphunpon

**ผู้พัฒนา:** วุฒิชัย จิตรพูลผล (Wuttichai Jitphunpon)  
**ตำแหน่ง:** Full Stack Developer  
**เว็บไซต์:** https://profilewuttichai.vercel.app/  
**อีเมล:** wuttichai14472@gmail.com  
**GitHub:** https://github.com/wuttichai1447  

**วันที่จัดทำเอกสาร:** พฤษภาคม 2569  

---

## สารบัญ

1. [บทสรุปสำหรับผู้บริหาร](#1-บทสรุปสำหรับผู้บริหาร)
2. [วัตถุประสงค์ของโปรเจกต์](#2-วัตถุประสงค์ของโปรเจกต์)
3. [กลุ่มเป้าหมาย](#3-กลุ่มเป้าหมาย)
4. [เทคโนโลยีที่ใช้](#4-เทคโนโลยีที่ใช้)
5. [สถาปัตยกรรมและโครงสร้างระบบ](#5-สถาปัตยกรรมและโครงสร้างระบบ)
6. [โครงสร้างหน้าเว็บและฟีเจอร์หลัก](#6-โครงสร้างหน้าเว็บและฟีเจอร์หลัก)
7. [คลังผลงาน (Portfolio)](#7-คลังผลงาน-portfolio)
8. [ประสบการณ์การทำงาน](#8-ประสบการณ์การทำงาน)
9. [จุดเด่นด้าน UX/UI](#9-จุดเด่นด้าน-uxui)
10. [การ deploy และการรันโปรเจกต์](#10-การ-deploy-และการรันโปรเจกต์)
11. [ผลลัพธ์และประโยชน์](#11-ผลลัพธ์และประโยชน์)
12. [ข้อจำกัดและแนวทางพัฒนาต่อ](#12-ข้อจำกัดและแนวทางพัฒนาต่อ)
13. [สคริปต์นำเสนอ (Demo Flow)](#13-สคริปต์นำเสนอ-demo-flow)
14. [โครงสร้างสไลด์ (สำหรับ PowerPoint / Canva)](#14-โครงสร้างสไลด์-สำหรับ-powerpoint--canva)

---

## 1. บทสรุปสำหรับผู้บริหาร

เว็บ **Portfolio Profile** นี้เป็นเว็บไซต์ส่วนตัวแบบ **Single Page Application (หน้าแรก)** รวมถึง **หน้ารายละเอียดโปรเจกต์แบบ dynamic** ออกแบบเพื่อนำเสนอทักษะ ประสบการณ์ และผลงานด้านการพัฒนาซอฟต์แวร์ของ **วุฒิชัย จิตรพูลผล** ในที่เดียว

| หัวข้อ | รายละเอียด |
|--------|------------|
| ประเภทโปรเจกต์ | Personal Portfolio / Developer Profile Website |
| Framework หลัก | Next.js 15 (App Router) + React 19 |
| ภาษา | TypeScript |
| จำนวนผลงานในระบบ | **24 โปรเจกต์** |
| ภาษาที่รองรับ | ไทย / อังกฤษ |
| โหมดแสดงผล | Light / Dark (System preference) |
| Hosting | Vercel |

---

## 2. วัตถุประสงค์ของโปรเจกต์

1. **สร้างแบรนด์ส่วนตัว** — แสดงตัวตนในฐานะ Full Stack Developer อย่างมืออาชีพ  
2. **รวบรวมผลงาน** — จัดเก็บและนำเสนอโปรเจกต์จริง พร้อมภาพหน้าจอ เทคโนโลยี และรายละเอียดเชิงเทคนิค  
3. **เปิดโอกาสงาน** — ให้ HR / ลูกค้า / อาจารย์ตรวจสอบทักษะและประสบการณ์ได้รวดเร็ว  
4. **ช่องทางติดต่อ** — ฟอร์มติดต่อและลิงก์โซเชียล (GitHub, LinkedIn, Email)  
5. **แสดงความสามารถด้าน Frontend สมัยใหม่** — Animation, Responsive, i18n, Theme, Dynamic routing  

---

## 3. กลุ่มเป้าหมาย

| กลุ่ม | สิ่งที่ได้รับจากเว็บ |
|------|---------------------|
| ผู้จ้างงาน / HR | ภาพรวมทักษะ ประสบการณ์ ผลงานจริง ดาวน์โหลด CV |
| ลูกค้าที่ต้องการจ้างพัฒนาเว็บ | ดูตัวอย่างระบบที่เคยทำ (E-commerce, Booking, ERP, ฯลฯ) |
| อาจารย์ / กรรมการ | ประเมินความสามารถและความครบถ้วนของ portfolio |
| เพื่อนร่วมงาน / Developer | ศึกษา tech stack และแนวทางออกแบบ UI |

---

## 4. เทคโนโลยีที่ใช้

### 4.1 Core Stack

| ชั้น | เทคโนโลยี | หน้าที่ |
|-----|-----------|--------|
| Framework | **Next.js 15.2** | SSR, Routing, SEO, App Router |
| UI Library | **React 19** | Component-based UI |
| ภาษา | **TypeScript 5** | Type safety, บำรุงรักษาง่าย |
| Styling | **Tailwind CSS 3** | Utility-first, Responsive |
| Animation | **Framer Motion (motion)** | Scroll / entrance animations |
| UI Components | **Radix UI + shadcn/ui** | Accessible primitives |
| Theme | **next-themes** | Dark / Light mode |
| Form / Contact | **EmailJS** | ส่งข้อความจากฟอร์มติดต่อ |
| Icons | **Lucide React** | ไอคอนสม่ำเสมอทั้งเว็บ |

### 4.2 ทักษะที่สะท้อนผ่าน Portfolio (จากส่วน Skills)

- **Frontend:** React, Next.js, Nuxt 4, Vue 3, TypeScript, Tailwind, Nuxt UI 4  
- **Backend (ผลงานที่แสดง):** ASP.NET Core, PHP, Laravel, REST API  
- **Database:** MySQL, SQL Server  
- **Tools:** Git, WordPress, VS Code, Postman, n8n  

---

## 5. สถาปัตยกรรมและโครงสร้างระบบ

### 5.1 แผนภาพโครงสร้าง (High-level)

```
┌─────────────────────────────────────────────────────────────┐
│                     Browser (Client)                         │
├─────────────────────────────────────────────────────────────┤
│  Next.js App Router                                          │
│  ├── app/page.tsx          → หน้าแรก (7 sections)            │
│  ├── app/layout.tsx        → Layout + Providers              │
│  └── app/projects/[slug]/  → หน้ารายละเอียดโปรเจกต์          │
├─────────────────────────────────────────────────────────────┤
│  Providers                                                   │
│  ├── ThemeProvider (next-themes)                             │
│  └── LanguageProvider (TH / EN)                              │
├─────────────────────────────────────────────────────────────┤
│  Data Layer (Static / Client-side)                           │
│  ├── lib/projects-data.ts  → ข้อมูลโปรเจกต์ 24 รายการ       │
│  └── lib/translations.ts   → ข้อความ 2 ภาษา                  │
└─────────────────────────────────────────────────────────────┘
```

### 5.2 โครงสร้างโฟลเดอร์หลัก

```
Profilewuttichai/
├── app/
│   ├── layout.tsx              # Root layout, metadata, providers
│   ├── page.tsx                # หน้าแรก
│   ├── globals.css             # Global styles
│   └── projects/[slug]/page.tsx  # รายละเอียดโปรเจกต์
├── components/
│   ├── hero.tsx, about.tsx, skills.tsx
│   ├── projects.tsx, experience.tsx, contact.tsx
│   ├── navbar.tsx, language-context.tsx, theme-toggle.tsx
│   └── ui/                     # shadcn/ui components
├── lib/
│   ├── projects-data.ts        # Source of truth โปรเจกต์
│   ├── translations.ts         # i18n EN / TH
│   └── email-config.ts         # EmailJS config
├── public/
│   ├── projects/               # ภาพ screenshot โปรเจกต์
│   └── CV_Wuttichai.md         # CV ภาษาไทย
└── docs/
    └── PROFILE_WEBSITE_PRESENTATION.md  # เอกสารนี้
```

### 5.3 การจัดการข้อมูล

- **Single source of truth:** `lib/projects-data.ts` เก็บข้อมูลโปรเจกต์ครบ (title, description, tech, images, features, challenges, technical summary)  
- **การแปลภาษา:** `lib/translations.ts` merge กับข้อมูลต้นทางใน component  
- **Dynamic route:** slug สร้างจากชื่อโปรเจกต์ เช่น `/projects/web-app-scanner`  
- **รองรับ slug ภาษาไทย:** normalize Unicode (NFC) บนหน้ารายละเอียด  

---

## 6. โครงสร้างหน้าเว็บและฟีเจอร์หลัก

### 6.1 หน้าแรก (`/`) — 7 ส่วน

| ลำดับ | Section | ID | ฟีเจอร์เด่น |
|-------|---------|-----|-------------|
| 1 | **Hero** | `hero` | ชื่อ, ตำแหน่ง, CTA, ลิงก์โซเชียล, พื้นหลังโค้ด + เอฟเฟกต์ |
| 2 | **About** | `about` | แนะนำตัว + จุดเด่น (highlights) |
| 3 | **Skills** | `skills` | ทักษะแบ่ง 4 หมวด (Frontend, Backend, DB, Tools) |
| 4 | **Projects** | `projects` | กรองหมวด, แบ่งหน้า 6 รายการ/หน้า, ลิงก์รายละเอียด |
| 5 | **Experience** | `experience` | Timeline ประสบการณ์ทำงาน |
| 6 | **Contact** | `contact` | ฟอร์ม + ข้อมูลติดต่อ + EmailJS |

### 6.2 Navigation Bar

- เมนูแบบ smooth scroll ไปยังแต่ละ section  
- **Sticky navbar** เปลี่ยนสไตล์เมื่อ scroll  
- **Mobile menu** (hamburger)  
- สลับ **ภาษา (TH/EN)**  
- สลับ **ธีม (Light/Dark)**  
- **ดาวน์โหลด CV**  
- ลิงก์ GitHub, LinkedIn, Email  

### 6.3 หน้ารายละเอียดโปรเจกต์ (`/projects/[slug]`)

- ภาพหลัก + **แกลเลอรี่ภาพเพิ่มเติม**  
- เทคโนโลยี (Badges)  
- ระยะเวลา, ขนาดทีม, บทบาท  
- Key Features / Challenges / Solutions  
- **Technical Summary** (สำหรับโปรเจกต์ที่มีข้อมูลครบ): architecture, security, performance, deployment  
- ปุ่มกลับไปหน้า Projects  

### 6.4 ฟีเจอร์ระบบ

| ฟีเจอร์ | รายละเอียด |
|---------|------------|
| **Internationalization (i18n)** | สลับ EN/TH ทั้งเว็บ, จำภาษาใน localStorage |
| **Dark Mode** | รองรับ system preference |
| **Project Filtering** | All / Web Applications / Websites |
| **Pagination** | 6 โปรเจกต์ต่อหน้า |
| **Animations** | Framer Motion — whileInView, stagger |
| **Responsive Design** | Mobile-first, breakpoints md/lg |
| **Contact Form** | EmailJS integration |
| **SEO** | Metadata ใน `app/layout.tsx` |

---

## 7. คลังผลงาน (Portfolio)

### 7.1 สรุปจำนวน

| หมวดหมู่ | จำนวน |
|----------|--------|
| Web Applications | 18 |
| Websites | 6 |
| **รวม** | **24** |

### 7.2 รายการโปรเจกต์ทั้งหมด

#### หมวด Web Applications

| # | ชื่อโปรเจกต์ | เทคโนโลยีหลัก | บทบาท |
|---|-------------|---------------|--------|
| 1 | Web App Scanner | ASP.NET Core, Next.js, SQL Server, MUI | Full Stack |
| 2 | Handheld | ASP.NET Core, React, SQL Server | Full Stack |
| 3 | E-TAX | ASP.NET Core, React, SQL Server | Full Stack |
| 4 | LUX Booking Management System | HTML, JS, PHP, MS Server | Full Stack |
| 5 | LUX Booking System | PHP, MySQL, JS | Full Stack |
| 6 | Repair Reporting System with Laravel | Laravel, PHP, MySQL | Backend |
| 7 | Web API Stock products | ASP.NET Core, SQL Server, JWT | Backend |
| 8 | E-Commerce Platform | Nuxt 4, Vue 3, Nuxt UI 4, TypeScript | Full Stack |
| 9 | n8n Workflow Automation | n8n, Webhook, REST API | Automation |
| 10 | AIChatbot ผู้ช่วยช่าง | Vue 3, Nuxt, TypeScript, AI | Full Stack |
| 11 | SmartFarm | Vue 3, Nuxt, TypeScript | Full Stack |
| 12 | Jsanner | Web App, Inventory, Barcode | Full Stack |
| 13 | Repairsystem (ระบบแจ้งซ่อม) | Web App, RBAC, Dashboard | Full Stack |
| 14 | Booking | Multi-step Booking | Full Stack |
| 15 | Reserve a Sports Stadium | Reservation, Admin | Full Stack |
| 16 | Reserve a Tent Site | Reservation Platform | Full Stack |
| 17 | E-Commerce App | Mobile Web, UI/UX | Frontend |
| 18 | Veloledger | Mobile Web, Workflow UI | Frontend |

#### หมวด Websites

| # | ชื่อโปรเจกต์ | เทคโนโลยีหลัก |
|---|-------------|---------------|
| 19 | ONE ERP Website | WordPress, PHP, MySQL |
| 20 | Lux Thai Massage | WordPress |
| 21 | Sortgaming | WordPress |
| 22 | ESPORT Sortgaming | HTML, Bootstrap, JS |
| 23 | Lalanta Camping and Cafe | WordPress |
| 24 | Sortgaming News | WordPress |

### 7.3 ตัวอย่างโปรเจกต์ที่ควรเน้นเมื่อนำเสนอ (Demo แนะนำ)

1. **Web App Scanner** — แสดงความสามารถ Full Stack ระดับองค์กร (ASP.NET + Next.js)  
2. **E-Commerce Platform** — Nuxt 4 + Nuxt UI (สอดคล้องงาน Frontend สมัยใหม่)  
3. **n8n Workflow Automation** — Automation + API integration  
4. **AIChatbot ผู้ช่วยช่าง** — AI + Dashboard + หลายโมดูล  
5. **Repair Reporting System with Laravel** — ระบบหลายบทบาท + Laravel  

---

## 8. ประสบการณ์การทำงาน

ส่วน **Experience** บนเว็บแสดง timeline จากข้อมูลใน `lib/translations.ts`:

| ลำดับ | องค์กร | ตำแหน่ง | ช่วงเวลา |
|-------|--------|---------|----------|
| 1 | NEO ADVANCE TECHNOLOGY CO., LTD. | Full Stack Developer | Feb 2025 – Present |
| 2 | Systems Soft Consultants | Senior Full Stack Developer | Jul 2023 – Jan 2025 |
| 3 | LINK FLOW COMPANY LIMITED | Frontend Developer (Outsource @ NT) | Feb 2023 – Jun 2023 |
| 4 | sortgaming | Web Developer | Jan 2022 – Dec 2022 |
| 5 | Phanna College of Business Administration and Technology | Computer Business Instructor | Jan 2020 – Dec 2021 |
| 6 | SeedSoft | Web Developer (Internship) | Oct 2018 – Feb 2019 |

> **หมายเหตุ:** หากมีตำแหน่งใหม่ (เช่น 724 MARKET COMPANY LIMITED) ควรอัปเดตใน `lib/translations.ts` และ CV ให้สอดคล้องกับข้อมูลจริง

---

## 9. จุดเด่นด้าน UX/UI

1. **Visual Hierarchy** — Hero ใช้ gradient text, ขนาดฟอนต์ชัดเจน  
2. **Motion Design** — Animation เมื่อ scroll เข้ามาในจอ (ไม่รบกวนการอ่าน)  
3. **Code Background** — พื้นหลังโค้ดด้านซ้าย (desktop) สื่อความเป็น developer  
4. **Accessibility** — ใช้ Radix UI primitives, contrast ใน dark mode  
5. **Consistency** — Design system จาก shadcn/ui + Tailwind tokens  
6. **Mobile Experience** — เมนูมือถือ, grid responsive, ซ่อนเอฟเฟกต์หนักบนจอเล็ก  

---

## 10. การ deploy และการรันโปรเจกต์

### 10.1 Production

- **Platform:** Vercel  
- **URL:** https://profilewuttichai.vercel.app/  
- **Build:** `npm run build` → `next build`  
- **Start:** `npm run start`  

### 10.2 Development (เครื่องท้องถิ่น)

```bash
# ติดตั้ง dependencies
npm install

# รัน dev server (พอร์ต 3001)
npm run dev

# เปิดเบราว์เซอร์
# http://localhost:3001
```

### 10.3 Environment ที่แนะนำ

- Node.js 18+  
- ตั้งค่า EmailJS ใน `lib/email-config.ts` หากต้องการใช้ฟอร์มติดต่อจริง  

---

## 11. ผลลัพธ์และประโยชน์

| ด้าน | ผลลัพธ์ |
|------|---------|
| **การสร้างแบรนด์** | มีช่องทางออนไลน์มาตรฐานสำหรับสมัครงานและรับงาน |
| **การนำเสนอผลงาน** | รวม 24 โปรเจกต์ พร้อมภาพและรายละเอียดเทคนิค |
| **ความน่าเชื่อถือ** | UI ทันสมัย รองรับ 2 ภาษา และ dark mode |
| **การบำรุงรักษา** | แยก data / UI / translation ชัดเจน เพิ่มโปรเจกต์ใหม่ได้ที่ `projects-data.ts` |
| **SEO & Sharing** | Metadata และ URL แยกต่อโปรเจกต์ แชร์ลิงก์ได้ |

---

## 12. ข้อจำกัดและแนวทางพัฒนาต่อ

### ข้อจำกัดปัจจุบัน

- ข้อมูลโปรเจกต์เป็น **static** (ไม่มี CMS / Admin)  
- ลิงก์ Live Demo / GitHub บางรายการยังเป็น `#` (placeholder)  
- ฟอร์มติดต่อต้องตั้งค่า EmailJS ก่อนใช้งานจริง  
- ส่วน Skills บางข้อความยังเป็นภาษาอังกฤษคงที่ (ไม่ผ่าน i18n)  

### แนวทางพัฒนาต่อ (แนะนำ)

- [ ] เชื่อม CMS (เช่น Sanity, Contentful) สำหรับจัดการโปรเจกต์  
- [ ] เพิ่ม Analytics (Vercel Analytics / Google Analytics)  
- [ ] อัปเดตประสบการณ์การทำงานล่าสุด  
- [ ] เติมลิงก์ GitHub / Live URL ให้ครบทุกโปรเจกต์  
- [ ] Blog section สำหรับบทความเทคนิค  
- [ ] Unit / E2E tests (Playwright)  

---

## 13. สคริปต์นำเสนอ (Demo Flow)

**ระยะเวลาแนะนำ: 8–12 นาที**

| นาที | การกระทำ | สิ่งที่พูด (ตัวอย่าง) |
|------|----------|----------------------|
| 0:00 | เปิด https://profilewuttichai.vercel.app | “นี่คือ Portfolio ส่วนตัวที่ผมพัฒนาด้วย Next.js 15 และ TypeScript” |
| 0:30 | แสดง Hero + scroll เล็กน้อย | “ส่วน Hero มี CTA ไปยังผลงานและช่องทางติดต่อ รองรับ dark mode” |
| 1:00 | สลับภาษา TH ↔ EN | “รองรับ 2 ภาษา เก็บค่าที่ localStorage” |
| 1:30 | About + Skills | “สรุปทักษะ Full Stack ตั้งแต่ React, Next.js ถึง ASP.NET และ Laravel” |
| 2:30 | Projects — กรอง “Web Applications” | “มี 24 โปรเจกต์ แบ่งหมวดและแบ่งหน้า” |
| 3:30 | คลิก **Web App Scanner** → หน้ารายละเอียด | “หน้านี้ dynamic route แสดง gallery, features และ technical summary” |
| 5:00 | กลับหน้าแรก → เปิด **E-Commerce Platform** หรือ **n8n** | “ตัวอย่างงาน Nuxt 4 และ workflow automation” |
| 6:30 | Experience timeline | “สรุปประสบการณ์จากอาจารย์ ถึง Senior Full Stack” |
| 7:30 | Contact + ดาวน์โหลด CV | “ฟอร์มติดต่อและ CV สำหรับผู้สนใจ” |
| 8:00 | สรุป tech stack + Q&A | “พัฒนาด้วย Next.js, deploy บน Vercel, ขยายได้ในอนาคต” |

---

## 14. โครงสร้างสไลด์ (สำหรับ PowerPoint / Canva)

| สไลด์ | หัวข้อ | เนื้อหาหลัก |
|-------|--------|-------------|
| 1 | ปก | ชื่อ, ตำแหน่ง, URL, รูปโปรไฟล์ |
| 2 | ปัญหา & วัตถุประสงค์ | ทำไมต้องมี Portfolio |
| 3 | กลุ่มเป้าหมาย | HR, ลูกค้า, อาจารย์ |
| 4 | Tech Stack | Next.js, React, TS, Tailwind |
| 5 | สถาปัตยกรรม | แผนภาพ folder + data flow |
| 6 | ฟีเจอร์หลัก | i18n, theme, filter, pagination |
| 7 | หน้าแรก 7 sections | screenshot Hero + Projects |
| 8 | หน้ารายละเอียดโปรเจกต์ | screenshot project detail |
| 9 | ตัวอย่างผลงาน 1 | Web App Scanner |
| 10 | ตัวอย่างผลงาน 2 | E-Commerce / n8n |
| 11 | ประสบการณ์ | Timeline |
| 12 | ผลลัพธ์ & ข้อดี | ตาราง section 11 |
| 13 | ข้อจำกัด & อนาคต | Roadmap |
| 14 | สรุป & Q&A | ขอบคุณ + ช่องทางติดต่อ |

---

## ภาคผนวก — ข้อมูลติดต่อ

| รายการ | ข้อมูล |
|--------|--------|
| ชื่อ-นามสกุล | วุฒิชัย จิตรพูลผล |
| อีเมล | wuttichai14472@gmail.com |
| โทรศัพท์ | 080-006-5609 |
| GitHub | https://github.com/wuttichai1447 |
| LinkedIn | [โปรไฟล์ LinkedIn](https://www.linkedin.com/in/%E0%B8%A7%E0%B8%B8%E0%B8%92%E0%B8%B4%E0%B8%8A%E0%B8%B1%E0%B8%A2-%E0%B8%88%E0%B8%B4%E0%B8%95%E0%B8%A3%E0%B8%9E%E0%B8%B9%E0%B8%A5%E0%B8%9C%E0%B8%A5-2058541a6/) |
| Portfolio | https://profilewuttichai.vercel.app/ |
| ที่อยู่ | 200 ซ.10 ทุ่งสองห้อง หลักสี่ กรุงเทพฯ 10210 |

---

*เอกสารนี้จัดทำจากโครงสร้างและข้อมูลใน repository Profilewuttichai เพื่อใช้นำเสนอโปรเจกต์เว็บ Portfolio โดยตรง*
