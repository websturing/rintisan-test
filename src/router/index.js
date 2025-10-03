import { createRouter, createWebHistory } from 'vue-router'

import AuthLayout from "@/core/layouts/AdminLayout.vue"
import { productRoutes } from "@/domains/product"

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
    path: '/',
    component: AuthLayout,
    redirect: {
      name: "products"
    },
    children: [
       ...productRoutes
    ]
  },
   
  ],
})

export default router
