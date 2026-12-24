<!-- MOLECULE: "Ana Sayfa / Tavuklar / The Tavuk" yolu.
     Kullanım: <Breadcrumb :items="[{ ad: 'Tavuklar', link: '/kategori/tavuklar' }, { ad: 'The Tavuk' }]" /> -->
<script setup lang="ts">
const props = defineProps<{ items: { ad: string; link?: string }[] }>();
</script>

<template>
  <nav class="yol" aria-label="Bulunduğunuz yer">
    <NuxtLink to="/">Ana Sayfa</NuxtLink>
    <template v-for="(item, i) in props.items" :key="i">
      <span class="ayrac" aria-hidden="true">/</span>
      <NuxtLink v-if="item.link" :to="item.link">{{ item.ad }}</NuxtLink>
      <span v-else aria-current="page">{{ item.ad }}</span>
    </template>
  </nav>
</template>

<style scoped>
/* Gerçek sitedeki gibi: dar ve ince yazı, 20px (telefonda 18px), bordo, araya "/" */
.yol { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 16px 0;
  font-family: var(--font-baslik); font-weight: 500; font-size: 20px; line-height: 25px; color: var(--bordo); }
@media (max-width: 700px) { .yol { font-size: 18px; line-height: 23px; } }
a:hover { text-decoration: underline; }
</style>
