# DEBUG-04 : Debug Next.js Dynamic IO Error ใน Product Page

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

Debug error ที่เกิดจากการใช้ `connection()` ใน `product/page.tsx` ตอน build

---

## 📋 Context

- `product/page.tsx` ใช้ `await connection()` ก่อน `prisma.products.findMany()`
- `next.config.ts`: `cacheComponents: true`
- Error message ที่อาจพบ:
  ```
  Error: Route /product used `connection` from `next/server`...
  DynamicServerError: Dynamic server usage: Route couldn't be rendered statically
  ```
- เกิดเมื่อ: run `npm run build` แล้ว deploy ด้วย Dockerfile
- ในสภาพแวดล้อม dev (`next dev`) ไม่เกิด error

---

## ⚙️ Constraints

- อธิบายความแตกต่างระหว่าง Static / Dynamic rendering ใน Next.js 16
- แก้ไขโดยไม่ทำให้ข้อมูลสินค้า stale เกิน 5 นาที
- Solution ต้องทำงานได้กับ Prisma + MariaDB ใน Docker

---

## 📤 Output

- อธิบาย root cause เกี่ยวกับ PPR (Partial Prerendering) และ Dynamic IO
- แสดง 3 วิธีแก้ไขพร้อม trade-off แต่ละแบบ:
  1. `export const dynamic = 'force-dynamic'`
  2. `export const revalidate` + ISR
  3. Suspense boundary + streaming
- แนะนำ approach ที่เหมาะสมที่สุดสำหรับ product listing page
