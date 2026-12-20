<!-- SAYFA: Kampanya detay (/kampanyalar/yilbasi-menuleri)  ·  Render: SSR  ·  Dinamik rota -->
<script setup lang="ts">
const route = useRoute();
const { kampanya } = useProducts();
const { hataMetni } = useApi();
const { data, pending, error, refresh } = await kampanya(String(route.params.slug));
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, message: "Kampanya bulunamadı", fatal: true });
const k = computed(() => data.value?.data.campaign);
useSayfaSeo(() => k.value?.title ?? "Kampanya", () => k.value?.description ?? "", () => k.value?.image ?? "");
</script>

<template>
  <div class="kapsayici">
    <Breadcrumb :items="[{ ad: 'Kampanyalar', link: '/kampanyalar' }, { ad: k?.title ?? '' }]" />
    <header v-if="k" class="ust">
      <AppImage :src="k.image" :alt="k.title" oran="600/340" />
      <div>
        <h1 class="sayfa-basligi">{{ k.title }}</h1>
        <p>{{ k.description }}</p>
        <AppTag tur="indirim">%{{ k.discountPercent }} indirim</AppTag>
        <p class="tarih">Son gün: {{ new Date(k.validUntil).toLocaleDateString("tr-TR") }}</p>
      </div>
    </header>
    <h2 class="alt-baslik">Kampanyadaki ürünler</h2>
    <ProductGrid :urunler="data?.data.products ?? []" :yukleniyor="pending" :hata="error ? hataMetni(error) : ''" @tekrar="refresh()" />
  </div>
</template>

<style scoped>
.ust { display: grid; grid-template-columns: 420px 1fr; gap: 28px; align-items: center; background: var(--kart); border-radius: var(--yaricap); padding: 20px; margin: 16px 0 28px; }
.ust :deep(.gorsel) { border-radius: 14px; }
.ust p { color: var(--yazi-soluk); }
.tarih { color: var(--turuncu) !important; font-weight: 700; }
.alt-baslik { font-size: 26px; margin-bottom: 14px; }
@media (max-width: 1024px) { .ust { grid-template-columns: 1fr; } }
</style>
