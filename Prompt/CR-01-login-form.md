# CR-01 : Review Login Form Component

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

รีวิว login form ใน `src/app/(auth)/login/page.tsx` อย่างละเอียด

---

## 📋 Context

Component นี้:

- `"use client"` directive
- ใช้ `react-hook-form` + `zodResolver` + Zod v4
- Zod schema: `email` (min 1, email format) + `password` (min 1, min 8)
- ใช้ `Controller` สำหรับทุก field (แทน `register`)
- Custom UI components: `Field`, `FieldLabel`, `FieldError`, `FieldGroup` จาก shadcn
- `onSubmit`: `authClient.signIn.email()` → `onSuccess`: `alert()` + `router.replace('/')`
- `onError`: `alert(JSON.stringify(ctx.error))`
- ยังไม่มี loading state ขณะ submit
- ลิงก์ "สมัครสมาชิก" ชี้ไปที่ `/register` แต่ signup route จริงคือ `/signup`

---

## ⚙️ Constraints

- รีวิวตาม checklist: Form UX, Validation Logic, Accessibility, Error Handling, Security
- แสดง before/after code สำหรับทุกจุดที่แนะนำแก้ไข
- รักษา UI components (shadcn) เดิมไว้

---

## 📤 Output

- รีวิวแบ่งตาม checklist 5 หัวข้อ
- Improved version ของ component แบบสมบูรณ์พร้อม comment อธิบายทุกการเปลี่ยนแปลง
