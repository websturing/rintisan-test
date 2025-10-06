<template>
    <div>
        <!-- ProductForm tetap mount, initialData bisa null -->
        <ProductForm ref="formRef" :initialData="product" />
    </div>
</template>

<script setup>
import ProductForm from "@product/components/FormProduct.vue";
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { useProductStore } from "../stores/useProductStore";

const route = useRoute();
const formRef = ref(null);
const product = ref(null); // default null

const storeProduct = useProductStore();

const handleProductId = async () => {
    try {
        const result = await storeProduct.fetchProductById({
            id_barang: route.query.id
        });
        const data = result.data;
        const addOnNew = (data.add_on_link ?? []).map((e, index) => ({
            idAddOnLink: e.id,
            isActive: e.is_active,
            name: e.add_on_group?.name ?? "",
            status: "N",
            position: index + 1
        }));
        product.value = {
            namaBarang: data.name,
            sku: data.sku,
            harga: data.price,
            kategori: data.category.id,
            unit: data.unit,
            barcode: null,
            deskripsi: data.deskripsi,
            hasVariant: data.has_variant,
            hasAddon: false,
            asAddon: false,
            addOn: addOnNew,
            id: data.id,
            variantClear: false,
            variantChange: false
        };
    } catch (err) {
        console.error("Fetch product error:", err);
        product.value = null; // tetap null jika error
    }
};

onMounted(() => {
    handleProductId();
});
</script>
