# RF-04 : Refactor Prisma Client ให้รองรับ Edge Cases

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

Refactor `src/lib/prisma.ts` ให้ robust มากขึ้นสำหรับใช้ในห้องเรียน

---

## 📋 Context

`prisma.ts` ปัจจุบัน:

```ts
const adapter = new PrismaMariaDb(process.env.DATABASE_URL!)  // ! assertion
const prismaClientSingleton = () => new PrismaClient({ adapter })
declare global { var prismaGlobal: undefined | ReturnType<typeof prismaClientSingleton> }
const prisma = globalThis.prismaGlobal ?? prismaClientSingleton()
if (process.env.NODE_ENV !== "production") globalThis.prismaGlobal = prisma
```

- ใช้ `PrismaMariaDb` adapter (Prisma 7 driver adapter pattern)
- Singleton pattern ด้วย `globalThis.prismaGlobal`
- `DATABASE_URL` ไม่มี validation — ใช้ `!` assertion โดยตรง
- `import "dotenv/config"` อยู่ใน `prisma.config.ts` ไม่ใช่ `prisma.ts`
- ไม่มี logging ใน development
- ไม่มี graceful shutdown (`$disconnect`)

---

## ⚙️ Constraints

- เพิ่ม `DATABASE_URL` validation ที่ startup (fail fast pattern)
- เพิ่ม logging ใน development mode เท่านั้น
- เพิ่ม graceful shutdown สำหรับ `$disconnect`
- ต้องทำงานกับ Next.js hot reload (development) และ Docker (production)
- TypeScript strict mode — ไม่ใช้ `!` assertion

---

## 📤 Output

- `src/lib/prisma.ts` ที่ refactor แล้วพร้อม comment อธิบายทุก section
- อธิบายว่าทำไม `$disconnect` สำคัญและควร call เมื่อไหร่
- ตัวอย่าง error message ที่แสดงเมื่อ `DATABASE_URL` ไม่ได้ set
