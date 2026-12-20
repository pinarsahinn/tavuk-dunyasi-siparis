<!-- SAYFA: Favorilerim (/hesabim/favorilerim)  ·  Render: CSR
     Favori id'leri Firestore'da (favorites), ürün bilgileri Express API'den (?ids=...) gelir. -->
<script setup lang="ts">
import type { Product } from "~/types";
useSayfaSeo("Favorilerim", "Favori ürünlerin");
const favoriler = useFavoritesStore();
const { idIleUrunler } = useProducts();
const { hataMetni } = useApi();

const urunler = ref<Product[]>([]);
const yukleniyor = ref(true);
const hata = ref("");

async function yukle() {
  hata.value = "";
  if (favoriler.productIds.length === 0) { urunler.value = []; yukleniyor.value = false; return; }
  yukleniyor.value = true;
  try {
    urunler.value = (await idIleUrunler(favoriler.productIds)).data;
  } catch (e) {
    hata.value = hataMetni(e);
  } finally {
    yukleniyor.value = false;
  }
}
onMounted(yukle);
// Kalbe basıp çıkarınca listeden de düşsün
const gorunen = computed(() => urunler.value.filter(u => favoriler.favoriMi(u.id)));
</script>

<template>
  <div>
    <h1>Favorilerim</h1>
    <ProductGrid
      :urunler="gorunen" :yukleniyor="yukleniyor" :hata="hata" :iskelet-sayisi="3"
      bos-ikon="kalp" bos-baslik="Favori ürünün yok" bos-aciklama="Beğendiğin ürünlerdeki kalbe basarak buraya ekleyebilirsin."
      @tekrar="yukle"
    />
  </div>
</template>
