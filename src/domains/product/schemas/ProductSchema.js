import { z } from "zod";

export const productSchema = z.object({
  namaBarang: z
    .string()
    .min(3, "Nama produk minimal 3 karakter")
    .max(50, "Nama produk maksimal 50 karakter"),
  sku: z.string().min(1, "SKU wajib diisi"),
  harga: z
    .number({ invalid_type_error: "Harga harus angka" })
    .min(1000, "Harga minimal 1000"),
  kategori: z
    .number({ invalid_type_error: "Kategori harus angka" })
    .min(1, "Kategori wajib diisi"),
  unit: z.string().min(1, "Unit wajib diisi"),
  barcode: z.string().nullable(),
  deskripsi: z.string().optional(),
  hasVariant: z.boolean().default(false),
  hasAddon: z.boolean().default(false),
  asAddon: z.boolean().default(false),
  addOn: z
    .array(
      z.object({
        id: z.number().optional(),
        idAddOnLink: z.number().optional().nullable(),
        idAddOnGroup: z.number().optional().nullable(),
        name: z.string().optional(),
        status: z.string().optional(),
        position: z.number().optional().nullable(),
        isActive: z.union([z.boolean(), z.number()]).optional(),
        count: z.number().optional(),
      })
    )
    .optional(),

    /** onUpdate */
    id: z.number().nullable().optional(),
    variantClear: z.boolean().default(false).optional().nullable(),
    variantChange: z.boolean().default(false).optional().nullable(),
    variantRemake: z.boolean().default(false).optional().nullable()

  
});
