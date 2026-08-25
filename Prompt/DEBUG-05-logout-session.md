# DEBUG-05 : Debug Logout ไม่ Clear Session บน Server

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

Debug ปัญหา logout แล้ว Navbar ยังแสดงชื่อผู้ใช้อยู่

---

## 📋 Context

`logout-button.tsx` (Client Component):

```tsx
await authClient.signOut({
  fetchOptions: { onSuccess: () => window.location.reload() }
})
```

`Navbar` (Server Component):

```tsx
const session = await auth.api.getSession({ headers: await headers() })
```

- ปัญหา: หลัง `signOut` และ reload หน้า Navbar ยังแสดง `"สวัสดี, [ชื่อ]"` อยู่
- เกิดขึ้นบางครั้ง โดยเฉพาะใน production (Docker) แต่ไม่เกิดใน dev เสมอไป
- Session token ถูก invalidate ใน DB แล้ว (ตรวจสอบจาก DB โดยตรง)

---

## ⚙️ Constraints

- วิเคราะห์ทั้งฝั่ง client caching และ server-side caching
- คำนึงถึง Next.js 16 Router Cache behavior
- Solution ต้องไม่ทำให้ UX แย่ลง (เช่น เพิ่ม loading delay นาน)

---

## 📤 Output

- อธิบาย root cause เกี่ยวกับ Next.js Router Cache และ full-route cache
- Code fix สำหรับ `logout-button.tsx` ที่ invalidate cache อย่างถูกต้อง
- อธิบายความต่างของ `router.refresh()` vs `window.location.reload()` vs `router.replace()`
  และควรใช้อะไรในกรณีนี้
