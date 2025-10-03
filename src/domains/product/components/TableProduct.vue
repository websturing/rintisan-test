<template>
    <n-data-table :row-key="rowKey" :columns="props.columns" :data="props.rows" :bordered="hasRows"
        v-model:checked-row-keys="checkedRowBind" :loading="props.isLoading" class="!h-full">
        <template #empty>
            <div class="flex flex-col items-center justify-center w-full py-8">
                <img src="@/assets/images/box-add.png" class="w-20 h-20 mb-3" />
                <p class="font-semibold text-lg">Barang Masih Kosong</p>
                <p class="text-gray-500">Tambah Barang Untuk Mulai Berjualan</p>
            </div>
        </template>
    </n-data-table>
</template>

<script setup>
import { computed } from 'vue'

const emit = defineEmits(["update:checkedRow"])
const props = defineProps({
    columns: { type: Array, required: true },
    rows: { type: Array, required: true },
    checkedRow: { type: Array, default: () => [] },
    rowKey: { type: Function },
    isLoading: {
        type: Boolean,
        default: false
    }
})

const hasRows = computed(() => props.rows?.length > 0)

const checkedRowBind = computed({
    get: () => props.checkedRow,
    set: (val) => emit("update:checkedRow", val)
})
</script>
