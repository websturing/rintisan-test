<template>
    <form @submit.prevent="submitFormHandler" class="flex flex-col gap-5">

        <!-- BARANG DAN ORGANISASI -->
        <n-card class="shadow-sm" :content-style="{ padding: 0 }">

            <!-- info barang  -->
            <div class="p-5 flex flex-col gap-4">
                <p class="font-semibold text-lg">Info Barang</p>

                <div class="flex flex-col gap-2">
                    <label id="nama_barang">Nama Barang <sup class="text-red-500">*</sup></label>
                    <InputField v-model="namaBarang" name="namaBarang" :errors="errors"
                        placeholder="Contoh: Ayam Goreng" />
                </div>

                <div>
                    <n-collapse arrow-placement="right">
                        <n-collapse-item title="Deskripsi Barang (Optional)" name="1" icon-placement="right">
                            <template #header>
                                <div class="w-full">
                                    Deskripsi Barang <span class="text-gray-400">(Optional)</span>
                                </div>
                            </template>
                            <n-input v-model:value="deskripsi" type="textarea" placeholder="Deskripsi Produk" />
                        </n-collapse-item>
                    </n-collapse>
                </div>
            </div>
            <n-divider />

            <!-- Organisasi barang  -->
            <div class="p-5 flex flex-col gap-4">
                <p class="font-semibold text-lg">Organisasi Barang</p>

                <div class="flex flex-col gap-2">
                    <label id="nama_barang">Kategori Barang <sup class="text-red-500">*</sup></label>
                    <BaseSelect v-model="kategori" name="kategori" placeholder="Contoh: Makanan, Handphone"
                        :options="ProductCategoryListOptions" :errors="errors" filterable />
                </div>

                <n-divider />
                <div class="!w-full">
                    <div class="flex justify-between items-end">
                        <UploadPhoto ref="uploadFotoRef" />

                        <n-button type="primary" @click="handleUploadedFoto"
                            :disabled="gambarProduk == null ? true : false">
                            Upload Sekarang
                        </n-button>
                    </div>
                </div>
            </div>
        </n-card>

        <!-- HARGA  -->
        <n-card class="shadow-sm" :content-style="{ padding: 0 }">
            <div class="p-5 flex flex-col gap-4">
                <p class="font-semibold text-lg">Harga</p>
                <div class="flex flex-col gap-2">
                    <label>Harga <sup class="text-red-500">*</sup></label>
                    <BaseNumber name="harga" v-model="harga" :errors="errors" clearable />
                </div>
            </div>
        </n-card>

        <!-- DETAIL BARANG  -->
        <n-card class="shadow-sm" :content-style="{ padding: 0 }">
            <div class="p-5 flex flex-col  gap-1">
                <p class="font-semibold text-lg">Detail Barang</p>
                <p>Pilih tipe barang yang sesuai dengan barang anda</p>
                <n-divider />
                <div class="flex   gap-2">
                    <div class="w-full">
                        <label>Kode Barang (SKU) <sup class="text-red-500">*</sup></label>
                        <InputField v-model="sku" name="sku" :errors="errors" placeholder="Contoh: AG001" />
                    </div>
                    <div class="w-full">
                        <label>Unit Barang <sup class="text-red-500">*</sup></label>
                        <InputField v-model="unit" name="unit" :errors="errors" placeholder="Contoh: Kg, pcs, unit" />
                    </div>
                </div>
            </div>
        </n-card>


        <!-- ADD ON  -->
        <n-card class="shadow-sm" :content-style="{ padding: 0 }">
            <div class="p-5 flex flex-col  gap-1">
                <div class="flex justify-between items-start">
                    <div>
                        <p class="font-semibold text-lg">Add On</p>
                        <p class="text-gray-500">Tambahkan Add on pada barang Anda</p>
                    </div>
                    <div>
                        <p class="text-gray-500">
                            Limit Penambahan Add On
                            <span class="text-blue-600">({{addOn.filter(a => a.status !== "D").length}}/{{ limitAddOn
                                }})</span>

                        </p>
                    </div>
                </div>
                <div class="flex items-start mt-5  gap-2">
                    <div class="w-full">
                        <label class="mb-2">Pilih Add On</label>
                        <BaseSelect v-model="addOnSelect" name="addon" placeholder="Contoh: Makanan, Handphone"
                            :options="ProductsAddOnListOptions" :errors="errors" filterable />
                    </div>
                    <div class="w-25 mt-5">
                        <Button label="Tambah" :icon="Add" type="primary" :disabled="!addOnSelect"
                            @click="handleAddSelectedAddOn(addOnSelect, isEdit), addOnSelect = null" />
                    </div>
                </div>
                <div class="overflow-hidden rounded-lg shadow-md" v-if="addOn.length > 0">
                    <table class="min-w-full border-collapse rounded-lg mt-2">
                        <thead>
                            <tr class="bg-gray-100">
                                <th class="px-4 py-3 text-left font-medium rounded-tl-xl">Add On</th>
                                <th class="px-4 py-3 text-left font-medium" width="240px">Status</th>
                                <th class="px-4 py-3 text-left font-medium rounded-tr-xl" width="140px">tindakan</th>
                            </tr>
                        </thead>
                        <tbody>
                            <template v-if="addOn.length > 0">
                                <tr v-for="(item, index) in addOn" :key="item.name"
                                    class="border-b border-gray-200 hover:bg-gray-50">
                                    <td class="px-4 py-3">
                                        {{ item.name }}
                                        <span
                                            :class="['ml-1 px-2', item.isActive == 1 ? 'bg-green-200' : 'bg-red-200 ']">
                                            {{ item.isActive == 1 ? 'Aktif' : 'Tidak Aktif' }}
                                        </span>
                                        <p class="text-gray-400">{{ item.count }} Pilihan</p>
                                    </td>
                                    <td class="px-4 py-3">
                                        <n-switch v-model:value="item.isActive" :checked-value="1" :unchecked-value="0"
                                            :on-update:value="val => handleSwitchUpdate(val, index)"
                                            :rail-style="railStyle" />
                                    </td>
                                    <td class="px-4 py-3">
                                        <n-button quaternary circle type="error"
                                            @click="handleRemoveSelectedAddOn(item.id || item.idAddOnLink, isEdit)">
                                            <template #icon>
                                                <n-icon>
                                                    <IosTrash />
                                                </n-icon>
                                            </template>
                                        </n-button>
                                    </td>
                                </tr>
                            </template>
                            <template v-else>
                                <tr>
                                    <td colspan="3" class="px-4 py-4">
                                        <n-empty description="Belum Ada Add on yang di tambahkan">
                                        </n-empty>
                                    </td>
                                </tr>
                            </template>

                        </tbody>
                    </table>
                </div>
            </div>
        </n-card>


        <n-card class="mt-5">
            <div>
                <n-popconfirm @positive-click="handleDeleteProduct">
                    <template #trigger>
                        <NButton type="error" quaternary>
                            <template #icon>
                                <NIcon>
                                    <IosTrash />
                                </NIcon>
                            </template>
                            Hapus Barang
                        </NButton>
                    </template>
                    Apakah Kamu Yakin Menghapus data ini ?
                </n-popconfirm>
            </div>
            <div class="flex justify-end gap-3">
                <RouterLink :to="{ name: 'products' }">
                    <NButton tertiary class="!w-50">Batal</NButton>
                </RouterLink>
                <NButton type="primary" class="!w-50" attr-type="submit" :disabled="!isRequiredFilled">Simpan
                </NButton>
            </div>
        </n-card>

        <n-modal :show="isModalShow">
            <n-card style="width: 600px" title="" :bordered="false" size="huge" role="dialog" aria-modal="true">
                <div class="flex flex-col gap-5 text-center">
                    <p class="font-medium text-xl">Lagi disimpan dulu…</p>
                    <n-spin size="large" />
                    <p>Tunggu sebentar ya, biar datanya nggak hilang di jalan 😄</p>
                </div>

            </n-card>
        </n-modal>
    </form>
