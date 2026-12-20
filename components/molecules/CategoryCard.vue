<!-- MOLECULE: kategori kutusu. Kullanım: <CategoryCard :kategori="k" /> -->
<script setup lang="ts">
import type { Category } from "~/types";
const props = defineProps<{ kategori: Category }>();
</script>

<template>
  <NuxtLink :to="`/kategori/${props.kategori.slug}`" class="kategori">
    <AppImage :src="props.kategori.image" :alt="props.kategori.name" oran="4/3" />
    <span class="ad">{{ props.kategori.name }}</span>
  </NuxtLink>
</template>

<style scoped>
.kategori { display: block; background: var(--kart); border-radius: var(--yaricap); overflow: hidden; transition: box-shadow 0.2s; }
.kategori:hover { box-shadow: var(--golge); }
.ad { display: block; padding: 12px 16px; font-family: var(--font-baslik); font-weight: 700; font-size: 19px; color: var(--bordo); }
</style>
