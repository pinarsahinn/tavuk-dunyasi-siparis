// =========================================================
// FAVORITES STORE — favori ürünler
// ---------------------------------------------------------
// Favoriler sadece giriş yapan kullanıcı için tutulur
// (Firestore: favorites/{uid} → { productIds: [...] }).
// Giriş yapmadan kalbe basılırsa giriş penceresi açılır.
// =========================================================
import { defineStore } from "pinia";

export const useFavoritesStore = defineStore("favorites", {
  state: () => ({
    productIds: [] as number[]
  }),

  getters: {
    favoriMi: state => (id: number) => state.productIds.includes(id),
    adet: state => state.productIds.length
  },

  actions: {
    async yukle() {
      const auth = useAuthStore();
      if (!auth.user) return;
      const kayit = await belgeOku<{ productIds: number[] }>("favorites", auth.user.uid);
      this.productIds = kayit?.productIds ?? [];
    },

    /** Favoriye ekler ya da çıkarır. Eklendiyse true döner. */
    async degistir(id: number): Promise<boolean> {
      const auth = useAuthStore();
      const ui = useUiStore();
      if (!auth.user) {
        ui.toastGoster("Favorilere eklemek için giriş yapın.", "bilgi");
        ui.modalAc("giris");
        return false;
      }
      const eklendi = !this.productIds.includes(id);
      this.productIds = eklendi ? [...this.productIds, id] : this.productIds.filter(x => x !== id);
      await belgeYaz("favorites", auth.user.uid, { productIds: this.productIds });
      ui.toastGoster(eklendi ? "Favorilere eklendi." : "Favorilerden çıkarıldı.", eklendi ? "basarili" : "bilgi");
      return eklendi;
    }
  }
});
