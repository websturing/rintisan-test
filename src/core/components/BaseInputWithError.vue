<script setup>
import { IosEye, IosEyeOff } from "@vicons/ionicons4";
import { NButton, NIcon, NInput } from "naive-ui";
import { computed, ref } from "vue";

const props = defineProps({
    modelValue: {
        type: String,
        default: null
    },
    name: {
        type: String,
        required: true
    },
    icon: {
        type: Object,
        default: undefined
    },
    placeholder: {
        type: String,
        default: undefined
    },
    errors: {
        type: Object,
        default: undefined
    },
    type: {
        type: String,
        default: 'text',
        validator: (value) => ['text', 'textarea', 'password'].includes(value)
    },
    readonly: {
        type: Boolean,
        default: false
    },
    classContent: {
        type: String,
        default: undefined
    }
});

const emit = defineEmits(['update:modelValue']);

const errorMessage = computed(() => props.errors?.[props.name]);
const status = computed(() => errorMessage.value ? "error" : undefined);
const showPassword = ref(false);
</script>

<template>
    <div class="flex flex-col gap-1">


        <!-- Input -->
        <n-input :id="props.name" :status="status" :placeholder="props.placeholder" :value="modelValue"
            :readonly="props.readonly" @update:value="(value) => emit('update:modelValue', value)"
            :type="props.type === 'password' && showPassword ? 'text' : props.type"
            :class="[props.classContent, 'w-full']">

            <template v-if="props.icon" #prefix>
                <n-icon :component="props.icon" />
            </template>

            <template #suffix>
                <!-- Password Toggle Button (hanya untuk type password) -->
                <n-button v-if="props.type === 'password'" quaternary size="small" @click="showPassword = !showPassword"
                    :class="{ 'mr-2': errorMessage }" class="password-toggle-btn">
                    <n-icon :component="showPassword ? IosEyeOff : IosEye" />
                </n-button>
            </template>
        </n-input>
        <p class="text-xs text-red-400 italic">{{ errorMessage }}</p>
    </div>
</template>

<style scoped>
.password-toggle-btn {
    margin-right: 4px;
}
</style>