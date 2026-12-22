<!-- SAYFA: Ana sayfa (/)  ·  Render: SSR
     Gerçek sitedeki sıra: kenardan kenara slider → kategori şeridi → öne çıkan ürünler. -->
<script setup lang="ts">
const { bannerlar, urunListesi } = useProducts();
const { hataMetni } = useApi();

const [{ data: banner }, { data: urunler, pending, error, refresh }] = await Promise.all([
  bannerlar(),
  // "önerilen" sırası öne çıkan ürünleri başa alır (gerçek sitenin ana sayfasındakiler)
  urunListesi(computed(() => ({ sort: "onerilen" as const, limit: 18 })), "ana-one-cikan")
]);

useSayfaSeo("İyi Yemeği Keşfedin!", "Tavuk Dünyası lezzetlerini online sipariş edin: tavuklar, köfteler, makarnalar, menüler ve daha fazlası.");
</script>

<template>
  <div class="ana">
    <h1 class="gizli-baslik">Tavuk Dünyası Online Sipariş</h1>
    <HeroCarousel v-if="banner?.data.length" :bannerlar="banner.data" />
    <CategoryBar :noktalar="false" telefonda-uc />
    <section class="urun-alani urunler" aria-label="Öne çıkan ürünler">
      <ProductGrid :urunler="urunler?.data ?? []" :yukleniyor="pending" :hata="error ? hataMetni(error) : ''" @tekrar="refresh()" />
      <div class="tumu"><AppButton to="/kategori/menuler" variant="cizgili">Tüm menüleri gör</AppButton></div>
    </section>
  </div>
</template>

<style scoped>
/* Ekran okuyucular için başlık; görünmez ama sayfada bir h1 bulunur (SEO) */
.gizli-baslik { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.urunler { padding-top: 34px; display: grid; gap: 28px; }
.tumu { display: flex; justify-content: center; }
</style>
