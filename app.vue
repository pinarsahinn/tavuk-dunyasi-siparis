<!-- =========================================================
     UYGULAMANIN KÖKÜ
     ---------------------------------------------------------
     NuxtLayout   → layouts/ klasöründeki iskeleti seçer
                    (sayfa definePageMeta ile başka layout isteyebilir)
     NuxtPage     → adres çubuğuna uyan pages/ dosyasını gösterir
     GlobalLayers → mini sepet, menü, pencereler, bildirimler

     Kategoriler ve markalar burada bir kere çekilir (catalog store),
     header, menü ve filtreler oradan okur.
     ========================================================= -->
<script setup lang="ts">
const catalog = useCatalogStore();
const ui = useUiStore();
onMounted(() => ui.temaYukle());
await useAsyncData("katalog", () => catalog.yukle().then(() => true));
</script>

<template>
  <NuxtLoadingIndicator color="#96004B" />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <GlobalLayers />
</template>