</template>
<script setup>
import { toSnakeCase } from "@/utils/caseConverter";
import { default as Button } from "@core/components/BaseButton.vue";
import InputField from "@core/components/BaseInputWithError.vue";
import BaseNumber from "@core/components/BaseNumber.vue";
import BaseSelect from "@core/components/BaseSelect.vue";
import UploadPhoto from "@product/components/UploadFoto.vue";
import { useProductForm } from "@product/composable/useProductForm";
import { Add } from "@vicons/carbon";
import { IosTrash } from "@vicons/ionicons4";
import { useMessage } from "naive-ui";
import { ref, watch } from "vue";
import { useRouter } from "vue-router";
import { useProductStore } from "../stores/useProductStore";
const props = defineProps({
    initialData: {
        type: Object
    },
})
const router = useRouter();

/** HAPUS ITEM */
const message = useMessage();

const handleDeleteProduct = async () => {
    isModalShow.value = true
    const result = await useProductStore().deleteProductList(props.initialData.id)
    if (result.meta.code == 200) {
        message.info(result.meta.message);
        router.push({
            name: "products"
        })
    }
    isModalShow.value = false
}



const isInitializing = ref(true);
const isEdit = ref(false)
const addOnSelect = ref()
const gambarProduk = ref(null)
const isModalShow = ref(false)
const {
    id,
    namaBarang,
    deskripsi,
    kategori,
    harga,
    sku,
    unit,
    errors,
    addOn,
    variantChange,
    variantClear,
    variantRemake,
    ProductsAddOnListOptions,
    validateForm,
    ProductCategoryListOptions,
    isRequiredFilled,
    store,
    //addon
    limitAddOn,
    handleAddSelectedAddOn,
    handleRemoveSelectedAddOn,
    handleSubmit,
} = useProductForm(props.initialData)



