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
                            <template>asda</template>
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
                Foto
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
                            <span class="text-blue-600">({{ addOn.length }}/{{ limitAddOn }})</span>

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
                            @click="handleAddSelectedAddOn(addOnSelect), addOnSelect = null" />
                    </div>
                </div>
                <div class="overflow-hidden rounded-lg shadow-md">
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
                                <tr v-for="item in addOn" :key="item.name"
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
                                            :rail-style="railStyle" />
                                    </td>
                                    <td class="px-4 py-3">
                                        <n-button quaternary circle type="error"
                                            @click="handleRemoveSelectedAddOn(item.id)">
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
            <div class="flex justify-end gap-3">
                <NButton tertiary class="!w-50">Batal</NButton>
                <NButton type="primary" class="!w-50" @click="triggerSubmit" :disabled="!isRequiredFilled">Simpan
                </NButton>
            </div>
        </n-card>
    </form>
</template>
<script setup>
import Button from "@core/components/BaseButton.vue";
import InputField from "@core/components/BaseInputWithError.vue";
import BaseNumber from "@core/components/BaseNumber.vue";
import BaseSelect from "@core/components/BaseSelect.vue";
import { useProductForm } from "@product/composable/useProductForm";
import { Add } from "@vicons/carbon";
import { IosTrash } from "@vicons/ionicons4";
import { ref } from "vue";

const addOnSelect = ref()

const {
    namaBarang,
    deskripsi,
    kategori,
    harga,
    sku,
    unit,
    errors,
    addOn,
    ProductsAddOnListOptions,
    validateForm,
    ProductCategoryListOptions,
    isRequiredFilled,

    //addon
    limitAddOn,
    handleAddSelectedAddOn,
    handleRemoveSelectedAddOn
} = useProductForm()

const submitFormHandler = async () => {
    const result = await validateForm()
    if (!result.valid) {
        console.log("Error muncul:", errors.value)
        return
    }

    emit("submit", result.values)
}

const emit = defineEmits(["submit"]);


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
</script>