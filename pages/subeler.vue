<!-- SAYFA: Şubelerimiz (/subeler)  ·  Render: SSR -->
<script setup lang="ts">
const { subeler } = useProducts();
const { hataMetni } = useApi();
const { data, pending, error, refresh } = await subeler();
const sehir = ref("");
const sehirler = computed(() => [{ value: "", label: "Tüm şehirler" }, ...[...new Set((data.value?.data ?? []).map(s => s.city))].map(c => ({ value: c, label: c }))]);
const liste = computed(() => (data.value?.data ?? []).filter(s => !sehir.value || s.city === sehir.value));
useSayfaSeo("Şubelerimiz", "Tavuk Dünyası şubelerinin adres ve çalışma saatleri.");
</script>

<template>
  <div class="kapsayici">
    <Breadcrumb :items="[{ ad: 'Şubelerimiz' }]" />
    <div class="ust">
      <h1 class="sayfa-basligi">Şubelerimiz</h1>
      <div class="sec"><label for="sehir" class="gorunmez">Şehir</label><AppSelect id="sehir" v-model="sehir" :options="sehirler" /></div>
    </div>
    <ErrorState v-if="error" :mesaj="hataMetni(error)" @tekrar="refresh()" />
    <div v-else-if="pending" class="izgara"><AppSkeleton v-for="i in 6" :key="i" :height="140" :radius="16" /></div>
    <div v-else class="izgara"><StoreCard v-for="s in liste" :key="s.id" :sube="s" /></div>
  </div>
</template>

<style scoped>
.ust { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
.sec { min-width: 220px; }
.izgara { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 18px; }
</style>
