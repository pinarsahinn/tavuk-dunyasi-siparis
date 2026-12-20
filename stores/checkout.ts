// =========================================================
// CHECKOUT STORE — ödeme adımları arasında taşınan seçimler
// ---------------------------------------------------------
// Adres adımında seçilen adres, teslimat adımındaki tür ve not
// burada durur; son adımda (ödeme) hepsi siparişe dönüşür.
// Kart bilgileri ASLA burada ya da veritabanında saklanmaz.
// =========================================================
import { defineStore } from "pinia";
import type { DeliveryType, PaymentMethod } from "~/types";

export const useCheckoutStore = defineStore("checkout", {
  state: () => ({
    adresId: "" as string,
    teslimat: "adrese-teslim" as DeliveryType,
    not: "",
    odemeYontemi: "kart" as PaymentMethod
  }),
  getters: {
    seciliAdres(state) {
      return useAccountStore().adresler.find(a => a.id === state.adresId) ?? null;
    }
  },
  actions: {
    sifirla() {
      this.$reset();
    }
  }
});
