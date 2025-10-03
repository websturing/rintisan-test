<template>
    <n-card class="shadow-sm" :content-style="{ padding: 0 }">
        <form>
            <!-- info barang  -->
            <div class="p-5 flex flex-col gap-4">
                <p class="font-semibold text-lg">Info Barang</p>

                <div class="flex flex-col gap-2">
                    <label id="nama_barang">Nama Barang <sup class="text-red-500">*</sup></label>
                    <!-- <InputField v-model="name" name="name" :errors="errors" placeholder="Contoh: Ayam Goreng" /> -->


                    <n-input v-model:value="name" type="text" placeholder="Contoh: Ayam Goreng" />
                    <span class="text-red-500 text-sm">{{ nameError }}</span>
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
                            <n-input v-model:value="value" type="textarea" placeholder="Deskripsi Produk" />
                        </n-collapse-item>
                    </n-collapse>
                </div>
            </div>

            <n-divider />

            <n-button attr-type="submit" type="primary">Simpan</n-button>
        </form>
        <!-- Organisasi barang  -->
        <div class="p-5 flex flex-col gap-4">
            <p class="font-semibold text-lg">Organisasi Barang</p>

            <div class="flex flex-col gap-2">
                <label id="nama_barang">Kategori Barang <sup class="text-red-500">*</sup></label>
                <n-input v-model:value="value" type="text" placeholder="Contoh: Ayam Goreng" />
            </div>
        </div>
    </n-card>
</template>
<script setup>
import { useProductForm } from "@product/composable/useProductForm";

const {
    name
} = useProductForm()
</script>