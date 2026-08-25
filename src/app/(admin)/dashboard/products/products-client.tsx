"use client";

import { useCallback, useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Spinner } from "@/components/ui/spinner";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  RiErrorWarningLine,
  RiRefreshLine,
  RiAddLine,
  RiEditLine,
  RiDeleteBinLine,
  RiSearchLine,
  RiArrowLeftLine,
  RiArrowRightLine,
} from "@remixicon/react";

import { productSchema } from "@/lib/schemas/product";
import type { z } from "zod";

type FormInput = z.input<typeof productSchema>;
type FormOutput = z.output<typeof productSchema>;

interface Category {
  id: number;
  name: string | null;
}

interface Product {
  id: number;
  name: string | null;
  description: string | null;
  price: number | null;
  categoryId: number | null;
  category: Category | null;
}

interface ProductListResponse {
  products: Product[];
  total: number;
  page: number;
  totalPages: number;
}

function formatTHB(value: number): string {
  return new Intl.NumberFormat("th-TH", {
    style: "currency",
    currency: "THB",
  }).format(value);
}

function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center gap-2 py-8 text-center">
      <RiErrorWarningLine className="size-8 text-destructive" />
      <p className="text-sm text-muted-foreground">{message}</p>
      <Button variant="outline" size="sm" onClick={onRetry}>
        <RiRefreshLine className="mr-1 size-3" />
        ลองใหม่
      </Button>
    </div>
  );
}

interface ProductFormDialogProps {
  open: boolean;
  editing: Product | null;
  categories: Category[];
  onOpenChange: (open: boolean) => void;
  onSaved: () => void;
}

const EMPTY_VALUES: FormInput = {
  name: "",
  description: "",
  price: "" as FormInput["price"],
  categoryId: "" as FormInput["categoryId"],
};

