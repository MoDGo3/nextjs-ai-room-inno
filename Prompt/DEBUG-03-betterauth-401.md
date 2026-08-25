# DEBUG-03 : Debug API Route better-auth ส่ง 401

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

Debug ปัญหา better-auth `signIn` ส่งคืน 401 Unauthorized แม้ข้อมูล email และ password ถูกต้อง

---

## 📋 Context

- `src/app/api/auth/[...all]/route.ts`: `toNextJsHandler(auth)`
- `src/lib/auth.ts`: `betterAuth({ emailAndPassword: { enabled: true, autoSignIn: false } })`
- `src/lib/auth-client.ts`: `createAuthClient({})`
- Login form ใช้ `authClient.signIn.email({ email, password })`
- Error ที่เกิด: `{ code: "INVALID_EMAIL_OR_PASSWORD" }` แม้ password ถูกต้อง
- เกิดหลังจาก: migrate database ใหม่ และ create user ผ่าน SQL โดยตรง (ไม่ผ่าน signup form)
- สังเกตว่า user record ใน DB มี `password` field ที่ **ไม่ได้ hash**

---

## ⚙️ Constraints

- ระบุ root cause ที่เป็นไปได้ทั้งหมด (อย่างน้อย 3 สาเหตุ)
- ให้ debug steps ที่ทำได้จริงใน development
- ห้ามแนะนำให้ disable password validation

---

## 📤 Output

- Checklist debug steps ลำดับ 1–5 พร้อมคำสั่ง/code ที่ใช้ตรวจสอบแต่ละขั้น
- อธิบาย root cause ที่น่าจะเป็นที่สุดพร้อม code fix
- วิธี create user ที่ถูกต้องผ่าน better-auth API
