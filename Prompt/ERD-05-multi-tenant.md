# ERD-05 : วิเคราะห์และเสนอ ERD สำหรับ Multi-tenant (หลายร้านค้า)

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

วิเคราะห์ schema ปัจจุบันและเสนอ ERD รองรับ Multi-tenant (หลายร้านค้าในระบบเดียว)

---

## 📋 Context

- Schema ปัจจุบัน ออกแบบสำหรับร้านค้าเดียว (single-tenant)
  - `categories`, `products`, `orders` ไม่มี store/tenant identifier
  - `User` model จาก better-auth ใช้ร่วมกันทั้งระบบ
- ต้องการรองรับ:
  - หลายร้านค้าในฐานข้อมูลเดียว (row-level multi-tenant)
  - แต่ละร้านค้ามี owner (`User`), ชื่อร้าน, subdomain
  - สินค้าและ order ต้องแยกตามร้าน
  - User คนเดียวสามารถเป็นเจ้าของหลายร้านได้

---

## ⚙️ Constraints

- ใช้ row-level isolation (ไม่ใช่ schema-per-tenant)
- ระบุ fields ที่ต้องเพิ่ม `store_id` ใน models ที่มีอยู่
- ระบุ indexes ที่จำเป็นสำหรับ multi-tenant queries
- ใช้ **Mermaid `erDiagram`**

---

## 📤 Output

- เปรียบเทียบ ERD เดิม vs ERD ใหม่ (2 diagram)
- รายการ migrations ที่ต้องทำตามลำดับ
- ตัวอย่าง Prisma query สำหรับ fetch products เฉพาะร้านนั้น
