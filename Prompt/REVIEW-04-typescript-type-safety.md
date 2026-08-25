# REVIEW-04 : รีวิว TypeScript Type Safety

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

รีวิวการใช้ TypeScript ทั่วทั้ง repo และชี้จุดที่ type safety อ่อนแอ

---

## 📋 Context

- `tsconfig.json`: `strict: true`, `noEmit: true`
- `features-course.tsx`: ใช้ `any[]` สำหรับ `courses` prop
  และมี `eslint-disable @typescript-eslint/no-explicit-any`
- `features-product.tsx`: กำหนด `ProductCardItem` type ชัดเจน
- Prisma schema ใช้ `Decimal` type สำหรับ `price`
  → serialize เป็น `Number()` ใน `product/page.tsx`
- `cart-store.ts`: `price` เป็น `number` แต่ Prisma ส่งมาเป็น `Decimal`
  → มีการ convert แล้วใน `serializedProducts`
- `app-footer.tsx` ใช้ `useEffect` แบบ no-dependency array (re-run ทุก render)

---

## ⚙️ Constraints

- โฟกัสเฉพาะ TypeScript / type-related issues
- แสดง before/after code สำหรับทุก issue ที่พบ
- ไม่เปลี่ยน logic การทำงานของแอป

---

## 📤 Output

- รายการ type issues จัดกลุ่มเป็น **Error / Warning / Suggestion**
- Refactored code สำหรับ `features-course.tsx` ที่ลบ `any[]` ออก
