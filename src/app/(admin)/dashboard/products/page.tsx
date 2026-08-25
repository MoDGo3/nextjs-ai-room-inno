import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import ProductsClient from "./products-client";

export const instant = false;

export const metadata = {
  title: "จัดการสินค้า - Admin Dashboard",
};

export default async function AdminProductsPage() {
  if (!(await isAdmin())) {
    redirect("/");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-heading text-2xl font-bold tracking-tight">
          จัดการสินค้า
        </h1>
        <p className="text-muted-foreground">
          เพิ่ม แก้ไข และลบสินค้าในระบบ
        </p>
      </div>
      <ProductsClient />
    </div>
  );
}
