<template>
    <div class="flex gap-2">
        <div class="flex items-center">
            <label for="itemPage" class="w-35 text-gray-400">Tampilkan</label>
            <n-select id="itemPage" :value="props.itemPageValue" :options="itemPageOptions"
                @update:value="(value) => emit('update:itemPageValue', value)" />
        </div>

        <n-input v-model:value="searchValue" type="text" placeholder="Cari Barang">
            <template #prefix>
                <n-icon :component="Search" :color="themeVars.primaryColor" />
            </template>
        </n-input>
    </div>
</template>

<script setup>
import { Search } from '@vicons/carbon';
import { useThemeVars } from "naive-ui";
import { computed } from "vue";

const props = defineProps({
    searchValue: {
        type: String,
        default: undefined
    },
    itemPageValue: {
        type: Number,
        default: 5
    }
});

const emit = defineEmits([
    'update:searchValue',
    'update:itemPageValue'
]);

const searchValue = computed({
    get: () => props.searchValue,
    set: (val) => emit("update:searchValue", val)
})


const themeVars = useThemeVars();
const itemPageOptions = [5, 10, 25, 50, 75, 100].map(value => ({
    label: value.toString(),
    value: value
}));
</script>
