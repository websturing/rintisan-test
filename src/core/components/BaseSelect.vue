<script setup>
import { NSelect } from "naive-ui";
import { computed } from "vue";

const props = defineProps({
    modelValue: {
        type: [String, Number, Array, Object], // support single / multiple
        default: null
    },
    name: {
        type: String,
        required: true
    },
    placeholder: {
        type: String,
        default: undefined
    },
    options: {
        type: Array,
        default: () => []
    },
    errors: {
        type: Object,
        default: undefined
    },
    multiple: {
        type: Boolean,
        default: false
    },
    filterable: {
        type: Boolean,
        default: false
    },
    clearable: {
        type: Boolean,
        default: true
    },
    classContent: {
        type: String,
        default: undefined
    }
});

const emit = defineEmits(["update:modelValue"]);

const errorMessage = computed(() => props.errors?.[props.name]);
const status = computed(() => (errorMessage.value ? "error" : undefined));
</script>

<template>
    <div class="flex flex-col gap-1">
        <n-select :id="props.name" :status="status" :options="props.options" :placeholder="props.placeholder"
            :value="props.modelValue" :multiple="props.multiple" :filterable="props.filterable"
            :clearable="props.clearable" :class="[props.classContent, 'w-full']"
            @update:value="(val) => emit('update:modelValue', val)" />
        <p class="text-xs text-red-400 italic">{{ errorMessage }}</p>
    </div>
</template>
