// =========================================================
// UI STORE — arayüz durumu
// ---------------------------------------------------------
// Hangi açılır pencere (modal) ya da çekmece (drawer) açık,
// ekranda hangi bildirimler (toast) var. Header'daki sepet
// butonu "mini-sepet" çekmecesini açar, MiniCart bileşeni
// buradan okuyup kendini gösterir.
// =========================================================
import { defineStore } from "pinia";
import type { Toast, ToastType, ModalName, DrawerName, Product } from "~/types";

export const useUiStore = defineStore("ui", {
  state: () => ({
    modal: null as ModalName,
    drawer: null as DrawerName,
    toasts: [] as Toast[],
    /** Hızlı önizleme penceresinde gösterilen ürün */
    hizliBakisUrunu: null as Product | null,
    /** Giriş penceresi kapandıktan sonra gidilecek adres */
    giristenSonra: null as string | null
  }),

  actions: {
    modalAc(ad: Exclude<ModalName, null>) {
      this.drawer = null;
      this.modal = ad;
    },
    modalKapat() {
      this.modal = null;
      this.hizliBakisUrunu = null;
    },
    drawerAc(ad: Exclude<DrawerName, null>) {
      this.modal = null;
      this.drawer = ad;
    },
    drawerKapat() {
      this.drawer = null;
    },
    hizliBak(urun: Product) {
      this.hizliBakisUrunu = urun;
      this.modalAc("hizli-bakis");
    },
    /** Bildirim gösterir, 3,5 saniye sonra kendiliğinden kaybolur */
    toastGoster(message: string, type: ToastType = "basarili") {
      const id = Date.now() + Math.random();
      this.toasts.push({ id, type, message });
      setTimeout(() => this.toastKapat(id), 3500);
    },
    toastKapat(id: number) {
      this.toasts = this.toasts.filter(t => t.id !== id);
    }
  }
});
