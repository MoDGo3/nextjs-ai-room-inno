# CR-05 : Review Dockerfile Multi-stage Build

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

รีวิว Dockerfile ของโปรเจกต์นี้

---

## 📋 Context

Dockerfile มี 3 stages:

| Stage | Base Image | งานหลัก |
|---|---|---|
| `deps` | `node:24-alpine` | ติดตั้ง `libc6-compat`, copy package files, `npm ci` |
| `builder` | `node:24-alpine` | copy node_modules, copy source, `npx prisma generate`, `npm run build` |
| `runner` | `node:24-alpine` | non-root user `nextjs:nodejs` (uid/gid 1001), copy artifacts, `CMD ["node", "server.js"]` |

ENV: `NODE_ENV=production`, `NEXT_TELEMETRY_DISABLED=1`, `PORT=3000`, `HOSTNAME=0.0.0.0`

`.dockerignore`: exclude `.env`, `node_modules`, `.next`, `.git`, IDE files

---

## ⚙️ Constraints

- รีวิวด้าน: Security, Build Efficiency (layer caching), Image Size, Prisma-specific concerns
- ตรวจสอบว่า `prisma generate` ถูก stage ที่ถูกต้องหรือไม่
- ตรวจสอบว่า copy `.env` เข้าไปใน image หรือไม่

---

## 📤 Output

- รายการ issues แบ่งเป็น **Security / Performance / Correctness**
- Improved Dockerfile พร้อม comment อธิบายทุก change
- อธิบายว่าทำไม copy `generated/` ออกมาจาก builder stage ถึงสำคัญสำหรับ Prisma 7 driver adapter
