import { productSchema } from "@product/schemas/ProductSchema";
import { toFormValidator } from "@vee-validate/zod";
import { storeToRefs } from "pinia";
import { useField, useForm } from "vee-validate";
import { computed, onMounted, ref, watch } from "vue";
import { useProductStore } from "../stores/useProductStore";

/** ✅ Main composable */
export function useProductForm(initialData = null) {
  const store = useProductStore();

  const { category: ProductCategoryList, addOn: addOnList } = storeToRefs(store);

  /** 🔹 Dropdown kategori */
  const ProductCategoryListOptions = computed(() =>
    ProductCategoryList.value.map((e) => ({
      label: e.name,
      value: e.id,
    }))
  );

  /** 🔹 Default values (sesuai schema + auto hasAddon) */
  const getDefaults = () => {
    const addOn = initialData?.addOn ?? [];

    return {
      namaBarang: initialData?.namaBarang ?? "",
      sku: initialData?.sku ?? "",
      harga: initialData?.harga ?? 0,
      kategori: initialData?.kategori ?? 0,
      unit: initialData?.unit ?? "",
      barcode: initialData?.barcode ?? null,
      deskripsi: initialData?.deskripsi ?? "",
      hasVariant: initialData?.hasVariant ?? false,

      // ✅ Otomatis true jika addOn terisi
      hasAddon:
        initialData?.hasAddon ??
        (Array.isArray(addOn) && addOn.length > 0 ? true : false),

      asAddon: initialData?.asAddon ?? false,
      addOn,

      // opsional non-schema
      id: initialData?.id ?? null,
      variantClear: initialData?.variantClear ?? null,
      variantChange: initialData?.variantChange ?? null,
      variantRemake: initialData?.variantRemake ?? null,
    };
  };

  /** 🔹 Setup form */
  const {
    handleSubmit,
    errors,
    isSubmitting,
    resetForm: veeResetForm,
    validate: veeValidate,
    setFieldValue,
    meta
  } = useForm({
    validationSchema: toFormValidator(productSchema),
    initialValues: getDefaults(),
    validateOnMount: false,
    validateOnBlur: true,
    validateOnChange: true,
    validateOnSubmit: true,
  });

  /** 🔹 Reset form */
  const resetForm = () => {
    veeResetForm({
      values: getDefaults(),
      errors: {},
    });
  };

  /** 🔹 Reactive fields */
  const { value: namaBarang } = useField("namaBarang");
  const { value: sku } = useField("sku");
  const { value: harga } = useField("harga");
  const { value: kategori } = useField("kategori");
  const { value: unit } = useField("unit");
  const { value: deskripsi } = useField("deskripsi");
  const { value: addOn } = useField("addOn");
  const { value: foto } = useField("foto");
  const { value: id } = useField("id");
  const { value: variantClear } = useField("variantClear");
  const { value: variantChange } = useField("variantChange");
  const { value: variantRemake } = useField("variantRemake");

const formMeta = computed(() => meta);

  /** 🔹 Validasi tanpa submit */
  const validateForm = async () => {
    const result = await veeValidate();
    if (!result.valid) return { valid: false };
    return { valid: true, values: result.values };
  };

  /** 🔹 Cek field wajib */
  const isRequiredFilled = computed(() => {
    return (
      namaBarang.value &&
      namaBarang.value.length >= 3 &&
      sku.value &&
      harga.value &&
      harga.value >= 1000 &&
      kategori.value &&
      unit.value
    );
  });

  /** ✅ ADDON HANDLER */
  const limitAddOn = ref(5);
  const selectedAddon = ref([]);

const activeAddOnCount = computed(() =>
  addOn.value.filter(a => a.status !== "D").length
);

  const ProductsAddOnListOptions = computed(() =>
  addOnList.value.map((e) => {
    const selectedItem = addOn.value.find(
      a => (a.id === e.id || a.idAddOnLink === e.id ||a.name === e.name ) && a.status !== "D"
    );
    const isSelected = !!selectedItem;
    const isLimitReached = activeAddOnCount.value >= limitAddOn.value;

    return {
      label: e.name,
      value: e.id,
      disabled: isSelected || isLimitReached,
    };
  })
);


 const handleAddSelectedAddOn = (addOnId, isEdit = false) => {
  // cek limit
  const activeCount = addOn.value.filter(a => a.status !== "D").length;
  if (activeCount >= limitAddOn.value) return;

  // tambah ke selectedAddon jika belum ada
  if (!selectedAddon.value.includes(addOnId)) {
    selectedAddon.value.push(addOnId);
  }

  const selected = addOnList.value.find((e) => e.id === addOnId);
  if (!selected) return;

  // cek apakah addOn sudah ada di array
const existing = addOn.value.find(a => a.name === selected.name);

  if (existing) {
    // kalau sebelumnya status D (dihapus), ubah jadi aktif lagi
    if (existing.status === "D") {
      existing.status = isEdit ? "A" : "new";
      existing.isActive = selected.is_active ? 1 : 0;
    }
    // kalau sudah ada dan bukan D, tidak perlu push baru
    return;
  }

  // jika belum ada, push baru
  if (isEdit) {
    addOn.value.push({
      idAddOnLink: addOnId,
      idAddOnGroup: addOnId,
      isActive: selected.is_active ? 1 : 0,
      name: selected.name,
      status: "A",
      position: addOn.value.length + 1
    });
  } 


};


  const handleRemoveSelectedAddOn = (addOnId, isEdit = false) => {
 const item = addOn.value.find(a => a.id === addOnId || a.idAddOnLink === addOnId);
  if (item) {
    // Kalau sedang update, set status jadi D (deleted)
    if (isEdit) {  // misal kamu punya ref isEditMode
      item.status = "D";
      item.isActive = 0; // optional, kalau mau nonaktifkan visual
    } else {
      // Kalau create, langsung remove
      addOn.value = addOn.value.filter(a => a.id !== addOnId);
      selectedAddon.value = selectedAddon.value.filter(id => id !== addOnId);
    }
  }

  };

  /** ✅ Watcher otomatis sinkron hasAddon */
  watch(
    addOn,
    (newVal) => {
      setFieldValue("hasAddon", newVal.length > 0);
    },
    { deep: true }
  );

  /** ✅ Submit final */
  const submitForm = handleSubmit(async (values) => {
    try {
      const formData = new FormData();
      for (const key in values) {
        if (key === "addOn") {
          formData.append("addOn", JSON.stringify(values.addOn ?? []));
        } else if (key === "foto" && values.foto) {
          formData.append("foto", values.foto);
        } else {
          formData.append(key, values[key] ?? "");
        }
      }

      await store.createProduct(formData);
    } catch (err) {
      console.error("❌ Gagal submit:", err);
    }
  });

  /** 🔹 Lifecycle */
  onMounted(async () => {
    await Promise.all([
      store.fetchProductsCategory(),
      store.fetchProductAddon(),
    ]);
  });

  watch(
    () => initialData,
    () => resetForm(),
    { deep: true, immediate: true }
  );

  /** 🔹 Return */
  return {
    // Fields
    id,
    namaBarang,
    sku,
    harga,
    kategori,
    unit,
    deskripsi,
    addOn,
    foto,
    store,
    variantChange,
    variantClear,
    formMeta,

    // Options
    ProductCategoryListOptions,
    ProductsAddOnListOptions,
    limitAddOn,
    selectedAddon,
    isRequiredFilled,
    variantRemake,

    // Methods
    validateForm,
    submitForm,
    handleSubmit,
    handleAddSelectedAddOn,
    handleRemoveSelectedAddOn,
    resetForm,

    // States
    errors,
    isSubmitting,
  };
}