function ProductFormDialog({
  open,
  editing,
  categories,
  onOpenChange,
  onSaved,
}: ProductFormDialogProps) {
  const form = useForm<FormInput, unknown, FormOutput>({
    resolver: zodResolver(productSchema),
    defaultValues: EMPTY_VALUES,
  });

  useEffect(() => {
    if (open) {
      form.reset(
        editing
          ? {
              name: editing.name ?? "",
              description: editing.description ?? "",
              price: (editing.price ?? "") as FormInput["price"],
              categoryId: (editing.categoryId ?? "") as FormInput["categoryId"],
            }
          : EMPTY_VALUES
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, editing]);

  const submitting = form.formState.isSubmitting;

  async function onSubmit(data: FormOutput) {
    const url = editing
      ? `/api/admin/products/${editing.id}`
      : "/api/admin/products";
    try {
      const res = await fetch(url, {
        method: editing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("บันทึกข้อมูลไม่สำเร็จ");
      toast.success(editing ? "แก้ไขสินค้าสำเร็จ" : "เพิ่มสินค้าสำเร็จ");
      onOpenChange(false);
      onSaved();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {editing ? "แก้ไขสินค้า" : "เพิ่มสินค้าใหม่"}
          </DialogTitle>
          <DialogDescription>
            {editing
              ? `แก้ไขข้อมูลสินค้า "${editing.name}"`
              : "กรอกข้อมูลสินค้าที่ต้องการเพิ่ม"}
          </DialogDescription>
        </DialogHeader>
        <form id="product-form" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="product-form-name">ชื่อสินค้า</FieldLabel>
                  <Input
                    {...field}
                    id="product-form-name"
                    placeholder="ชื่อสินค้า"
                    aria-invalid={fieldState.invalid}
                    disabled={submitting}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="description"
              control={form.control}
              render={({ field }) => (
                <Field>
                  <FieldLabel htmlFor="product-form-description">คำอธิบาย</FieldLabel>
                  <Textarea
                    {...field}
                    value={field.value ?? ""}
                    id="product-form-description"
                    rows={3}
                    disabled={submitting}
                  />
                </Field>
              )}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Controller
                name="price"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="product-form-price">ราคา (บาท)</FieldLabel>
                    <Input
                      {...field}
                      value={field.value === undefined || field.value === null ? "" : String(field.value)}
                      id="product-form-price"
                      type="number"
                      step="0.01"
                      min="0"
                      aria-invalid={fieldState.invalid}
                      disabled={submitting}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="categoryId"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>หมวดหมู่</FieldLabel>
                    <Select
                      value={field.value ? String(field.value) : ""}
                      onValueChange={(v) => field.onChange(Number(v))}
                      disabled={submitting}
                    >
                      <SelectTrigger className="w-full" aria-invalid={fieldState.invalid}>
                        <SelectValue placeholder="เลือกหมวดหมู่" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((c) => (
                          <SelectItem key={c.id} value={String(c.id)}>
                            {c.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </div>
          </FieldGroup>
        </form>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={submitting}
          >
            ยกเลิก
          </Button>
          <Button type="submit" form="product-form" disabled={submitting}>
            {submitting ? <Spinner className="size-4" /> : null}
            {editing ? "บันทึกการแก้ไข" : "เพิ่มสินค้า"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

interface DeleteDialogProps {
  target: Product | null;
  onClose: () => void;
  onDeleted: () => void;
}

function DeleteDialog({ target, onClose, onDeleted }: DeleteDialogProps) {
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (!target) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/products/${target.id}`, {
        method: "DELETE",
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(body.error || "ลบสินค้าไม่สำเร็จ");
      }
      toast.success(`ลบสินค้า "${target.name}" สำเร็จ`);
      onClose();
      onDeleted();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <Dialog open={target !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>ยืนยันการลบสินค้า</DialogTitle>
          <DialogDescription>
            คุณต้องการลบสินค้า{" "}
            <span className="font-semibold text-foreground">{target?.name}</span>{" "}
            หรือไม่? การกระทำนี้ไม่สามารถย้อนกลับได้
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={deleting}>
            ยกเลิก
          </Button>
          <Button variant="destructive" onClick={handleDelete} disabled={deleting}>
            {deleting ? <Spinner className="size-4" /> : <RiDeleteBinLine className="size-4" />}
            ลบสินค้า
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function ProductsClient() {
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<ProductListResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);

  // client-localstorage-schema n/a; debounce search before fetch (spec)
  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [searchInput]);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({ page: String(page) });
      if (search) params.set("search", search);
      const res = await fetch(`/api/admin/products?${params}`);
      if (!res.ok) throw new Error("ไม่สามารถโหลดรายการสินค้าได้");
      setData(await res.json());
    } catch (err) {
      setError(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    const t = setTimeout(fetchProducts, 0);
    return () => clearTimeout(t);
  }, [fetchProducts]);

  // fetched once; categories rarely change
  useEffect(() => {
    fetch("/api/admin/categories")
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setCategories)
      .catch(() => toast.error("ไม่สามารถโหลดหมวดหมู่ได้"));
  }, []);

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle>รายการสินค้า ({data?.total ?? 0})</CardTitle>
            <div className="flex gap-2">
              <div className="relative">
                <RiSearchLine className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="ค้นหาสินค้า..."
                  className="pl-9 w-full sm:w-64"
                />
              </div>
              <Button
                onClick={() => {
                  setEditing(null);
                  setFormOpen(true);
                }}
              >
                <RiAddLine className="size-4" />
                เพิ่มสินค้า
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Spinner className="size-6" />
            </div>
          ) : error ? (
            <ErrorState message={error} onRetry={fetchProducts} />
          ) : data && data.products.length === 0 ? (
            <p className="py-12 text-center text-sm text-muted-foreground">
              {search ? `ไม่พบสินค้าที่ค้นหา "${search}"` : "ยังไม่มีสินค้าในระบบ"}
            </p>
          ) : data ? (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ชื่อสินค้า</TableHead>
                    <TableHead>หมวดหมู่</TableHead>
                    <TableHead className="text-right">ราคา</TableHead>
                    <TableHead className="w-[100px] text-right">จัดการ</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.products.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell>
                        <div className="font-medium">{p.name ?? "-"}</div>
                        {p.description ? (
                          <div className="max-w-md truncate text-xs text-muted-foreground">
                            {p.description}
                          </div>
                        ) : null}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{p.category?.name ?? "ไม่ระบุ"}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {formatTHB(p.price ?? 0)}
                      </TableCell>
                      <TableCell>
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            aria-label={`แก้ไข ${p.name}`}
                            onClick={() => {
                              setEditing(p);
                              setFormOpen(true);
                            }}
                          >
                            <RiEditLine className="size-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            aria-label={`ลบ ${p.name}`}
                            className="text-destructive hover:text-destructive"
                            onClick={() => setDeleteTarget(p)}
                          >
                            <RiDeleteBinLine className="size-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              <div className="mt-4 flex items-center justify-between">
                <p className="text-xs text-muted-foreground">
                  หน้า {data.page} จาก {data.totalPages}
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={data.page <= 1}
                    onClick={() => setPage((p) => p - 1)}
                  >
                    <RiArrowLeftLine className="size-4" />
                    ก่อนหน้า
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={data.page >= data.totalPages}
                    onClick={() => setPage((p) => p + 1)}
                  >
                    ถัดไป
                    <RiArrowRightLine className="size-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : null}
        </CardContent>
      </Card>

      <ProductFormDialog
        open={formOpen}
        editing={editing}
        categories={categories}
        onOpenChange={setFormOpen}
        onSaved={fetchProducts}
      />
      <DeleteDialog
        target={deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onDeleted={fetchProducts}
      />
    </>
  );
}
