# ERD-04 : ออกแบบ ERD สำหรับระบบ Course ที่ดึงจาก External API

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

ออกแบบ ERD สำหรับเก็บข้อมูล course ลงฐานข้อมูลแทนการ fetch จาก external API

---

## 📋 Context

- `course/page.tsx` ปัจจุบัน: `fetch('https://api.codingthailand.com/api/course')` ทุก request ไม่มี caching
- Response fields: `title`, `detail`, `picture` (URL), และอาจมีข้อมูลอื่น ๆ
- ต้องการ:
  - เก็บ course ในฐานข้อมูล local พร้อม sync จาก API ได้
  - รองรับ course มี instructor (เชื่อมกับ `User` จาก better-auth)
  - รองรับ enrollment: User สามารถ enroll course ได้
  - รองรับ `course_tags` หรือ categories แยกจาก product `categories`

---

## ⚙️ Constraints

- ออกแบบให้ courses และ products ใช้ฐานข้อมูลเดียวกัน (ไม่ split database)
- ห้ามใช้ชื่อ table ซ้ำกับที่มีอยู่แล้ว (`categories`, `products`, `orders` ฯลฯ)
- ใช้ **Mermaid `erDiagram`**

---

## 📤 Output

- Mermaid `erDiagram` แสดง full schema รวม e-commerce + course
- Prisma schema definition สำหรับ course-related models
- จุด trade-off ของ design นี้ 2–3 ข้อ
