<!-- MOLECULE: kategori şeridindeki tek kategori (küçük tabak resmi + adı), gerçek sitedeki gibi.
     Kullanım: <CategoryCard :kategori="k" :aktif="true" /> -->
<script setup lang="ts">
import type { Category } from "~/types";
const props = withDefaults(defineProps<{ kategori: Category; aktif?: boolean }>(), { aktif: false });
</script>

<template>
  <NuxtLink :to="`/kategori/${props.kategori.slug}`" class="kategori" :class="{ secili: props.aktif }">
    <img :src="props.kategori.icon" :alt="props.kategori.name" loading="lazy" width="174" height="70">
    <span class="ad">{{ props.kategori.name }}</span>
  </NuxtLink>
</template>

<style scoped>
.kategori { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 6px 4px; transition: transform 0.15s; }
/* Seçili kategorinin altındaki kırmızı çizgi (gerçek sitede 4px, #B40000) */
.kategori::after { content: ""; width: 140px; max-width: 80%; height: 4px; border-radius: 4px; background: transparent; }
.secili::after { background: var(--koyu-kirmizi); }
.kategori:hover { transform: translateY(-3px); }
img { width: 174px; max-width: 100%; height: 70px; object-fit: contain; }
/* Bizim yazı tipimiz gerçek sitedekinden geniş; aynı genişlikte görünsün diye punto 2px küçük */
.ad { font-family: var(--font-baslik); font-weight: 700; font-size: 18px; line-height: 26px; color: var(--yazi); white-space: nowrap; }
@media (min-width: 1301px) { .ad { font-size: 20px; line-height: 28px; } }
@media (max-width: 700px) { img { width: 120px; } .ad { font-size: 16px; } }
</style>
