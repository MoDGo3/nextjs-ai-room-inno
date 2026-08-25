# CR-03 : Review FeaturesProduct Component

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

รีวิว `src/components/features-product.tsx` ทั้ง component

---

## 📋 Context

Component นี้:

- Server Component (ไม่มี `"use client"`)
- รับ `products: ProductCardItem[]` เป็น prop
- `ProductCardItem`: `{ id, name, description, price: number, categoryName, imageName: string | null }`
- ใช้ `next/image` แบบ `fill` + `sizes` responsive
- `getProductImage()`: ถ้า `imageName` มีค่า → `/product-image/{imageName}`, ไม่มี → `/product-image/nopic.png`
- `priceFormatter`: `Intl.NumberFormat('th-TH', THB currency, no decimal)`
- มี `CartButton` (Client Component) ฝังอยู่ใน Server Component
- Empty state: แสดง "ยังไม่มีสินค้าในฐานข้อมูล" พร้อม dashed border
- ใช้ `<article>` สำหรับ card แต่ละชิ้น

---

## ⚙️ Constraints

- รีวิวด้าน: Component Design, Image Handling, Accessibility, Internationalization
- แสดง code improvement สำหรับทุก issue

---

## 📤 Output

- รายการ issues พร้อม priority (**High / Medium / Low**)
- Refactored version ของ `getProductImage` function และ image section
- แนะนำ accessibility attributes ที่ควรเพิ่ม
