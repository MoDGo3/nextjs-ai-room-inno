# DEBUG-01 : Debug Hydration Mismatch ใน Cart

> **Repo:** `nextjs-wha-app-starter`
> **หลักการ:** Task + Context + Constraints + Output

---

## 🎯 Task

Debug และแก้ไข hydration mismatch ที่เกิดจาก Zustand persist กับ SSR

---

## 📋 Context

`CountCartItem.tsx` ใช้ isMounted pattern เพื่อป้องกัน hydration mismatch:

```tsx
// eslint-disable-next-line react-hooks/set-state-in-effect
const [isMounted, setIsMounted] = useState(false)
useEffect(() => { setIsMounted(true) }, [])
if (!isMounted) return null
```

- Zustand `cart-store` ใช้ `persist` middleware กับ localStorage (key: `'skill-cart'`)
- Error ที่เกิด: `"Text content did not match. Server: '0' Client: '3'"`
- เกิดเมื่อ refresh หน้า cart page ขณะมีสินค้าในตะกร้า

---

## ⚙️ Constraints

- อธิบาย root cause ก่อนแก้ไข
- แก้ไขให้ถูกต้องตาม React 19 + Next.js 16 patterns
- ไม่ลบ `persist` middleware (ต้องการเก็บ cart หลัง refresh)

---

## 📤 Output

- อธิบาย root cause 3–5 ประโยค
- Code ที่แก้ไขแล้วพร้อม inline comment อธิบาย
- อธิบายว่าทำไม solution นี้ถึงถูกต้องกว่าเดิม
