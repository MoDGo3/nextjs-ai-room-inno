# RF-05 : Refactor CartList ให้เป็น Server/Client Hybrid

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

Refactor `src/app/(front)/components/CartList.tsx` แยก Server/Client responsibility ออกจากกัน

---

## 📋 Context

`CartList.tsx` ปัจจุบัน (`"use client"`):

- ดึง `items`, `removeItem`, `clearCart`, `totalPrice` จาก `useCartStore` ทั้งหมด
- Render ตาราง: `productId`, `name`, `price`, `qty`, `total (price * qty)`, ปุ่มลบ
- ปุ่ม "ลบสินค้าทั้งหมด": `clearCart()`
- ปุ่ม "ยืนยันการสั่งซื้อ": `clearCart()` + `router.replace('/product')`
- Empty state: `"ตะกร้าสินค้าว่างเปล่า..."`
- ใช้ `Table`, `TableBody`, `TableCell`, `TableHead`, `TableRow` จาก shadcn
- ยังไม่มีปุ่มเพิ่ม/ลด qty ทีละ 1 ใน row

---

## ⚙️ Constraints

- แยก `CartTable` (render-only, รับ `items` + `handlers` เป็น props) ออกจาก
  container ที่คุยกับ Zustand store
- `CartTable` ต้องเป็น pure component ไม่มี store dependency
- ต้องยังใช้ Zustand store (ไม่ย้ายไป server state)
- เพิ่มปุ่มเพิ่ม/ลด qty ทีละ 1 ใน `CartTable` row
- ต้อง update `useCartStore` ให้มี `updateQty` action ด้วย

---

## 📤 Output

- โครงสร้างไฟล์ที่แนะนำ (tree diagram)
- `CartTable.tsx` (component ใหม่ — render only, รับ props)
- `CartList.tsx` ที่ refactor แล้ว (ทำหน้าที่ container)
- `useCartStore` ที่เพิ่ม `updateQty` action
- อธิบาย benefit ของการแยก render logic ออกจาก store logic
