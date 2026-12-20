<!-- SAYFA: Kampanyalar (/kampanyalar)  ·  Render: SSR -->
<script setup lang="ts">
const { kampanyalar } = useProducts();
const { hataMetni } = useApi();
const { data, pending, error, refresh } = await kampanyalar();
useSayfaSeo("Kampanyalar", "Tavuk Dünyası online siparişe özel indirim ve kampanyalar.");
</script>

<template>
  <div class="kapsayici">
    <Breadcrumb :items="[{ ad: 'Kampanyalar' }]" />
    <h1 class="sayfa-basligi">Kampanyalar</h1>
    <ErrorState v-if="error" :mesaj="hataMetni(error)" @tekrar="refresh()" />
    <div v-else-if="pending" class="izgara"><AppSkeleton v-for="i in 3" :key="i" :height="280" :radius="16" /></div>
    <EmptyState v-else-if="!data?.data.length" ikon="yildiz" baslik="Şu an aktif kampanya yok" />
    <div v-else class="izgara"><CampaignCard v-for="k in data.data" :key="k.id" :kampanya="k" /></div>
  </div>
</template>

<style scoped>
.izgara { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 22px; }
</style>
