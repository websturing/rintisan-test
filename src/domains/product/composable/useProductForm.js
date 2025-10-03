
import { toFormValidator } from "@vee-validate/zod";
import { storeToRefs } from "pinia";
import { useField, useForm } from "vee-validate";
import { computed, onMounted, ref, watch } from "vue";
import { z } from "zod";
import { useProductStore } from "../stores/useProductStore";


export const ProductSchema = z.object({
    namaBarang: z.preprocess(
        (val) => (val === "" ? "" : val),
        z.string()
            .min(3, "Nama produk minimal 3 karakter")
            .max(50, "Nama produk maksimal 50 karakter")
    ),

    sku: z.preprocess(
        (val) => (val === "" ? undefined : val),
        z.string().min(1, "SKU wajib diisi")
    ),

    harga: z.preprocess(
        (val) => (val === "" ? undefined : Number(val)),
        z.number({ invalid_type_error: "Harga harus angka" })
            .min(1000, "Harga minimal 1000")
    ),

    kategori: z.preprocess(
        (val) => (val === "" ? undefined : Number(val)),
        z.number({ invalid_type_error: "Kategori harus angka" })
            .min(1, "Kategori wajib diisi")
    ),

    unit: z.preprocess(
        (val) => (val === "" ? undefined : val),
        z.string().min(1, "Unit wajib diisi")
    ),

    deskripsi: z.string().optional(),

    addOn: z
        .array(
            z.object({
                id: z.number().optional(),
                name: z.string().optional(),
                isActive: z.boolean().optional(),
            })
        )
        .optional(),
});


export function useProductForm(initialData = null) {
    //   const toast = useMessage();
    const store = useProductStore();


    const { category: ProductCategoryList, addOn: addOnList } = storeToRefs(store)

    const ProductCategoryListOptions = computed(() =>
        ProductCategoryList.value.map((e) => {
            return {
                label: e.name,
                value: e.id
            }
        })
    )

    // Default value form
    const getDefaults = () => ({
        namaBarang: initialData?.namaBarang ?? "",
        sku: initialData?.sku ?? "",
        harga: initialData?.harga ?? 0,
        kategori: initialData?.kategori ?? null,
        unit: initialData?.unit ?? "",
        deskripsi: initialData?.deskripsi ?? "",
        hasVariant: initialData?.hasVariant ?? false,
        hasAddon: initialData?.hasAddon ?? false,
        asAddon: initialData?.asAddon ?? false,
        addOn: initialData?.addOn ?? [],
        id: initialData?.id ?? null
    });
    // Setup vee-validate
    const {
        handleSubmit,
        errors,
        isSubmitting,
        resetForm: veeResetForm,
        validate: veeValidate,
    } = useForm({
        validationSchema: toFormValidator(ProductSchema),
        initialValues: getDefaults(),
        validateOnMount: false,   // biar ga langsung muncul
        validateOnBlur: true,     // validasi saat keluar input
        validateOnChange: true,   // validasi saat ketik
        validateOnSubmit: true,
    });

    // Reset form
    const resetForm = () => {
        veeResetForm({
            values: getDefaults(),
            errors: {},
        });
    };

    // Ambil field reactive
    const { value: namaBarang } = useField("namaBarang")
    const { value: sku } = useField("sku")
    const { value: harga } = useField("harga")
    const { value: kategori } = useField("kategori")
    const { value: unit } = useField("unit")
    const { value: deskripsi } = useField("deskripsi")
    const { value: hasVariant } = useField("hasVariant")
    const { value: hasAddon } = useField("hasAddon")
    const { value: asAddon } = useField("asAddon")
    const { value: addOn } = useField("addOn")



    // Validasi form tanpa submit
    const validateForm = async () => {
        const result = await veeValidate();
        if (!result.valid) return { valid: false };
        return { valid: true, values: result.values };
    };


const isRequiredFilled = computed(() => {
  // ambil values form sekarang
  const values = {
    namaBarang: namaBarang.value,
    sku: sku.value,
    harga: harga.value,
    kategori: kategori.value,
    unit: unit.value,
  };

  // cek kondisi sesuai schema wajib
  return (
    values.namaBarang && values.namaBarang.length >= 3 &&
    values.sku &&
    values.harga && values.harga >= 1000 &&
    values.kategori && values.kategori >= 1 &&
    values.unit
  ) ? true : false;
});

    // Submit form (return values ke parent)
    const submitForm = handleSubmit((values) => values);


    // Example: fetch kode produk terakhir saat mounted
    onMounted(async () => {
        store.fetchProductsCategory()
        store.fetchProductAddon()
    });

    // Reset kalau initialData berubah
    watch(
        () => initialData,
        () => resetForm(),
        { deep: true, immediate: true }
    );


    /** ADD ON FUNCTION */
   const limitAddOn = ref(5);
   const selectedAddon = ref([]); // addon yang dipilih

// computed dengan aturan disable
const ProductsAddOnListOptions = computed(() => {
  return addOnList.value.map((e) => {
    const isSelected = selectedAddon.value.includes(e.id);
    const isLimitReached = selectedAddon.value.length >= limitAddOn.value;

    return {
      label: e.name,
      value: e.id,
      disabled: isSelected || isLimitReached, // disable kalau sudah dipilih atau limit tercapai
    };
  });
});

// handler add addon
const handleAddSelectedAddOn = (addOnId) => {
  if (selectedAddon.value.length >= limitAddOn.value) return;

  // push ke selectedAddon
  if (!selectedAddon.value.includes(addOnId)) {
    selectedAddon.value.push(addOnId);
  } 

     const selectedFilter = addOnList.value.find((e) => e.id === addOnId);

  // push ke addOn form value
  addOn.value.push({
    id: addOnId,
    name: selectedFilter.name,
    count: selectedFilter.add_on_item_count,
    isActive: selectedFilter.is_active,
  });
};

// handler remove addon (kalau mau enable lagi optionnya)
const handleRemoveSelectedAddOn = (addOnId) => {
  selectedAddon.value = selectedAddon.value.filter((id) => id !== addOnId);
  addOn.value = addOn.value.filter((a) => a.id !== addOnId);
};
    

    return {
        // form
        namaBarang,
        deskripsi,
        ProductCategoryListOptions,
        sku,
        harga,
        kategori,
        unit,
        hasVariant,
        hasAddon,
        asAddon,
        addOn,
        isRequiredFilled,

        // addon 
        limitAddOn,
        ProductsAddOnListOptions,
        handleAddSelectedAddOn,
handleRemoveSelectedAddOn,  
selectedAddon,

        // function form 
        onSubmit: handleSubmit,
        resetForm,
        errors,
        isSubmitting,
        validateForm,
        submitForm,
    };
}
