# ERD-01 : สร้าง ERD จาก Prisma Schema ปัจจุบัน

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

สร้าง ERD แบบ Crow's Foot notation จาก Prisma schema ที่มีอยู่

---

## 📋 Context

Prisma schema มี models ดังนี้:

| Model | Fields หลัก | ความสัมพันธ์ |
|---|---|---|
| `categories` | id, name | → `products[]` (one-to-many) |
| `products` | id, name, description, price (Decimal), category_id | → `order_items[]`, `product_images[]`, `categories` |
| `product_images` | id, product_id, image_name, created_at | belongs to `products` (Cascade delete) |
| `customers` | id, name, address, phone | → `orders[]` (one-to-many) |
| `orders` | id, date, customer_id, status (enum), total_amount | → `order_items[]`, `customers` |
| `order_items` | id, order_id, product_id, quantity, price (Decimal) | belongs to `orders` (Cascade) และ `products` |
| `User/Session/Account/Verification` | — | better-auth models |

- `orders.status` enum: `delivered`, `received`, `processing`
- Foreign keys มี index ทุกตัว

---

## ⚙️ Constraints

- แสดงเฉพาะ e-commerce models (ไม่ต้องรวม better-auth models)
- ระบุ cardinality ทุก relationship
- ระบุ PK, FK, และ data type (เฉพาะที่สำคัญ)
- ใช้ **Mermaid `erDiagram`** syntax

---

## 📤 Output

- Mermaid `erDiagram` code พร้อม relationship labels ภาษาอังกฤษ
- คำอธิบาย relationship แต่ละคู่เป็นภาษาไทย 1–2 ประโยค
