<template>
    <div class="flex items-start gap-4">
        <!-- Upload Box -->
        <div class="w-[120px]">
            <n-upload :default-file-list="fileList" :max="1" accept="image/png, image/jpeg" list-type="image-card"
                :on-before-upload="handleBeforeUpload" :on-remove="handleRemove" :on-change="handleChange"
                :custom-request="() => { }" />
        </div>

        <!-- Text Description -->
        <div class="text-gray-500 text-sm leading-snug mt-2">
            <p class="text-large font-medium text-gray-700">Unggah Foto</p>
            <p class="text-gray-400">Format: <b>PNG</b>, <b>JPG</b> Maksimal <b>2 MB</b></p>
        </div>
    </div>
</template>

<script setup>
import { useMessage } from "naive-ui";
import { defineExpose, ref } from "vue";
import { useProductStore } from "../stores/useProductStore";

const message = useMessage();
const productStore = useProductStore();

const fileList = ref([]);
const selectedFile = ref(null);


// --- Validasi sebelum upload ---
const handleBeforeUpload = (data) => {
    const file = data.file instanceof File ? data.file : data.file?.file;
    if (!file) {
        message.error("File tidak valid!");
        return false;
    }

    const sizeInMB = file.size / 1024 / 1024;
    if (sizeInMB > 2) {
        message.error(`Ukuran file ${sizeInMB.toFixed(2)} MB — maksimal 2MB!`);
        return false;
    }

    const validTypes = ["image/png", "image/jpeg"];
    if (!validTypes.includes(file.type)) {
        message.error("Format file harus PNG atau JPG!");
        return false;
    }

    return true;
};

const handleChange = ({ fileList: newList }) => {
    fileList.value = newList;
    selectedFile.value =
        newList[0]?.file instanceof File
            ? newList[0].file
            : newList[0]?.file?.file || null;
};

const handleRemove = () => {
    fileList.value = [];
    selectedFile.value = null;

};

// --- Dipanggil parent ---
const uploadFile = async () => {
    if (!selectedFile.value) {
        message.warning("Pilih foto terlebih dahulu!");
        return null;
    }
    return await productStore.uploadProductPhoto(selectedFile.value);
};

// expose biar bisa dipanggil dari parent
defineExpose({
    uploadFile,
    selectedFile,
});
</script>
