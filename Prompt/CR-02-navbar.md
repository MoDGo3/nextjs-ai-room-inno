# CR-02 : Review Navbar Server Component

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

รีวิว Navbar component ใน `src/components/navbar.tsx`

---

## 📋 Context

Navbar เป็น `async` Server Component ที่:

- เรียก `auth.api.getSession({ headers: await headers() })` ทุก request
- แสดง `NavMenu` (Desktop) และ `NavigationSheet` (Mobile)
- แสดงปุ่ม login/signup เมื่อไม่มี session
- แสดงชื่อ + `LogoutButton` เมื่อมี session (`LogoutButton` เป็น Client Component)
- ใช้ `CountCartItem` (Client Component) สำหรับแสดงจำนวนสินค้าในตะกร้า
- ถูกห่อด้วย `<Suspense fallback={<div className="h-16 border-b bg-background" />}>` ใน `(front)/layout.tsx`

---

## ⚙️ Constraints

- รีวิวด้าน: Performance (`getSession` ทุก request), Composition Pattern, Accessibility
- ห้ามแนะนำ middleware แทน `getSession` (เป็น decision ของ better-auth)
- คำนึงถึง Next.js Server/Client Component boundary

---

## 📤 Output

- รีวิว 3 ด้านพร้อม severity (**Critical / Warning / Suggestion**)
- Refactored Navbar พร้อม comment อธิบาย ถ้ามีการเปลี่ยนแปลง composition
