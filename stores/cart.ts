// =========================================================
// CART STORE — sepet
// ---------------------------------------------------------
// Giriş yapılmamışsa sepet tarayıcıda (localStorage) durur.
// Giriş yapınca Firestore'daki carts/{uid} belgesine taşınır
// ve her değişiklikte oraya kaydedilir.
// =========================================================
import { defineStore } from "pinia";
import type { CartItem, Product, ProductVariant } from "~/types";

const MISAFIR_ANAHTARI = "td:misafir-sepet";
/** Bu tutarın üstündeki siparişlerde teslimat ücretsiz */
export const UCRETSIZ_TESLIMAT_SINIRI = 750;
export const TESLIMAT_UCRETI = 49.9;

/** Aynı ürünün farklı varyantları sepette ayrı satırdır */
const satirAnahtari = (i: Pick<CartItem, "productId" | "variantId">) => `${i.productId}-${i.variantId ?? "yok"}`;

export const useCartStore = defineStore("cart", {
  state: () => ({
    items: [] as CartItem[],
    yuklendi: false
  }),

  getters: {
    adet: state => state.items.reduce((t, i) => t + i.quantity, 0),
    araToplam: state => state.items.reduce((t, i) => t + i.unitPrice * i.quantity, 0),
    teslimatUcreti(): number {
      return this.items.length === 0 || this.araToplam >= UCRETSIZ_TESLIMAT_SINIRI ? 0 : TESLIMAT_UCRETI;
    },
    toplam(): number {
      return Math.round((this.araToplam + this.teslimatUcreti) * 100) / 100;
    },
    bosMu: state => state.items.length === 0
  },

  actions: {
    /** Sayfa açılınca sepeti okur (plugins/auth.client.ts) */
    async yukle() {
      const auth = useAuthStore();
      if (auth.user) {
        const kayit = await belgeOku<{ items: CartItem[] }>("carts", auth.user.uid);
        this.items = kayit?.items ?? [];
      } else {
        this.items = JSON.parse(localStorage.getItem(MISAFIR_ANAHTARI) ?? "[]") as CartItem[];
      }
      this.yuklendi = true;
    },

    async kaydet() {
      const auth = useAuthStore();
      if (auth.user) await belgeYaz("carts", auth.user.uid, { items: this.items });
      else localStorage.setItem(MISAFIR_ANAHTARI, JSON.stringify(this.items));
    },

    async ekle(urun: Product, varyant: ProductVariant | null = null, adet = 1) {
      const yeni: CartItem = {
        productId: urun.id,
        slug: urun.slug,
        name: urun.name,
        image: urun.images[0] ?? "",
        unitPrice: urun.price + (varyant?.extraPrice ?? 0),
        variantId: varyant?.id ?? null,
        variantName: varyant?.name ?? null,
        quantity: adet
      };
      const var_ = this.items.find(i => satirAnahtari(i) === satirAnahtari(yeni));
      if (var_) var_.quantity = Math.min(20, var_.quantity + adet);
      else this.items.push(yeni);
      await this.kaydet();
    },

    async adetDegistir(satir: CartItem, adet: number) {
      if (adet <= 0) return this.cikar(satir);
      const s = this.items.find(i => satirAnahtari(i) === satirAnahtari(satir));
      if (s) s.quantity = Math.min(20, adet);
      await this.kaydet();
    },

    async cikar(satir: CartItem) {
      this.items = this.items.filter(i => satirAnahtari(i) !== satirAnahtari(satir));
      await this.kaydet();
    },

    async temizle() {
      this.items = [];
      await this.kaydet();
    },

    /** Giriş yapınca: misafir sepetini hesaptaki sepetle birleştir */
    async girisYapildi() {
      const misafir = JSON.parse(localStorage.getItem(MISAFIR_ANAHTARI) ?? "[]") as CartItem[];
      localStorage.removeItem(MISAFIR_ANAHTARI);
      const auth = useAuthStore();
      if (!auth.user) return;
      const kayit = await belgeOku<{ items: CartItem[] }>("carts", auth.user.uid);
      const birlesik = [...(kayit?.items ?? [])];
      for (const m of misafir) {
        const s = birlesik.find(i => satirAnahtari(i) === satirAnahtari(m));
        if (s) s.quantity = Math.min(20, s.quantity + m.quantity);
        else birlesik.push(m);
      }
      this.items = birlesik;
      await this.kaydet();
    },

    cikisYapildi() {
      this.items = [];
    }
  }
});
