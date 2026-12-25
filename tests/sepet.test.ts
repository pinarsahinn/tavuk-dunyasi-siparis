import { beforeEach, describe, expect, it } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { TESLIMAT_UCRETI, useCartStore } from "../stores/cart";
import urunler from "../server-api/data/products.json";
import type { Product } from "../types";

const hepsi = urunler as Product[];
const urun = { ...hepsi[0]!, price: 100 };
const varyantlar = hepsi.find(u => u.variants.length > 1)!.variants;

beforeEach(() => {
  localStorage.clear();
  setActivePinia(createPinia());
});

describe("sepet", () => {
  it("boşken teslimat ücreti yazmaz", () => {
    const sepet = useCartStore();
    expect(sepet.bosMu).toBe(true);
    expect(sepet.toplam).toBe(0);
  });

  it("750 TL altında teslimat ücreti ekler", async () => {
    const sepet = useCartStore();
    await sepet.ekle(urun, null, 2);
    expect(sepet.araToplam).toBe(200);
    expect(sepet.toplam).toBe(200 + TESLIMAT_UCRETI);
  });

  it("750 TL ve üstünde teslimat ücretsizdir", async () => {
    const sepet = useCartStore();
    await sepet.ekle({ ...urun, price: 750 });
    expect(sepet.teslimatUcreti).toBe(0);
    expect(sepet.toplam).toBe(750);
  });

  it("aynı ürün eklenince yeni satır açmaz, adedi artırır", async () => {
    const sepet = useCartStore();
    await sepet.ekle(urun);
    await sepet.ekle(urun, null, 2);
    expect(sepet.items).toHaveLength(1);
    expect(sepet.adet).toBe(3);
  });

  it("farklı seçenekleri ayrı satırda tutar", async () => {
    const sepet = useCartStore();
    await sepet.ekle(urun, varyantlar[0]);
    await sepet.ekle(urun, varyantlar[1]);
    expect(sepet.items).toHaveLength(2);
  });

  it("bir üründen en fazla 20 adet alınır", async () => {
    const sepet = useCartStore();
    await sepet.ekle(urun, null, 15);
    await sepet.ekle(urun, null, 15);
    expect(sepet.adet).toBe(20);
  });

  it("adet sıfıra inince ürünü sepetten çıkarır", async () => {
    const sepet = useCartStore();
    await sepet.ekle(urun);
    await sepet.adetDegistir(sepet.items[0]!, 0);
    expect(sepet.bosMu).toBe(true);
  });

  it("misafir sepeti sayfa yenilenince kaybolmaz", async () => {
    await useCartStore().ekle(urun, null, 2);
    setActivePinia(createPinia()); // sayfa yenilenmiş gibi
    const sepet = useCartStore();
    await sepet.yukle();
    expect(sepet.adet).toBe(2);
  });
});
