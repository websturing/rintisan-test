import { apiV1, apiV2 } from "@core/api/axios"

export const productApi = {
  getProductList: (payload) => apiV2.post("/management/product/item/list", payload).then(r => r.data),
  getProductCategoryList: (payload) => apiV1.post("/management/product/item/category", payload).then(r => r.data),
  getProductAddonList: (payload) => apiV2.post("/management/product/item/addonlist", payload).then(r => r.data),
  updateProductStatusBulk: (payload) => apiV2.post("/management/product/item/changeitemstatus", payload).then(r => r.data),
}
