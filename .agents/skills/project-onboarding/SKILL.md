---
name: project-onboarding
description: Use when a developer asks how to set up, run, or understand this Next.js project, including questions about installation, MariaDB, Prisma, Docker, authentication, or the project structure.
license: MIT
compatibility: Next.js App Router, TypeScript, Tailwind CSS, Prisma, MariaDB, Docker
metadata:
  audience: developers
  language: Thai
  workflow: project-onboarding
---

# Project Onboarding

ช่วย developer ตั้งค่า รัน และทำความเข้าใจโปรเจกต์ Next.js นี้ โดยให้คำแนะนำเป็นภาษาไทยอย่างกระชับและอ้างอิงโครงสร้างจริงของ repository

## ภาพรวม

โปรเจกต์ใช้ Next.js App Router, React, TypeScript, Tailwind CSS v4, shadcn/ui, Prisma ORM กับ MariaDB, better-auth และ Zustand

## ขั้นตอนการตั้งค่า

1. ติดตั้ง Node.js และ npm รวมถึง Docker หากจะใช้ MariaDB ใน container
2. ติดตั้ง dependencies
3. ตั้งค่า `DATABASE_URL` ในไฟล์ `.env`
4. สร้าง Prisma Client
5. เตรียมฐานข้อมูล MariaDB และรัน migration/seed เมื่อมีไฟล์ migration หรือ seed ที่ต้องใช้
6. ตรวจสอบโค้ดแล้วเริ่ม development server

## คำสั่งที่ใช้บ่อย

```bash
npm install
npx prisma generate
npm run lint
npx tsc --noEmit
npm run dev
```

เปิดแอปที่ `http://localhost:3000`

เมื่อต้องสร้างหรืออัปเดต schema ให้รันคำสั่งที่เหมาะสม เช่น:

```bash
npx prisma migrate dev --name <migration-name>
npx prisma db seed
```

## โครงสร้างสำคัญ

- `src/app/`: หน้าและ route ของ Next.js App Router
- `src/components/`: shared UI components
- `src/lib/`: authentication, Prisma, Zustand และ utilities
- `prisma/schema.prisma`: Prisma schema
- `generated/prisma/`: ตำแหน่ง generated Prisma Client
- `Prompt/`: เอกสาร specification ภาษาไทย ไม่ใช่ source code ที่รันโดยตรง

## ข้อควรระวัง

- ไฟล์ `.env` ต้องมี `DATABASE_URL` ที่เชื่อมต่อ MariaDB ได้
- หลังติดตั้ง dependencies หรือแก้ Prisma schema ให้รัน `npx prisma generate`
- Prisma Client ของโปรเจกต์นี้ generate ไปที่ `generated/prisma/` ไม่ใช่ `node_modules/.prisma`
- อย่าสั่ง `docker-compose exec app` เว้นแต่มี service `app` ใน compose configuration ของผู้ใช้
- หากไม่มี migration หรือ seed ที่พร้อมใช้ ให้ตรวจ `prisma/` และเอกสารใน `docs/` ก่อนแนะนำคำสั่งฐานข้อมูล

## รูปแบบคำตอบ

เมื่อถูกเรียกใช้ ให้ตอบตามลำดับนี้:

1. ภาพรวมสั้น ๆ
2. ตารางขั้นตอนการ setup
3. คำสั่งที่ต้องรัน
4. ข้อควรระวังและปัญหาที่พบบ่อย

ใช้คำสั่งและเส้นทางที่ตรวจสอบแล้วจาก repository ปัจจุบัน หลีกเลี่ยงการสมมติว่ามีไฟล์หรือ Docker service ที่ไม่มีอยู่จริง