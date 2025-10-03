<template>
    <div>

        <ProductForm ref="formRef" />
    </div>
</template>

<script setup lang="ts">
import ProductForm from "@product/components/FormProduct.vue";
import { ref } from "vue";


const formRef = ref(null);



</script>
