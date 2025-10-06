<template>
    <div>
        <!-- Header -->
        <div class="flex justify-end items-center mb-4">
            <RouterLink :to="{ name: 'products-form' }">
                <Button label="Tambah Barang" :icon="Add" type="primary" />
            </RouterLink>
        </div>


        <n-card class="p-0 shadow-sm h-min-[calc(100vh-154px)] bg-gradient-to-b from-[#ffffff] to-[#f8f9fa]"
            footer-class="!p-0">
            <div class="flex flex-col gap-5 h-full">
                <!-- Filter data  -->
                <div class="flex justify-between items-center">
                    <div v-if="checkedRowKeysRef.length > 0" class="p-3 flex gap-2 flex-inline items-center">
                        {{ checkedRowKeysRef.length }} Produk di pilih
                        <n-button quaternary type="primary" @click="handleProductStatus('OFF')">
                            Nonaktifkan
                        </n-button>
                        <n-button quaternary type="primary" @click="handleProductStatus('ON')">
                            Aktifkan
                        </n-button>
                    </div>
                    <SwitchFilter v-else :tabs="filterSwitchButton" v-model:active="selectedFilter" />
                    <FilterTable v-model:itemPageValue="itemperPage" v-model:searchValue="searchQuery" />
                </div>
                <div>
                    <!-- Table  -->
                    <TableProduct :columns="columns" :rows="rows" :rowKey="rowKey" :isLoading="isLoading"
                        v-model:checkedRow="checkedRowKeysRef" />
                </div>
            </div>

            <template #footer>
                <div class="bg-white border-t-1 rounded-b-lg 2 p-5 border-gray-200">
                    <div class="flex justify-end">
                        <n-pagination :page="metaPagination.currentPage" :page-size="metaPagination.perPage"
                            :page-count="metaPagination.lastPage"
                            @update:page="(page) => handleFetchProducts(page, itemperPage)" />
                    </div>
                </div>
            </template>
        </n-card>


    </div>
</template>
<script setup>
import Button from "@core/components/BaseButton.vue";
import FilterTable from "@product/components/FilterTableProduct.vue";
import SwitchFilter from "@product/components/SwitchFilter.vue";
import TableProduct from "@product/components/TableProduct.vue";
import { Add } from "@vicons/carbon";

import { useProduct } from "@product/composable/useProduct";
import { onMounted, ref, watch } from "vue";


const itemperPage = ref(5)

const {
    columns,
    searchQuery,
    rowKey,
    checkedRowKeysRef,
    rows,
    isLoading,
    metaPagination,
    filterSwitchButton,
    selectedFilter,
    handleFetchProducts,
    handleSearch,
    handleUpdateStatusBulk
} = useProduct()

const handleProductStatus = async (status) => {

    await handleUpdateStatusBulk({
        array: checkedRowKeysRef.value,
        status: status
    })
}

onMounted(() => handleFetchProducts(1, itemperPage.value))


watch(itemperPage, async (newItemperPage) => {
    handleFetchProducts(1, newItemperPage)
})

watch(searchQuery, async (val) => {
    if (val && rows.value.length === 0 && searchQuery != "") {
        await handleSearch({ search: val })
    }
    else {
        handleFetchProducts(1, itemperPage.value)
    }
})
</script>