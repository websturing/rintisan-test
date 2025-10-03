<script setup>
import { NInputNumber } from "naive-ui";
import { computed } from "vue";

const props = defineProps({
    modelValue: {
        type: [Number, null],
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
    errors: {
        type: Object,
        default: undefined
    },
    min: {
        type: Number,
        default: undefined
    },
    max: {
        type: Number,
        default: undefined
    },
    step: {
        type: Number,
        default: 1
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

        <n-input-number :id="props.name" :status="status" :placeholder="props.placeholder" :value="props.modelValue"
            :min="props.min" :max="props.max" :step="props.step" :clearable="props.clearable"
            :class="[props.classContent, 'w-full']" @update:value="(val) => emit('update:modelValue', val)">

        </n-input-number>
        <p class="text-xs text-red-400 italic">{{ errorMessage }}</p>
    </div>
</template>
