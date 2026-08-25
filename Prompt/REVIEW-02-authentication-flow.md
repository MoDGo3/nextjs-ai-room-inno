# REVIEW-02 : รีวิว Authentication Flow

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

รีวิวระบบ authentication ของแอปนี้ตั้งแต่ต้นทางถึงปลายทาง

---

## 📋 Context

- ใช้ `better-auth` v1.6.11 กับ `prismaAdapter` (MySQL provider บน MariaDB)
- `src/lib/auth.ts`: `emailAndPassword` enabled, `autoSignIn: false`,
  `requireEmailVerification: false`, `minPasswordLength: 8`
- `src/lib/auth-client.ts`: `createAuthClient({})` ฝั่ง client
- API route: `src/app/api/auth/[...all]/route.ts` → `toNextJsHandler(auth)`
- Navbar (Server Component) เรียก `auth.api.getSession({ headers })` เพื่อแสดงชื่อผู้ใช้
- ยังไม่มี middleware สำหรับ route protection
- login/signup page ใช้ `alert()` ในการแจ้งผล

---

## ⚙️ Constraints

- โฟกัส: Security, UX, และ Error Handling
- ห้ามแนะนำเปลี่ยนจาก better-auth ไปใช้ library อื่น

---

## 📤 Output

รายการปัญหาจัดกลุ่มเป็น **Critical / Should Fix / Nice to Have**
พร้อมตัวอย่าง code แก้ไขสำหรับทุก Critical issue
