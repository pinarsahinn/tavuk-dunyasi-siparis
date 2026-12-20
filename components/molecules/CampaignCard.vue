<!-- MOLECULE: kampanya kutusu. Kullanım: <CampaignCard :kampanya="k" /> -->
<script setup lang="ts">
import type { Campaign } from "~/types";
const props = defineProps<{ kampanya: Campaign }>();
const bitis = computed(() => new Date(props.kampanya.validUntil).toLocaleDateString("tr-TR", { day: "numeric", month: "long" }));
</script>

<template>
  <NuxtLink :to="`/kampanyalar/${props.kampanya.slug}`" class="kampanya">
    <AppImage :src="props.kampanya.image" :alt="props.kampanya.title" oran="600/340" />
    <div class="govde">
      <h3>{{ props.kampanya.title }}</h3>
      <p>{{ props.kampanya.description }}</p>
      <span class="tarih">Son gün: {{ bitis }}</span>
    </div>
  </NuxtLink>
</template>

<style scoped>
.kampanya { display: block; background: var(--kart); border-radius: var(--yaricap); overflow: hidden; transition: box-shadow 0.2s; }
.kampanya:hover { box-shadow: var(--golge); }
.govde { padding: 16px 18px 18px; }
h3 { font-size: 21px; }
p { margin: 6px 0 10px; color: var(--yazi-soluk); }
.tarih { font-size: 13px; color: var(--turuncu); font-weight: 700; }
</style>
