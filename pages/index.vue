<!-- SAYFA: Ana sayfa (/)  ·  Render: SSR
     Slider, kategoriler, yeni ürünler, kampanyalar ve popüler ürünler. -->
<script setup lang="ts">
const { bannerlar, urunListesi, kampanyalar } = useProducts();
const { hataMetni } = useApi();
const catalog = useCatalogStore();

const [{ data: banner }, { data: yeniler, pending: yeniYukleniyor, error: yeniHata, refresh: yeniYenile },
  { data: populerler, pending: popYukleniyor, error: popHata, refresh: popYenile }, { data: kampanya }] = await Promise.all([
  bannerlar(),
  urunListesi(computed(() => ({ sort: "yeni" as const, limit: 6 })), "ana-yeni"),
  urunListesi(computed(() => ({ sort: "puan" as const, limit: 9 })), "ana-populer"),
  kampanyalar()
]);

useSayfaSeo("İyi Yemeği Keşfedin!", "Tavuk Dünyası lezzetlerini online sipariş edin: tavuklar, köfteler, makarnalar, menüler ve daha fazlası.");
</script>

<template>
  <div class="kapsayici ana">
    <HeroCarousel v-if="banner?.data.length" :bannerlar="banner.data" />

    <section>
      <h2 class="bolum-basligi">Kategoriler</h2>
      <div class="kategoriler">
        <CategoryCard v-for="k in catalog.categories" :key="k.id" :kategori="k" />
      </div>
    </section>

    <section>
      <div class="bolum-ust"><h2 class="bolum-basligi">Yeni Lezzetler</h2><NuxtLink to="/arama?q=yeni" class="tumu">Tümünü gör</NuxtLink></div>
      <ProductGrid :urunler="yeniler?.data ?? []" :yukleniyor="yeniYukleniyor" :hata="yeniHata ? hataMetni(yeniHata) : ''" @tekrar="yeniYenile()" />
    </section>

    <section v-if="kampanya?.data.length">
      <div class="bolum-ust"><h2 class="bolum-basligi">Kampanyalar</h2><NuxtLink to="/kampanyalar" class="tumu">Tümünü gör</NuxtLink></div>
      <div class="kampanyalar"><CampaignCard v-for="k in kampanya.data.slice(0, 3)" :key="k.id" :kampanya="k" /></div>
    </section>

    <section>
      <h2 class="bolum-basligi">En Çok Beğenilenler</h2>
      <ProductGrid :urunler="populerler?.data ?? []" :yukleniyor="popYukleniyor" :hata="popHata ? hataMetni(popHata) : ''" @tekrar="popYenile()" />
    </section>
  </div>
</template>

<style scoped>
.ana { padding-top: 22px; display: grid; gap: 44px; }
.bolum-basligi { font-size: 30px; margin-bottom: 16px; }
.bolum-ust { display: flex; justify-content: space-between; align-items: baseline; }
.tumu { color: var(--turuncu); font-weight: 700; }
.kategoriler { display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; }
.kampanyalar { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
@media (max-width: 1024px) { .kategoriler { grid-template-columns: repeat(3, 1fr); } .kampanyalar { grid-template-columns: 1fr 1fr; } }
@media (max-width: 640px) { .kategoriler { grid-template-columns: 1fr 1fr; gap: 10px; } .kampanyalar { grid-template-columns: 1fr; } .bolum-basligi { font-size: 24px; } }
</style>
