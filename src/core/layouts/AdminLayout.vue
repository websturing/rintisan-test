<script setup lang="ts">
import { ArrowLeft } from '@vicons/carbon';
import { NIcon } from 'naive-ui';
import { useRoute } from 'vue-router';

const route = useRoute()
</script>

<template>
    <div>
        <n-layout class="flex flex-col h-screen">
            <n-layout-header class="flex items-center justify-between px-20 min-h-[54px]">

                <div>
                    <div class="font-bold text-lg flex items-center gap-3" v-if="route.name != 'products'">
                        <RouterLink :to="{ name: 'products' }" class="cursor-pointer">
                            <NIcon :component="ArrowLeft"></NIcon>
                        </RouterLink>
                        Tambah Barang Baru
                    </div>
                </div>
                <div class="flex item-center">
                    Warungku
                </div>
            </n-layout-header>
            <n-layout-content>
                <div class="space-y-40 px-20 pt-10">
                    <RouterView />
                </div>
            </n-layout-content>

        </n-layout>
    </div>
</template>