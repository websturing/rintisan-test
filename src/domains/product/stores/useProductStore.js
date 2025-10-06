import { productApi } from "@product/api/productApi"
import { defineStore } from "pinia"

export const useProductStore = defineStore("product", {
  state: () => ({
    data: [],
    category: [],
    addOn: [],
    metaPagination: {
      currentPage: 1,
      lastPage: 1,
      perPage: 5,
    },
    isLoading: false,
  }),

  getters: {
    totalItems: (state) => {
      return state.data?.data?.length || 0
    },

    activeItemsCount: (state) => {
      if (!state.data?.data) return 0
      return state.data.data.filter(item => item.is_active === 1).length
    },

    nonActiveItemsCount: (state) => {
      if (!state.data?.data) return 0
      return state.data.data.filter(item => item.is_active === 0).length
    },
  },

  actions: {
    async fetchProducts(payload) {
      this.isLoading = true
      try {
        const results = await productApi.getProductList(payload)
        this.data = results.data
        this.metaPagination.currentPage = results.data.current_page ?? 1
        this.metaPagination.perPage = results.data.per_page ?? 5
        this.metaPagination.lastPage = results.data.last_page ?? 1

        return results
      } finally {
        this.isLoading = false
      }
    },
    async fetchProductsCategory(payload) {
      this.isLoading = true
      try {
        const results = await productApi.getProductCategoryList(payload)
        this.category = results.data
        return results
      } catch (error) {
        console.error("Update Fetch products failed:", error);
        return {
          meta: {
            status: "failed",
            message: "Failed Update items"
          }
        }

      }
      finally {
        this.isLoading = false
      }
    },
    async fetchProductById(payload) {
      this.isLoading = true
      try {
        const results = await productApi.getProductById(payload)
        return results
      } catch (error) {
        console.error("Update Fetch products failed:", error);
        return {
          meta: {
            status: "failed",
            message: "Failed Fetch items"
          }
        }

      }
      finally {
        this.isLoading = false
      }
    },
    

    async fetchProductAddon(payload) {
      this.isLoading = true
      try {
        const results = await productApi.getProductAddonList(payload)
        this.addOn = results.data
        return results
      } catch (error) {
        console.error("Update Fetch products failed:", error);
        return {
          meta: {
            status: "failed",
            message: "Failed Update items"
          }
        }

      }
      finally {
        this.isLoading = false
      }
    },

    async createProductList(barang,file) {
      this.isLoading = true;
      try {
        const formData = new FormData();
        formData.append("data_barang", barang);
        if(file != null){
        formData.append("gambar", file);
    }
        
        const response = await productApi.createProductList(formData); // langsung kirim formData

        return response.data;
      } catch (error) {
        console.error("Upload photo failed:", error);
        return {
          meta: {
            status: "failed",
            message: "Upload photo gagal",
          },
        };
      } finally {
        this.isLoading = false;
      }
    }, 
    async updateProductList(barang,file) {
      this.isLoading = true;
      try {
        const formData = new FormData();
        formData.append("data_barang", barang);
        if(file != null){
        formData.append("gambar", file);
    }
        
        const response = await productApi.updateProductList(formData); // langsung kirim formData

        return response.data;
      } catch (error) {
        console.error("Upload photo failed:", error);
        return {
          meta: {
            status: "failed",
            message: "Upload photo gagal",
          },
        };
      } finally {
        this.isLoading = false;
      }
    }, 
     async deleteProductList(productId) {
      this.isLoading = true;
      try {

        
        const response = await productApi.deleteProductList({
          item : productId
        });

        return response.data;
      } catch (error) {
        console.error("Hapus Produk", error);
        return {
          meta: {
            status: "failed",
            message: "Hapus Product gagal",
          },
        };
      } finally {
        this.isLoading = false;
      }
    }, 

    

    async uploadProductPhoto(file) {
      this.isLoading = true;
      try {
        const formData = new FormData();
        formData.append("gambar", file);

        const response = await productApi.createProductList(formData); // langsung kirim formData

        return response.data;
      } catch (error) {
        console.error("Upload photo failed:", error);
        return {
          meta: {
            status: "failed",
            message: "Upload photo gagal",
          },
        };
      } finally {
        this.isLoading = false;
      }
    }, 

    async updateStatusBulk(payload) {
      this.isLoading = true
      try {
        const results = await productApi.updateProductStatusBulk(payload)
        return results
      } catch (error) {
        console.error("Update Fetch products failed:", error);
        return {
          meta: {
            status: "failed",
            message: "Failed Update items"
          }
        }

      } finally {
        this.isLoading = false
      }
    },

    updateProductStatus(ids, newStatus) {
      // Update status produk di state lokal
      if (this.data && this.data.data) {
        this.data.data = this.data.data.map(product => {
          if (ids.includes(product.id)) {
            return {
              ...product,
              is_active: newStatus
            }
          }
          return product
        })
      }
    },

  
  }
})