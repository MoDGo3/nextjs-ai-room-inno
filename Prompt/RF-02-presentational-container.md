# RF-02 : Refactor Features Components ให้แยก Presentational กับ Data

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

Refactor `features-course.tsx` และ `features-product.tsx` ตาม Presentational/Container pattern

---

## 📋 Context

ปัจจุบัน:

- `course/page.tsx`: fetch data + render `FeaturesCourse` ทุกอย่างใน page file
- `product/page.tsx`: query Prisma + serialize + render `FeaturesProduct`
- `features-course.tsx`: รับ `any[]` ใช้ `course.title`, `course.detail`, `course.picture`
  มี `eslint-disable @typescript-eslint/no-explicit-any`
- `features-product.tsx`: รับ `ProductCardItem[]` มี logic ได้แก่
  `getProductImage()` และ `priceFormatter` (`Intl.NumberFormat`)

---

## ⚙️ Constraints

- แยก `CourseCard` และ `ProductCard` เป็น component ย่อย
- กำหนด `CourseItem` type สำหรับ `features-course.tsx` (แทน `any[]`)
- ย้าย `getProductImage` และ `priceFormatter` ไปยังที่ที่เหมาะสม
- ไม่เปลี่ยน behavior หรือ UI ที่ผู้ใช้เห็น
- ทุก component ต้องไม่มี `"use client"` ถ้าไม่จำเป็น

---

## 📤 Output

- โครงสร้างไฟล์ใหม่ที่แนะนำ (tree diagram)
- Code สำหรับทุกไฟล์ที่สร้าง/แก้ไข
- อธิบาย benefit ของ separation นี้ในบริบทการสอน Next.js
