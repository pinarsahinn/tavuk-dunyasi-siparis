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

const TEMA_ANAHTARI = "td:tema";

export const useUiStore = defineStore("ui", {
  state: () => ({
    modal: null as ModalName,
    drawer: null as DrawerName,
    toasts: [] as Toast[],
    /** Hızlı önizleme penceresinde gösterilen ürün */
    hizliBakisUrunu: null as Product | null,
    /** Giriş penceresi kapandıktan sonra gidilecek adres */
    giristenSonra: null as string | null,
    karanlik: false
  }),

  actions: {
    /** Sayfa açılınca kayıtlı temayı okur (app.vue) */
    temaYukle() {
      this.karanlik = localStorage.getItem(TEMA_ANAHTARI) === "karanlik";
      this.temaUygula();
    },
    /** Menüdeki düğme: açık ↔ karanlık, seçim tarayıcıda saklanır */
    temaDegistir() {
      this.karanlik = !this.karanlik;
      localStorage.setItem(TEMA_ANAHTARI, this.karanlik ? "karanlik" : "acik");
      this.temaUygula();
    },
    /** Renkler main.css'te data-tema değerine göre değişir */
    temaUygula() {
      if (this.karanlik) document.documentElement.dataset.tema = "karanlik";
      else delete document.documentElement.dataset.tema;
    },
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
