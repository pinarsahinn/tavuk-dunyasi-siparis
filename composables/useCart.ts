// =========================================================
// useCart — "Sepete Ekle" butonlarının ortak davranışı
// ---------------------------------------------------------
// Ürünü sepete ekler, bildirim gösterir ve mini sepeti açar.
// Varyantı olan ürünlerde (ör. menüde içecek seçimi) önce
// hızlı önizleme penceresini açıp seçim yaptırır.
// =========================================================
import type { Product, ProductVariant } from "~/types";

export function useCart() {
  const sepet = useCartStore();
  const ui = useUiStore();
  const toast = useToast();

  async function sepeteEkle(urun: Product, varyant: ProductVariant | null = null, adet = 1, miniSepetiAc = true) {
    if (urun.variants.length > 0 && !varyant) {
      ui.hizliBak(urun);
      return;
    }
    await sepet.ekle(urun, varyant, adet);
    toast.basarili(`${urun.name} sepete eklendi.`);
    if (miniSepetiAc) ui.drawerAc("mini-sepet");
  }

  return {
    sepeteEkle,
    adet: computed(() => sepet.adet),
    toplam: computed(() => sepet.toplam)
  };
}