const submitFormHandler = async () => {
    const result = await validateForm();
    if (!result.valid) {
        console.log("❌ Form tidak valid:", errors.value);
        return;
    }

    await handleSubmit(async (values) => {
        try {
            isModalShow.value = true
            const snakeValues = toSnakeCase(values);
            const file = uploadFotoRef.value?.selectedFile ?? null;

            if (isEdit.value == true) {
                const result = await store.updateProductList(JSON.stringify(snakeValues), file);
                if (result.meta.code == 200) {
                    router.push({
                        name: "products"
                    });
                }
                return
            }


            const result = await store.createProductList(JSON.stringify(snakeValues), file);
            if (result.meta.code == 200) {
                router.push({
                    name: "products"
                });
            }
            isModalShow.value = false;
        } catch (error) {
            console.error("Submit error:", error);
        }
    })();

};


function railStyle({
    checked
}) {
    const style = {};
    if (checked) {
        style.background = "#18a058";
    } else {
        style.background = "#d03050 ";
    }
    return style;
}

/** UPLOAD FOTO */
const uploadFotoRef = ref(null)

const handleUploadedFoto = () => {
    const file = uploadFotoRef.value?.selectedFile;
    if (file) {
        gambarProduk.value = file
    } else {
        console.log("Belum ada file yang dipilih.");
    }
};

function handleSwitchUpdate(val, index) {
    const item = addOn.value[index]
    if (!item) return
    if (isEdit.value) {
        item.isActive = val
        item.status = 'E'
        item.position = item.position || index + 1
    } else {
        // update struktur untuk non-edit
        item.isActive = val
        // cukup jaga id/name
    }

}


watch(() => props.initialData, (newData) => {
    if (newData) {
        if (!newData) return;
        isInitializing.value = true;
        // update semua field form
        namaBarang.value = newData.namaBarang ?? "";
        deskripsi.value = newData.deskripsi ?? "";
        kategori.value = newData.kategori ?? null;
        harga.value = newData.harga ?? 0;
        sku.value = newData.sku ?? "";
        unit.value = newData.unit ?? "";
        // addOn juga bisa di-reset
        addOn.value = newData.addOn;
        id.value = newData.id;
        variantClear.value = newData.variantClear
        variantChange.value = newData.variantChange
        variantRemake.value = false

        isEdit.value = true

        isInitializing.value = false;

    }
}, { immediate: true });

</script>