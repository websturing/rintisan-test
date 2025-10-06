import { useProductStore } from "@product/stores/useProductStore";
import { Image } from "@vicons/carbon";
import { IosArrowDown } from "@vicons/ionicons4";
import { NAvatar, NIcon, NSwitch, useMessage } from "naive-ui";
import { storeToRefs } from "pinia";
import { computed, h, ref } from "vue";
import { useRouter } from "vue-router";
export function useProduct() {
    const toast = useMessage()
    const productStore = useProductStore()
    const {
        data: items,
        metaPagination,
        totalItems,
        activeItemsCount,
        nonActiveItemsCount,
        isLoading
    } = storeToRefs(productStore)


    // State filter
    const selectedFilter = ref("semuaBarang")
    const searchQuery = ref("")

    /** RAW DATA */
    const rawRows = computed(() => {
        return items?.value?.data?.map((e) => ({
            key: e.id,
            title: e.name ?? 'Unknown',
            price: e.price ?? 0,
            updatedAt: e.updated_at,
            category: e.category?.name ?? '-',
            hasVariant: e.variant_item ?? [],
            hasAddon: e.add_on_link_count ?? 0,
            isActive: e.is_active ?? 1,
            image: e.image ?? null,
        })) ?? []
    })

    /** LOCAL FILTER (by active + search) */
    const localFilteredRows = computed(() => {
        let rows = rawRows.value

        switch (selectedFilter.value) {
            case "tidakAktif":
                rows = rows.filter(r => r.isActive != 1)
                break
            case "aktif":
                rows = rows.filter(r => r.isActive == 1)
                break
            default:
                break
        }


        if (searchQuery.value) {
            rows = rows.filter(r =>
                r.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                r.category.toLowerCase().includes(searchQuery.value.toLowerCase())
            )
        }

        return rows
    })

    const rows = computed(() => {
        if (searchQuery.value && localFilteredRows.value.length === 0) {
            return []
        }
        return localFilteredRows.value
    })
    /** FILTER SWITCH BUTTON */
    const filterSwitchButton = computed(() => {
        const filteredRows = localFilteredRows.value
        return [
            { label: "Semua Barang", value: filteredRows.length, key: "semuaBarang" },
            { label: "Aktif", value: filteredRows.filter(r => r.isActive).length, key: "aktif" },
            { label: "Tidak Aktif", value: filteredRows.filter(r => !r.isActive).length, key: "tidakAktif" }
        ]
    })

    const renderAvatar = (row) => {

       return h(NAvatar, {
    size: 'large',
}, {
    default: () => {
        // jika row.image ada, pakai image
        if (row.image) {
            return h('img', { src: "https://api.sandbox.kasheer.id/storage/"+ row.image, objectFit:"cover", class: 'w-full h-full rounded-full' });
        }
        // kalau nggak ada, pakai icon default
        return h(NIcon, { component: Image });
    }
});
    }
    const columns = [
        {
            type: "selection",
        },
        {
            title: 'Nama Barang',
            key: 'title',
            render(row) {
                const router = useRouter()
                return h('div', { class: 'flex items-center gap-3' }, [
                    h(renderAvatar(row)),
                    h('div', { class: 'flex gap-2' }, [

                        h('div', { class: 'flex flex-col' }, [
                            h('span', {
                                class: 'text-sm hover:text-blue-600 hover:underline cursor-pointer',
                                onClick: () => {
                                    router.push({
                                        name: 'products-form', // sesuaikan dengan route Anda
                                        query: { id: row.key }
                                    })
                                }
                            }, row.title),
                            h('span', { class: 'text-gray-400 text-xs' }, '-')
                        ]),

                        row?.hasVariant.length > 0
                            ? h('div', [
                                h('span', {
                                    class: `
                    flex items-center gap-1 cursor-pointer
                    bg-amber-200 text-blue-700
                    py-0.5 px-2 text-xs rounded-sm
                  `
                                }, [
                                    `${row.hasVariant.length} Variant`,
                                    h(NIcon, {
                                        component: IosArrowDown,
                                        size: 12
                                    })
                                ])
                            ])
                            : null,

                        row?.hasAddon > 0
                            ? h('div', [
                                h('span', {
                                    class: `
                    flex items-center gap-1 cursor-pointer
                    bg-blue-200 text-blue-700
                    py-0.5 px-2 text-xs rounded-sm
                  `
                                }, [
                                    `${row.hasAddon} Add On`,
                                ])
                            ])
                            : null
                    ])
                ])
            }
        },

        {
            title: 'Harga',
            key: 'price'
        },
        {
            title: 'Kategori',
            key: 'category'
        },
        {
            title: 'Tanggal Di Perbarui',
            key: 'updatedAt'
        },
        {
            title: 'Tindakan',
            render(row) {
                return h(NSwitch, {
                    value: row.isActive == 1 ? true : false,
                    railStyle: ({ checked }) => {
                        return {
                            backgroundColor: checked ? '#10b981' : '#6b7280'
                        }
                    },
                    onUpdateValue: (value) => {
                        // handle ketika switch diubah
                        //    checkedRowKeysRef.value.push(row.key)
                        handleUpdateStatusBulk({
                            array: [row.key],
                            status: value ? 'ON' : 'OFF'
                        })
                    }
                })
            }
        },
    ]

    /** FUNCTION */
    const handleFetchProducts = async (page, pageCount, isToast = false) => {
        const result = await productStore.fetchProducts({
            page: page,
            page_count: pageCount
        })
        if (isToast && result?.meta?.status === "success") {
            toast.success(result?.meta?.message);
        }


    }

    const handlePageChange = async (page) => {
        await productStore.fetchProducts({ page: page })
    }

    const handleSearch = async ({ search }) => {
        await productStore.fetchProducts({
            search: search
        })
    }

    const handleUpdateStatusBulk = async ({ array, status, isToast = true }) => {

        const formatedArray = array
            .map(id => id.toString())
            .join('|');


        const result = await productStore.updateStatusBulk({
            id_barang: formatedArray,
            status: status
        })

        if (isToast && result?.meta?.status === "success") {
            productStore.updateProductStatus(array, status)
            toast.success(result?.meta?.message);
            checkedRowKeysRef.value = []
        }


    }

    const checkedRowKeysRef = ref([]);
    function rowKey(row) {
        return row.key;
    }

    return {
        columns,
        rows,
        searchQuery,
        selectedFilter,
        checkedRowKeysRef,
        metaPagination,
        filterSwitchButton,
        totalItems,
        activeItemsCount,
        nonActiveItemsCount,
        localFilteredRows,
        isLoading,
        rowKey,
        handleFetchProducts,
        handlePageChange,
        handleSearch,
        handleUpdateStatusBulk

    }
}