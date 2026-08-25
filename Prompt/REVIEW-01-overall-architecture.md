# REVIEW-01 : รีวิว Overall Architecture

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

รีวิว architecture และโครงสร้างโปรเจกต์ของ repo นี้โดยรวม

---

## 📋 Context

- Next.js 16 App Router, React 19, TypeScript strict mode
- Route Groups: `(auth)` สำหรับ login/signup, `(front)` สำหรับ public pages
- `src/lib/` มี `auth.ts` (better-auth), `prisma.ts` (Prisma 7 + MariaDB adapter),
  `cart-store.ts` (Zustand persist), `utils.ts` (cn helper)
- Component แบ่งเป็น `src/components/` (shared) กับ `src/app/(front)/components/` (page-level)
- Dockerfile ใช้ multi-stage build 3 ขั้น (deps → builder → runner)

---

## ⚙️ Constraints

- ประเมินใน 4 มิติ: Separation of Concerns, Performance, Security, Maintainability
- ระบุ "ดี" และ "ควรปรับปรุง" แยกกันชัดเจน
- ไม่ต้องแนะนำให้เปลี่ยน tech stack หลัก

---

## 📤 Output

- ตารางสรุป 4 มิติ (rating 1–5 พร้อมเหตุผล 1 ประโยค)
- **Top 3 จุดแข็ง** พร้อม code snippet ประกอบ
- **Top 3 จุดที่แนะนำให้ปรับปรุง** พร้อม code snippet ประกอบ
