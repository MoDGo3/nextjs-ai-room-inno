# ERD-02 : ออกแบบ ERD เพิ่มฟีเจอร์ Product Review

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

ออกแบบ ERD ใหม่โดยเพิ่มระบบ Product Review เข้าไปใน schema ปัจจุบัน

---

## 📋 Context

- Schema ปัจจุบัน: `categories → products ← order_items → orders → customers`
- ระบบ Auth ใช้ better-auth มี `User` model (`id: String`, `email: String unique`)
- ต้องการเพิ่ม:
  - ผู้ใช้ที่ login แล้วสามารถรีวิวสินค้าที่เคยซื้อได้
  - Review มี `rating` (1–5), `comment`, วันที่รีวิว
  - สินค้าแสดงคะแนนเฉลี่ยและจำนวนรีวิว
  - รีวิวซ้ำซ้อนไม่ได้ (1 user ต่อ 1 product)

---

## ⚙️ Constraints

- ใช้ **Mermaid `erDiagram`**
- ต้อง reference `User` model จาก better-auth (`userId: String`)
- ระบุ unique constraint ที่จำเป็น
- แนะนำว่าควรเก็บ `avg_rating` ไว้ใน `products` หรือ calculate on-the-fly และเพราะอะไร

---

## 📤 Output

- Mermaid `erDiagram` แสดง schema ทั้งหมด (highlight ส่วนที่เพิ่มใหม่ด้วย comment)
- Prisma schema definition สำหรับ model ใหม่
- อธิบายการตัดสินใจ design 2–3 ประเด็นสำคัญ
