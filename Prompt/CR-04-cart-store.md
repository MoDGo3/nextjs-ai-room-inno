# CR-04 : Review Cart Store (Zustand)

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

รีวิว `src/lib/cart-store.ts` อย่างละเอียด

---

## 📋 Context

- Zustand v5 + `persist` middleware กับ localStorage
- `CartItem` type: `{ productId: string, name: string, price: number, qty: number }`
- `addItem`: ตรวจ duplicate ด้วย `productId`, บวก qty ถ้าซ้ำ, push ถ้าใหม่
- `removeItem`: filter ออกด้วย `productId`
- `clearCart`: reset `items` เป็น `[]`
- `totalItems()`: reduce qty ทั้งหมด — เรียกเป็น method ไม่ใช่ computed value
- `totalPrice()`: reduce `qty * price` — เรียกเป็น method
- `persist` key: `'skill-cart'`
- ไม่มี `updateQty` action (เพิ่ม/ลด qty ทีละ 1)
- ไม่มี max qty validation

---

## ⚙️ Constraints

- รีวิวด้าน: Store Design, Type Safety, Edge Cases, Performance
- ระบุปัญหาที่เกิดจาก `totalItems`/`totalPrice` เป็น method (ไม่ใช่ selector)
- แนะนำ best practice สำหรับ Zustand v5

---

## 📤 Output

- รายการ issues พร้อม code example แต่ละข้อ
- Refactored `cart-store.ts` พร้อม:
  - ปรับ `totalItems`/`totalPrice` เป็น selector pattern ที่ถูกต้อง
  - เพิ่ม `updateQty` action
  - เพิ่ม TypeScript type guard สำหรับ qty (ต้องเป็น positive integer)
