# REVIEW-03 : รีวิว State Management & Cart Logic

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

รีวิวการจัดการ state ของระบบตะกร้าสินค้า

---

## 📋 Context

- `src/lib/cart-store.ts`: Zustand + persist middleware บน localStorage (key: `'skill-cart'`)
- `CartItem` type: `{ productId: string, name: string, price: number, qty: number }`
- `addItem`: ถ้ามี `productId` ซ้ำ → บวก qty, ถ้าใหม่ → push
- `CartButton.tsx` (Client Component): ใช้ `useCartStore` เพื่อ `addItem`
- `CountCartItem.tsx`: ใช้ isMounted pattern เพื่อป้องกัน hydration mismatch
- `CartList.tsx`: แสดงตาราง, ลบรายการ, clear ทั้งหมด, คำนวณ `totalPrice`
- "ยืนยันการสั่งซื้อ" → `clearCart()` แล้ว redirect ไป `/product` (ยังไม่มี order API)

---

## ⚙️ Constraints

- วิเคราะห์ใน 3 ด้าน: Logic correctness, UX/Accessibility, Production-readiness
- ระบุ edge cases ที่อาจเกิดปัญหาจริงในห้องเรียน

---

## 📤 Output

- สรุปปัญหาแต่ละด้านพร้อม code example ที่แก้ไขแล้ว
- Checklist 5 ข้อที่ต้องทำก่อนไปใช้งาน production
