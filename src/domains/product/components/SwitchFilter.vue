<template>
    <div v-if="hasTabs" class="inline-flex rounded-lg border border-gray-200 bg-gray-50 p-1">
        <button v-for="tab in props.tabs" :key="tab.key" @click="emit('update:active', tab.key)" :class="[
            'px-4 py-2 rounded-md text-sm font-medium flex items-center ',
            props.active === tab.key
                ? 'bg-white font-semibold shadow-sm border border-gray-100'
                : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
        ]" :style="props.active === tab.key ? { color: themeVars.primaryColor } : {}">
            {{ tab.label }}
            <span :class="[
                'ml-1 px-1 text-xs rounded-sm border',
                props.active === tab.key ? 'border-gray-400' : 'border-gray-300'
            ]">
                {{ tab.value }}
            </span>
        </button>
    </div>
</template>

<script setup>
import { useThemeVars } from "naive-ui";
import { computed, watchEffect } from "vue";

const props = defineProps({
    tabs: { type: Array, default: () => [] },
    active: { type: String }
});

const emit = defineEmits(["update:active", "tab-change"]);

const hasTabs = computed(() => props.tabs?.length > 0);

const themeVars = useThemeVars();

watchEffect(() => {
    if (props.active) {
        const activeTab = props.tabs?.find(tab => tab.key === props.active);
        if (activeTab) {
            emit("tab-change", activeTab);
        }
    }
});
</script>
