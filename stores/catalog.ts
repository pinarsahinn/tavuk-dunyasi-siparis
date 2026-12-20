// =========================================================
// CATALOG STORE — kategori ve marka listesi
// ---------------------------------------------------------
// Header menüsü, footer ve filtre paneli kategorileri buradan
// okur. Liste bir kere çekilir (layouts/default.vue), sonra
// tekrar istek atılmaz. Ürünlerin kendisi sayfalarda
// useFetch ile çekilir (composables/useProducts.ts).
// =========================================================
import { defineStore } from "pinia";
import type { Category, Brand, ApiResponse } from "~/types";

export const useCatalogStore = defineStore("catalog", {
  state: () => ({
    categories: [] as Category[],
    brands: [] as Brand[],
    yuklendi: false
  }),

  getters: {
    kategoriBul: state => (slug: string) => state.categories.find(c => c.slug === slug),
    kategoriAdi: state => (id: number) => state.categories.find(c => c.id === id)?.name ?? "",
    markaBul: state => (id: number) => state.brands.find(b => b.id === id)
  },

  actions: {
    async yukle() {
      if (this.yuklendi) return;
      const apiBase = useRuntimeConfig().public.apiBase;
      const [k, m] = await Promise.all([
        $fetch<ApiResponse<Category[]>>(`${apiBase}/categories`),
        $fetch<ApiResponse<Brand[]>>(`${apiBase}/brands`)
      ]);
      this.categories = k.data;
      this.brands = m.data;
      this.yuklendi = true;
    }
  }
});
