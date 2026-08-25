# RF-03 : Refactor Auth Error Handling ให้ใช้ Toast แทน Alert

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

Refactor ทุก `alert()` และ `JSON.stringify` error ออกจาก auth forms

---

## 📋 Context

ปัญหาปัจจุบัน:

```tsx
// login/page.tsx
alert('เข้าระบบสำเร็จ')
alert(JSON.stringify(ctx.error))

// signup/page.tsx
alert('สมัครสมาชิกสำเร็จ')
alert(JSON.stringify(ctx.error))
```

- better-auth error object รูปแบบ: `{ code, message, status }` เช่น:
  ```json
  { "code": "INVALID_EMAIL_OR_PASSWORD", "message": "Invalid email or password", "status": 401 }
  ```
- shadcn/ui ที่ใช้คือ radix-luma style (`components.json`)
- ยังไม่มี Toast/Sonner setup ใน project นี้

---

## ⚙️ Constraints

- ใช้ shadcn Sonner (toast) หรือ inline form error (`FieldError` component)
  ไม่ install library นอกเหนือจากที่ shadcn รองรับ
- Error message ต้องเป็นภาษาไทยที่เข้าใจง่าย (แปลจาก better-auth error codes)
- Loading state ระหว่าง submit ต้อง disable button และแสดง `Spinner`

---

## 📤 Output

- Map ของ better-auth error codes → ข้อความภาษาไทย (อย่างน้อย 5 codes)
- Refactored `login/page.tsx` และ `signup/page.tsx`
- ถ้าต้อง setup Sonner: คำสั่ง `npx shadcn add ...` + setup code สำหรับ `layout.tsx`
