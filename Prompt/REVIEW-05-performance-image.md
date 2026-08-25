# REVIEW-05 : รีวิว Performance & Image Optimization

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

รีวิวด้าน performance โดยเฉพาะการใช้งาน Next.js Image และ data fetching

---

## 📋 Context

- `next.config.ts`: `remotePatterns` สำหรับ `www.fffuel.co` และ `api.codingthailand.com`
- `features-course.tsx`: ใช้ `next/image` พร้อม `width=0 height=0` sizes responsive, `loading="eager"`
- `features-product.tsx`: ใช้ `fill` + sizes responsive, มี fallback เป็น `nopic.png`
- `product/page.tsx`: ใช้ `await connection()` เพื่อ force dynamic route, query ด้วย Prisma
- `about/page.tsx`: `fetch('https://api.codingthailand.com/api/version')`
  ใน async Server Component ห่อด้วย `<Suspense>`
- `course/page.tsx`: `fetch('https://api.codingthailand.com/api/course')`
  โดยตรงใน page component ไม่มี `revalidate`
- `cacheComponents: true` ใน `next.config.ts`

---

## ⚙️ Constraints

- วิเคราะห์ทั้ง LCP, CLS, TTFB ที่อาจได้รับผลกระทบ
- แนะนำการใช้ Next.js built-in caching (fetch cache, revalidate)

---

## 📤 Output

- รายการ performance issues พร้อม impact score (Low / Medium / High)
- Code snippet สำหรับ 3 improvements ที่คุ้มค่าที่สุด
