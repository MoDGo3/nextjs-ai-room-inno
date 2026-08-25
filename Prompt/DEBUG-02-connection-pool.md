# DEBUG-02 : Debug Prisma Connection Pool Exhaustion

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

Debug ปัญหา Prisma connection pool หมด ที่เกิดขึ้นในห้องเรียน

---

## 📋 Context

- `src/lib/prisma.ts`: ใช้ `PrismaMariaDb` adapter + singleton pattern (`globalThis.prismaGlobal`)
- `DATABASE_URL` ใน `.env.example`:
  ```
  mysql://root:password@localhost:3306/wha_ecommerce?connection_limit=5&pool_timeout=30
  ```
- Error ที่เกิด:
  ```
  Timed out fetching a new connection from the connection pool.
  timeout: 30000ms, connection limit: 5
  ```
- เกิดเมื่อนักเรียน 20+ คน refresh หน้า `/product` พร้อมกัน
- `product/page.tsx` เรียก `prisma.products.findMany()` พร้อม `include` ทุก request

---

## ⚙️ Constraints

- แก้ไขได้ทั้งระดับ connection string, Prisma config, และ Next.js caching
- ต้องทำงานในสภาพแวดล้อม Docker ของห้องเรียน
- ห้ามเพิ่ม Redis หรือ external cache service

---

## 📤 Output

- อธิบาย root cause และ why singleton pattern ยังไม่พอ
- แก้ไข 3 ระดับพร้อม code:
  1. `connection_limit` ใน `DATABASE_URL`
  2. Next.js fetch cache / `unstable_cache`
  3. `connection()` + ISR `revalidate`
- สรุป trade-offs ของแต่ละ approach
