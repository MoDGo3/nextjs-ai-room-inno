import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(1, "กรุณากรอกชื่อสินค้า"),
  description: z.string().optional(),
  price: z.coerce.number().positive("ราคาต้องมากกว่า 0"),
  categoryId: z.coerce.number().int().positive("กรุณาเลือกหมวดหมู่"),
});

export type ProductInput = z.infer<typeof productSchema>;
