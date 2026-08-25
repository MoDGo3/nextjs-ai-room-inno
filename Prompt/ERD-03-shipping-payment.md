# ERD-03 : ออกแบบ ERD เพิ่มระบบ Shipping & Payment

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

ขยาย ERD ให้รองรับระบบจัดส่งและการชำระเงิน

---

## 📋 Context

- `orders` ปัจจุบันมี `status` enum (`delivered/received/processing`) และ `total_amount`
- `CartList.tsx` ปุ่ม "ยืนยันการสั่งซื้อ" แค่ `clearCart()` แล้ว redirect — ยังไม่บันทึก order จริง
- ต้องการเพิ่ม:
  - `shipping_addresses`: เก็บที่อยู่จัดส่งแยกจาก `customers.address`
  - `payments`: method (`credit_card/promptpay/cod`), amount, status (`pending/paid/failed`), timestamp
  - `order_status_history`: log การเปลี่ยน status ของ order
  - `orders` ต้องเชื่อมกับ payment และ shipping address

---

## ⚙️ Constraints

- ออกแบบให้รองรับ 1 order มีได้หลาย payment attempt (กรณีจ่ายไม่ผ่านแล้วลองใหม่)
- ใช้ **Mermaid `erDiagram`**
- ระบุ enum values ที่แนะนำ

---

## 📤 Output

- Mermaid `erDiagram` แสดง schema ทั้งหมดพร้อม highlight ส่วนใหม่
- Prisma schema definition สำหรับ models ใหม่ทั้งหมด
- Sequence diagram (Mermaid) แสดง flow การสั่งซื้อจนถึงชำระเงินสำเร็จ
