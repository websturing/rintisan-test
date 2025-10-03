import ProductFormPage from "./pages/ProductFormPage.vue"
import ProductListPage from "./pages/ProductListPage.vue"

export const productRoutes = [
  {
    path: "/products",
    name: "products",
    component: ProductListPage,
  },
   {
    path: "/products/form",
    name: "products-form",
    component: ProductFormPage,
  },
]
