<!-- SAYFA: Arama sonuçları (/arama?q=tavuk)  ·  Render: SSR -->
<script setup lang="ts">
const route = useRoute();
const q = computed(() => (typeof route.query.q === "string" ? route.query.q.trim() : ""));
const { urunListesi } = useProducts();
const { hataMetni } = useApi();

const { sira, sayfa, filtre, sorgu } = useListeFiltresi(computed(() => ({ q: q.value })));
const { data, pending, error, refresh } = await urunListesi(sorgu, "arama");

useSayfaSeo(() => (q.value ? `"${q.value}" için sonuçlar` : "Arama"), "Tavuk Dünyası ürünlerinde arama yapın.");
useSeoMeta({ robots: "noindex, follow" });
</script>

<template>
  <div class="kapsayici">
    <Breadcrumb :items="[{ ad: 'Arama' }]" />
    <div class="ust">
      <h1 class="sayfa-basligi">{{ q ? `“${q}” için sonuçlar` : "Tüm ürünler" }}</h1>
      <SortSelect v-model="sira" />
    </div>
    <div class="duzen">
      <aside class="filtre"><FilterSidebar v-model="filtre" /></aside>
      <div>
        <p v-if="data" class="sonuc">{{ data.meta.total }} ürün bulundu</p>
        <ProductGrid
          :urunler="data?.data ?? []" :yukleniyor="pending" :hata="error ? hataMetni(error) : ''"
          bos-baslik="Aradığın ürünü bulamadık" bos-aciklama="Yazımı kontrol et ya da daha genel bir kelime dene (ör. tavuk, köfte)."
          @tekrar="refresh()"
        />
        <PaginationBar v-if="data" v-model="sayfa" :toplam-sayfa="data.meta.totalPages" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.ust { display: flex; justify-content: space-between; align-items: center; gap: 14px; flex-wrap: wrap; }
.duzen { display: grid; grid-template-columns: 240px 1fr; gap: 26px; align-items: start; }
.filtre { background: var(--kart); border-radius: var(--yaricap); padding: 20px; }
.sonuc { margin: 0 0 12px; color: var(--yazi-soluk); font-size: 14px; }
@media (max-width: 1024px) { .duzen { grid-template-columns: 1fr; } .filtre { display: none; } }
</style>
