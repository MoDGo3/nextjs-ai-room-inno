# รายงานสถานะปัญหา (Broken State) — 2026-08-25

> บริบท: ทำตาม spec ADMIN-CLIENT-02 (Product CRUD) + ตั้งค่าฐานข้อมูลใหม่ตาม
> `docs/create_table_ecommerce.sql` แล้วพบปัญหาชุดนี้ระหว่างตั้งค่า Auth/Admin

## 1. Sign-up API ยังคืน 500 (Blocker หลัก)

- **อาการ:** `POST /api/auth/sign-up/email → 500 Internal Server Error`
- **Error:** `Unknown argument 'id'. Did you mean 'key'?`
- **สาเหตุ:** better-auth สร้าง record ในตาราง `rate_limit` โดยแนบ field `id` มาเสมอ
  แต่ model `RateLimit` ใน schema ตั้งให้ `key` เป็น `@id` จึงไม่มี column `id`
- **สถานะ fix:** แก้ `prisma/schema.prisma` แล้ว (`id String @id @default(cuid())`,
  `key @unique`) — **ยังไม่ได้ migrate**

## 2. Migration history drift

- **สาเหตุ:** ตาราง `rate_limit` ถูก drop ทิ้ง (เพื่อจะ recreate) แต่ migration
  `20260825234056_add_rate_limit` ถูก mark ว่า applied แล้ว
- **ผลลัพธ์:** `prisma migrate dev` detect drift และเรียกร้อง reset ทั้ง DB
  ซึ่งจะลบ seed data (categories 10, products 100, orders 5)
- **ทางแก้ที่ไม่ต้อง reset:**
  1. Recreate ตาราง `rate_limit` ตาม SQL เดิมใน migration ที่ applied แล้ว:
     ```sql
     CREATE TABLE `rate_limit` (
         `key` VARCHAR(191) NOT NULL,
         `count` INTEGER NOT NULL,
         `lastRequest` BIGINT NOT NULL,
         PRIMARY KEY (`key`)
     ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
     ```
  2. เขียน migration folder ใหม่แบบ manual (ALTER ไปเป็น `id` PK + unique key)
  3. `npx prisma migrate deploy` (non-interactive safe) + `npx prisma generate`

## 3. ยังไม่มีบัญชี Admin (รอข้อ 1 ซ่อมก่อน)

- ตาราง `user` ว่างเปล่า (DB ถูก reset ระหว่าง setup)
- column `role` เพิ่มใน model `User` แล้ว ✅ (migration `20260825232202_add_user_role`)
- หลัง sign-up ใช้ได้ ต้อง run: `UPDATE user SET role='admin' WHERE email='admin@example.com'`

## 4. SWC native binding เสีย (env issue — ไม่ใช่โค้ด)

- `next dev` / `next build` โหลด `@next/swc-win32-x64-msvc` ไม่ได้
  ("is not a valid Win32 application") → Turbopack ใช้ไม่ได้
- **Workaround:** ใส่ `--webpack` เสมอ เช่น `npx next dev --webpack --port 3000`

## Dependency Chain

```
#1 sign-up 500 ──ต้องแก้ผ่าน──▶ #2 migration drift ──▶ #3 สร้าง admin ──▶ login/admin CRUD ใช้ได้ครบ
#4 เป็น env issue แยกต่างหาก (workaround: --webpack)
```
