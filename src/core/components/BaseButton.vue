<script setup>
import { NButton } from "naive-ui";

const props = defineProps({
    label: {
        type: String,
        default: undefined
    },
    icon: {
        type: Object,
        default: undefined
    },
    type: {
        type: String,
        default: "default",
        validator: (value) => ["default", "primary", "info", "success", "warning", "error"].includes(value)
    },
    size: {
        type: String,
        default: "medium",
        validator: (value) => ["tiny", "small", "medium", "large"].includes(value)
    },
    block: {
        type: Boolean,
        default: false
    },
    attrType: {
        type: String,
        default: "button",
        validator: (value) => ["button", "submit", "reset"].includes(value)
    },
    text: {
        type: Boolean,
        default: false
    },
    disabled: {
        type: Boolean,
        default: false
    },
    loading: {
        type: Boolean,
        default: false
    },
    tertiary: {
        type: Boolean,
        default: false
    },
    quaternary: {
        type: Boolean,
        default: false
    },
    circle: {
        type: Boolean,
        default: false
    },
    tooltip: {
        type: String,
        default: undefined
    },
    classContent: {
        type: [String, Array],
        default: undefined
    },
    iconPlacement: {
        type: String,
        default: "left",
        validator: (value) => ["left", "right", undefined].includes(value)
    }
})

const emit = defineEmits(['click'])
</script>

<template>

    <NButton :type="props.type" :size="props.size" :block="props.block" :disabled="props.disabled"
        :icon-placement="props.iconPlacement" :tertiary="props.tertiary" :quaternary="props.quaternary"
        :attr-type="props.attrType" :class="[props.classContent]" :circle="props.circle" :loading="props.loading"
        @click="emit('click', $event)">
        <template v-if="props.icon" #icon>
            <component :is="props.icon" />
        </template>
        {{ props.label }}
        <slot />
    </NButton>
</template>