<!-- MOLECULE: boş durum ekranı ("Sepetin boş" gibi). Altına buton slot ile konur.
     Kullanım: <EmptyState ikon="sepet" baslik="Sepetin boş" aciklama="..."><AppButton to="/">Alışverişe başla</AppButton></EmptyState> -->
<script setup lang="ts">
import type { IconName } from "../atoms/AppIcon.vue";
const props = defineProps<{ ikon: IconName; baslik: string; aciklama?: string }>();
</script>

<template>
  <div class="bos">
    <span class="daire"><AppIcon :name="props.ikon" :size="40" /></span>
    <h2>{{ props.baslik }}</h2>
    <p v-if="props.aciklama">{{ props.aciklama }}</p>
    <slot />
  </div>
</template>

<style scoped>
.bos { display: flex; flex-direction: column; align-items: center; text-align: center; padding: 48px 20px; gap: 10px; }
.daire { width: 88px; height: 88px; border-radius: 50%; background: var(--bordo-acik); color: var(--bordo); display: grid; place-items: center; }
h2 { font-size: 24px; }
p { margin: 0 0 8px; color: var(--yazi-soluk); max-width: 420px; }
</style>
