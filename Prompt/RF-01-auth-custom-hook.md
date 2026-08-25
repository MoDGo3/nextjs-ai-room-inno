# RF-01 : Refactor Login & Signup Forms ให้ใช้ Custom Hook

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

Refactor `login/page.tsx` และ `signup/page.tsx` ให้ใช้ custom hook แทนการเขียน logic ซ้ำ

---

## 📋 Context

ทั้ง 2 forms มีโครงสร้างคล้ายกัน:

- ใช้ `useForm` + `zodResolver`
- เรียก `authClient.signIn.email()` หรือ `authClient.signUp.email()`
- `onSuccess`: `alert()` + `router.replace()`
- `onError`: `alert(JSON.stringify(ctx.error))`
- ไม่มี loading state ขณะ submit

`signup/page.tsx` เพิ่มเติม: `.refine()` สำหรับ `confirmPassword` matching

---

## ⚙️ Constraints

- สร้าง `useAuthForm` hook ใน `src/hooks/use-auth-form.ts`
- เปลี่ยน `alert()` เป็น `console.error` (UI toast จะถูกเพิ่มแยก)
- รักษา Zod schemas และ UI components เดิมไว้
- Hook ต้องรองรับ TypeScript strict mode
- Hook ต้องมี `isLoading` state และ `error` state
- ไม่ install library ใหม่

---

## 📤 Output

- `src/hooks/use-auth-form.ts` (hook ใหม่ พร้อม type definitions)
- `login/page.tsx` หลัง refactor
- `signup/page.tsx` หลัง refactor
- อธิบายว่า refactor นี้ลด code ซ้ำซ้อนไปเท่าไร (LOC หรือ %)
