<!-- MOLECULE: "Ana Sayfa / Tavuklar / The Tavuk" yolu.
     Kullanım: <Breadcrumb :items="[{ ad: 'Tavuklar', link: '/kategori/tavuklar' }, { ad: 'The Tavuk' }]" /> -->
<script setup lang="ts">
const props = defineProps<{ items: { ad: string; link?: string }[] }>();
</script>

<template>
  <nav class="yol" aria-label="Bulunduğunuz yer">
    <NuxtLink to="/">Ana Sayfa</NuxtLink>
    <template v-for="(item, i) in props.items" :key="i">
      <AppIcon name="sag" :size="14" />
      <NuxtLink v-if="item.link" :to="item.link">{{ item.ad }}</NuxtLink>
      <span v-else aria-current="page">{{ item.ad }}</span>
    </template>
  </nav>
</template>

<style scoped>
.yol { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 13px; color: var(--yazi-soluk); padding: 18px 0 0; }
a:hover { color: var(--bordo); text-decoration: underline; }
span { color: var(--bordo); font-weight: 600; }
</style>
